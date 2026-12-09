import { Droplets, Flame, Scale, Zap } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { bmiCategory, calculateNutrition } from "@/lib/nutrition";

type Result = ReturnType<typeof calculateNutrition>;

/** Daily calorie and macro targets, shown next to the profile details they come from. */
export function NutritionTargets({ result }: { result: Result | null }) {
  if (!result) {
    return (
      <Card className="text-sm text-muted">
        <CardTitle className="mb-2 text-ink">Daily targets</CardTitle>
        Enter a realistic age (14–100), height (120–230 cm) and weight (30–250 kg) to see your calorie and protein
        targets.
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="bg-linear-to-br from-primary to-[#f29166] text-white">
        <p className="text-sm text-white/80">Daily calorie target</p>
        <p className="mt-1 text-4xl font-semibold">
          {result.calories.toLocaleString()} <span className="text-lg font-normal">kcal</span>
        </p>
        <p className="mt-2 text-sm text-white/85">
          Maintenance is {result.tdee.toLocaleString()} kcal. This target is a {result.adjustment}.
        </p>
      </Card>

      <Card className="space-y-4">
        <MacroRow label="Protein" grams={result.proteinG} kcalPerGram={4} total={result.calories} color="#e76f51" />
        <MacroRow label="Carbs" grams={result.carbsG} kcalPerGram={4} total={result.calories} color="#d69e2e" />
        <MacroRow label="Fat" grams={result.fatG} kcalPerGram={9} total={result.calories} color="#2f855a" />
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="Resting (BMR)" value={`${result.bmr}`} hint="kcal / day" icon={Flame} />
        <StatCard label="Maintenance" value={`${result.tdee}`} hint="kcal / day" icon={Zap} />
        <StatCard label="Water" value={`${result.waterL} L`} hint="Suggested per day" icon={Droplets} />
        <StatCard label="BMI" value={`${result.bmi}`} hint={bmiCategory(result.bmi)} icon={Scale} />
      </div>

      <p className="text-xs text-muted">
        Estimated with the Mifflin-St Jeor formula from your gender, age, height, weight, activity level and goal. These
        are general estimates, not medical advice.
      </p>
    </div>
  );
}

function MacroRow({
  label,
  grams,
  kcalPerGram,
  total,
  color,
}: {
  label: string;
  grams: number;
  kcalPerGram: number;
  total: number;
  color: string;
}) {
  const percent = Math.round(((grams * kcalPerGram) / total) * 100);

  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span>
          <span className="font-semibold">{grams} g</span>
          <span className="ml-2 text-xs text-muted">{percent}%</span>
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-canvas" aria-hidden>
        <div className="h-full rounded-full" style={{ width: `${percent}%`, background: color }} />
      </div>
    </div>
  );
}
