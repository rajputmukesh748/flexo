import { cn } from "@/lib/utils";
import type { MuscleGroup } from "@/types";

type Shape =
  | { k: "cap"; x1: number; y1: number; x2: number; y2: number; w: number }
  | { k: "ell"; cx: number; cy: number; rx: number; ry: number }
  | { k: "path"; d: string }
  | { k: "line"; x1: number; y1: number; x2: number; y2: number };

interface Region {
  group: MuscleGroup;
  shapes: Shape[];
}

// Body is drawn in a 200 x 390 box, centred on x = 100.
const mirror = (s: Shape): Shape => {
  if (s.k === "cap") return { ...s, x1: 200 - s.x1, x2: 200 - s.x2 };
  if (s.k === "ell") return { ...s, cx: 200 - s.cx };
  return s;
};
const pair = (s: Shape): Shape[] => [s, mirror(s)];

const cap = (x1: number, y1: number, x2: number, y2: number, w: number): Shape => ({ k: "cap", x1, y1, x2, y2, w });
const ell = (cx: number, cy: number, rx: number, ry: number): Shape => ({ k: "ell", cx, cy, rx, ry });

const silhouette: Shape[] = [
  ell(100, 34, 20, 22),
  cap(100, 54, 100, 70, 16),
  { k: "path", d: "M56 76 Q100 62 144 76 L134 132 Q130 176 128 220 L72 220 Q70 176 66 132 Z" },
  ell(100, 224, 34, 18),
  ...pair(cap(46, 90, 38, 148, 22)),
  ...pair(cap(36, 156, 31, 212, 18)),
  ...pair(ell(30, 222, 9, 10)),
  ...pair(cap(84, 232, 82, 298, 36)),
  ...pair(cap(80, 306, 78, 366, 26)),
  ...pair(ell(76, 378, 13, 6)),
];

const shoulders: Region = { group: "Shoulders", shapes: pair(ell(54, 84, 14, 15)) };
const forearms: Region = { group: "Forearms", shapes: pair(cap(38, 158, 33, 208, 13)) };
const calves = pair(cap(80, 316, 78, 360, 18));

const front: Region[] = [
  shoulders,
  {
    group: "Chest",
    shapes: [
      { k: "path", d: "M98 82 Q76 76 62 90 Q64 112 84 116 Q98 114 98 100 Z" },
      { k: "path", d: "M102 82 Q124 76 138 90 Q136 112 116 116 Q102 114 102 100 Z" },
    ],
  },
  { group: "Biceps", shapes: pair(cap(44, 108, 40, 142, 13)) },
  forearms,
  {
    group: "Core",
    shapes: [
      { k: "path", d: "M86 124 L114 124 L112 206 Q100 214 88 206 Z" },
      { k: "line", x1: 88, y1: 148, x2: 112, y2: 148 },
      { k: "line", x1: 88, y1: 170, x2: 112, y2: 170 },
      { k: "line", x1: 100, y1: 126, x2: 100, y2: 210 },
    ],
  },
  { group: "Legs", shapes: [...pair(cap(84, 240, 82, 294, 28)), ...calves] },
];

const back: Region[] = [
  {
    group: "Back",
    shapes: [
      {
        k: "path",
        d: "M100 66 Q80 68 64 82 L68 128 Q76 170 88 196 L112 196 Q124 170 132 128 L136 82 Q120 68 100 66 Z",
      },
      { k: "line", x1: 100, y1: 70, x2: 100, y2: 196 },
    ],
  },
  shoulders,
  { group: "Triceps", shapes: pair(cap(44, 108, 40, 142, 13)) },
  forearms,
  { group: "Core", shapes: [{ k: "path", d: "M86 176 L114 176 L118 212 L82 212 Z" }] },
  { group: "Legs", shapes: [...pair(ell(86, 234, 17, 17)), ...pair(cap(84, 266, 83, 298, 27)), ...calves] },
];

const FILL = { 0: "#e2e2de", 1: "#f4b9a6", 2: "#e76f51" } as const;

function draw(s: Shape, key: string, fill: string) {
  switch (s.k) {
    case "cap":
      return (
        <line key={key} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={fill} strokeWidth={s.w} strokeLinecap="round" />
      );
    case "ell":
      return <ellipse key={key} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill={fill} />;
    case "path":
      return <path key={key} d={s.d} fill={fill} />;
    case "line":
      return (
        <line key={key} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="white" strokeWidth={2} strokeOpacity={0.7} />
      );
  }
}

function Body({
  regions,
  level,
  className,
  label,
}: {
  regions: Region[];
  level: (g: MuscleGroup) => 0 | 1 | 2;
  className?: string;
  label: string;
}) {
  return (
    <svg viewBox="0 0 200 390" role="img" aria-label={label} className={cn("w-auto", className ?? "h-full")}>
      <g fill="#ececea" stroke="#ececea" strokeLinecap="round">
        {silhouette.map((s, i) => draw(s, `b${i}`, "#ececea"))}
      </g>
      {regions.map((r, i) => (
        <g key={i}>{r.shapes.map((s, j) => draw(s, `${i}-${j}`, FILL[level(r.group)]))}</g>
      ))}
    </svg>
  );
}

export function MuscleMap({
  primary,
  secondary = [],
  view = "front",
  className,
}: {
  primary: string[];
  secondary?: string[];
  view?: "front" | "back" | "both";
  className?: string;
}) {
  const level = (g: MuscleGroup): 0 | 1 | 2 => {
    if (primary.includes(g) || primary.includes("Full body")) return 2;
    if (primary.includes("Mobility") || secondary.includes(g)) return 1;
    return 0;
  };

  const label = `Muscles worked: ${primary.join(", ")}`;

  if (view === "both") {
    return (
      <div className="flex items-end justify-center gap-6">
        <figure className="text-center">
          <Body regions={front} level={level} className={className} label={`${label} (front)`} />
          <figcaption className="mt-1 text-xs text-muted">Front</figcaption>
        </figure>
        <figure className="text-center">
          <Body regions={back} level={level} className={className} label={`${label} (back)`} />
          <figcaption className="mt-1 text-xs text-muted">Back</figcaption>
        </figure>
      </div>
    );
  }

  return <Body regions={view === "back" ? back : front} level={level} className={className} label={label} />;
}

/** Which side shows the primary muscle best. */
export function viewFor(muscle: string): "front" | "back" {
  return muscle === "Back" || muscle === "Triceps" ? "back" : "front";
}

export function MuscleLegend() {
  return (
    <div className="flex items-center justify-center gap-4 text-xs text-muted">
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full" style={{ background: FILL[2] }} /> Primary
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full" style={{ background: FILL[1] }} /> Secondary
      </span>
    </div>
  );
}
