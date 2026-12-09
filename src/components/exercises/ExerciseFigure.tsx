"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motions, type Link, type Pose } from "@/data/motions";
import type { MuscleGroup } from "@/types";

type Kind = "arm" | "leg" | "torso" | "other";

const BODY = "#3b3b40";
const HOT = "#e76f51";
const FAR = "#cfcfcf";
const SECONDS_PER_STEP = 1.2;

// Which body parts get the accent colour for each target muscle.
const highlighted: Record<MuscleGroup, Kind[]> = {
  Chest: ["torso"],
  Back: ["torso"],
  Core: ["torso"],
  Shoulders: ["arm"],
  Biceps: ["arm"],
  Triceps: ["arm"],
  Forearms: ["arm"],
  Legs: ["leg"],
  "Full body": ["arm", "leg", "torso"],
  Mobility: ["torso"],
};

type Timing = {
  dur: string;
  repeatCount: string;
  calcMode: string;
  keyTimes: string;
  keySplines: string;
};

const track = (seq: Pose[], joint: string, axis: 0 | 1) => seq.map((f) => f[joint][axis]);

function Segment({
  seq,
  timing,
  a,
  b,
  color,
  width,
}: {
  seq: Pose[];
  timing: Timing;
  a: string;
  b: string;
  color: string;
  width: number;
}) {
  const xs1 = track(seq, a, 0);
  const ys1 = track(seq, a, 1);
  const xs2 = track(seq, b, 0);
  const ys2 = track(seq, b, 1);
  return (
    <line x1={xs1[0]} y1={ys1[0]} x2={xs2[0]} y2={ys2[0]} stroke={color} strokeWidth={width} strokeLinecap="round">
      <animate attributeName="x1" values={xs1.join(";")} {...timing} />
      <animate attributeName="y1" values={ys1.join(";")} {...timing} />
      <animate attributeName="x2" values={xs2.join(";")} {...timing} />
      <animate attributeName="y2" values={ys2.join(";")} {...timing} />
    </line>
  );
}

function Dot({
  seq,
  timing,
  joint,
  r,
  color,
}: {
  seq: Pose[];
  timing: Timing;
  joint: string;
  r: number;
  color: string;
}) {
  const xs = track(seq, joint, 0);
  const ys = track(seq, joint, 1);
  return (
    <circle cx={xs[0]} cy={ys[0]} r={r} fill={color} stroke="white" strokeWidth={2}>
      <animate attributeName="cx" values={xs.join(";")} {...timing} />
      <animate attributeName="cy" values={ys.join(";")} {...timing} />
    </circle>
  );
}

export function ExerciseFigure({
  exerciseId,
  muscle,
  label,
  controls = false,
  className,
}: {
  exerciseId: string;
  muscle: MuscleGroup;
  label: string;
  controls?: boolean;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [paused, setPaused] = useState(false);
  const motion = motions[exerciseId];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svgRef.current?.pauseAnimations();
      queueMicrotask(() => setPaused(true));
    }
  }, []);

  if (!motion) return null;

  function toggle() {
    const svg = svgRef.current;
    if (!svg) return;
    if (svg.animationsPaused()) svg.unpauseAnimations();
    else svg.pauseAnimations();
    setPaused(svg.animationsPaused());
  }

  const { frames } = motion;
  // Forward then back, so a two-frame motion plays A, B, A.
  const seq: Pose[] = [...frames, ...frames.slice(0, -1).reverse()];
  const steps = seq.length - 1;
  const timing = {
    dur: `${steps * SECONDS_PER_STEP}s`,
    repeatCount: "indefinite",
    calcMode: "spline",
    keyTimes: seq.map((_, i) => (i / steps).toFixed(3)).join(";"),
    keySplines: Array(steps).fill("0.45 0 0.25 1").join(";"),
  };

  const hasSpine = "mid" in frames[0];
  const body: [string, string, Kind][] = [
    ...(hasSpine
      ? ([
          ["shoulder", "mid", "torso"],
          ["mid", "hip", "torso"],
        ] as [string, string, Kind][])
      : ([["shoulder", "hip", "torso"]] as [string, string, Kind][])),
    ["shoulder", "head", "other"],
    ["shoulder", "elbow", "arm"],
    ["elbow", "hand", "arm"],
    ["hip", "knee", "leg"],
    ["knee", "foot", "leg"],
  ];

  const hot = highlighted[muscle];
  const extras: Link[] = motion.extras ?? [];
  const far = extras.filter((l) => l[2] === "far");
  const equipment = extras.filter((l) => l[2] !== "far");

  return (
    <div className={`relative ${className ?? ""}`}>
      <svg
        ref={svgRef}
        viewBox="0 -24 320 244"
        role="img"
        aria-label={`${label} demonstration`}
        className="h-full w-full"
      >
        <line x1="16" y1="204" x2="304" y2="204" stroke="#e0ddd8" strokeWidth="3" strokeLinecap="round" />

        {motion.scene?.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b9b6b0" strokeWidth="6" strokeLinecap="round" />
        ))}

        {far.map(([a, b], i) => (
          <Segment seq={seq} timing={timing} key={`far${i}`} a={a} b={b} color={FAR} width={9} />
        ))}

        {equipment.map(([a, b, style], i) =>
          style === "cable" ? (
            <Segment seq={seq} timing={timing} key={`eq${i}`} a={a} b={b} color="#a3a3a3" width={2} />
          ) : (
            <Segment seq={seq} timing={timing} key={`eq${i}`} a={a} b={b} color="#8a8a8a" width={6} />
          ),
        )}

        {body.map(([a, b, kind]) => (
          <Segment
            seq={seq}
            timing={timing}
            key={`${a}-${b}`}
            a={a}
            b={b}
            color={hot.includes(kind) ? HOT : BODY}
            width={kind === "other" ? 5 : 10}
          />
        ))}

        <Dot seq={seq} timing={timing} joint="head" r={11} color={BODY} />

        {motion.weight && (
          <Dot
            seq={seq}
            timing={timing}
            joint={motion.weightAt ?? "hand"}
            r={motion.weight === "bar" ? 10 : 7}
            color="#202124"
          />
        )}
      </svg>

      {controls && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play animation" : "Pause animation"}
          className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </div>
  );
}
