import { Card } from "@/components/ui/Card";

export function GoalProgressCard({
  title,
  value,
  target,
  unit,
}: {
  title: string;
  value: number;
  target: number;
  unit: string;
}) {
  const percent = Math.min(100, Math.round((value / target) * 100));

  return (
    <Card>
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-semibold">{title}</h2>
        <span className="text-sm font-semibold text-primary">{percent}%</span>
      </div>
      <p className="mt-3 text-3xl font-semibold">
        {value}
        <span className="ml-1 text-base font-normal text-muted">
          / {target} {unit}
        </span>
      </p>
      <div
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-canvas"
        role="progressbar"
        aria-label={title}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={target}
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
    </Card>
  );
}
