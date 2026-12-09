// Stick-figure keyframes for every exercise, drawn in a 320 x 244 box
// (viewBox "0 -24 320 244", floor at y = 200). Figures face right.
// Each frame maps joint names to [x, y]. The animation plays the frames
// forward and then back again.

export type Pt = [number, number];
export type Pose = Record<string, Pt>;

/** [from joint, to joint, style]. "far" = far-side limb, "cable" = thin line, "equip" = thick equipment. */
export type Link = [string, string, ("far" | "cable" | "equip")?];

export interface Motion {
  frames: Pose[];
  extras?: Link[];
  /** Static scenery as [x1, y1, x2, y2] lines (bench, bar...). */
  scene?: [number, number, number, number][];
  weight?: "bar" | "db";
  /** Joint the weight is attached to. Defaults to "hand". */
  weightAt?: string;
}

const standing: Pose = {
  head: [150, 30],
  shoulder: [150, 52],
  hip: [150, 106],
  elbow: [152, 82],
  hand: [153, 110],
  knee: [151, 153],
  foot: [150, 200],
};

const stand = (overrides: Pose = {}): Pose => ({ ...standing, ...overrides });

const FAR_LEG: Link[] = [
  ["hip", "k2", "far"],
  ["k2", "f2", "far"],
];

const pushUpUp: Pose = {
  head: [232, 126],
  shoulder: [214, 134],
  hip: [158, 158],
  elbow: [216, 166],
  hand: [216, 196],
  knee: [112, 176],
  foot: [66, 196],
};

const pullBar: [number, number, number, number][] = [[110, -8, 200, -8]];

export const motions: Record<string, Motion> = {
  "bench-press": {
    weight: "bar",
    scene: [
      [70, 154, 250, 154],
      [90, 154, 90, 200],
      [230, 154, 230, 200],
    ],
    frames: [
      {
        head: [96, 140],
        shoulder: [120, 144],
        hip: [186, 144],
        elbow: [136, 130],
        hand: [122, 118],
        knee: [228, 160],
        foot: [236, 200],
      },
      {
        head: [96, 140],
        shoulder: [120, 144],
        hip: [186, 144],
        elbow: [121, 116],
        hand: [120, 88],
        knee: [228, 160],
        foot: [236, 200],
      },
    ],
  },

  "incline-db-press": {
    weight: "db",
    scene: [
      [112, 168, 160, 100],
      [100, 168, 150, 168],
    ],
    frames: [
      {
        head: [162, 86],
        shoulder: [152, 106],
        hip: [126, 156],
        elbow: [172, 118],
        hand: [166, 94],
        knee: [170, 152],
        foot: [172, 200],
      },
      {
        head: [162, 86],
        shoulder: [152, 106],
        hip: [126, 156],
        elbow: [162, 84],
        hand: [168, 54],
        knee: [170, 152],
        foot: [172, 200],
      },
    ],
  },

  "push-up": {
    frames: [
      pushUpUp,
      {
        head: [232, 170],
        shoulder: [214, 174],
        hip: [158, 180],
        elbow: [192, 184],
        hand: [216, 196],
        knee: [112, 188],
        foot: [66, 196],
      },
    ],
  },

  "barbell-row": {
    weight: "bar",
    frames: [
      {
        head: [202, 80],
        shoulder: [184, 88],
        hip: [122, 112],
        elbow: [188, 124],
        hand: [190, 156],
        knee: [136, 156],
        foot: [142, 200],
      },
      {
        head: [202, 80],
        shoulder: [184, 88],
        hip: [122, 112],
        elbow: [158, 116],
        hand: [186, 128],
        knee: [136, 156],
        foot: [142, 200],
      },
    ],
  },

  "lat-pulldown": {
    scene: [
      [104, 152, 160, 152],
      [150, 128, 204, 132],
    ],
    extras: [["c", "hand", "cable"]],
    frames: [
      {
        c: [160, -22],
        head: [134, 72],
        shoulder: [132, 94],
        hip: [136, 148],
        elbow: [146, 66],
        hand: [160, 38],
        knee: [190, 142],
        foot: [194, 198],
      },
      {
        c: [160, -22],
        head: [134, 72],
        shoulder: [132, 94],
        hip: [136, 148],
        elbow: [128, 122],
        hand: [156, 98],
        knee: [190, 142],
        foot: [194, 198],
      },
    ],
  },

  "pull-up": {
    scene: pullBar,
    frames: [
      {
        head: [162, 34],
        shoulder: [152, 52],
        hip: [152, 108],
        elbow: [152, 22],
        hand: [152, -8],
        knee: [158, 152],
        foot: [150, 196],
      },
      {
        head: [158, -4],
        shoulder: [150, 20],
        hip: [150, 76],
        elbow: [134, 6],
        hand: [152, -8],
        knee: [156, 120],
        foot: [148, 164],
      },
    ],
  },

  "overhead-press": {
    weight: "bar",
    frames: [stand({ elbow: [166, 78], hand: [158, 52] }), stand({ elbow: [154, 20], hand: [152, -8] })],
  },

  "lateral-raise": {
    weight: "db",
    frames: [stand({ elbow: [150, 82], hand: [150, 110] }), stand({ elbow: [180, 56], hand: [210, 56] })],
  },

  "bicep-curl": {
    weight: "db",
    frames: [stand(), stand({ elbow: [156, 82], hand: [172, 56] })],
  },

  "tricep-pushdown": {
    extras: [["c", "hand", "cable"]],
    frames: [
      stand({ c: [186, -22], elbow: [154, 82], hand: [180, 74] }),
      stand({ c: [186, -22], elbow: [154, 82], hand: [158, 112] }),
    ],
  },

  "back-squat": {
    weight: "bar",
    weightAt: "shoulder",
    frames: [
      stand({ elbow: [140, 76], hand: [156, 56] }),
      {
        head: [170, 86],
        shoulder: [160, 106],
        hip: [130, 156],
        elbow: [144, 126],
        hand: [166, 112],
        knee: [172, 150],
        foot: [152, 198],
      },
    ],
  },

  "romanian-deadlift": {
    weight: "bar",
    frames: [
      stand({ elbow: [152, 82], hand: [152, 112] }),
      {
        head: [196, 78],
        shoulder: [178, 86],
        hip: [116, 108],
        elbow: [180, 118],
        hand: [174, 152],
        knee: [130, 154],
        foot: [142, 200],
      },
    ],
  },

  "leg-press": {
    scene: [
      [62, 128, 112, 166],
      [100, 170, 150, 170],
    ],
    extras: [["p1", "p2", "equip"]],
    frames: [
      {
        head: [62, 104],
        shoulder: [76, 118],
        hip: [124, 152],
        elbow: [96, 134],
        hand: [112, 142],
        knee: [146, 116],
        foot: [184, 134],
        p1: [193, 114],
        p2: [175, 154],
      },
      {
        head: [62, 104],
        shoulder: [76, 118],
        hip: [124, 152],
        elbow: [96, 134],
        hand: [112, 142],
        knee: [159, 122],
        foot: [196, 92],
        p1: [210, 109],
        p2: [182, 75],
      },
    ],
  },

  "walking-lunge": {
    weight: "db",
    extras: FAR_LEG,
    frames: [
      stand({ k2: [146, 152], f2: [144, 200] }),
      {
        head: [146, 68],
        shoulder: [146, 88],
        hip: [146, 142],
        elbow: [148, 114],
        hand: [150, 138],
        knee: [190, 146],
        foot: [192, 198],
        k2: [106, 178],
        f2: [70, 196],
      },
    ],
  },

  "wrist-curl": {
    weight: "db",
    scene: [
      [96, 160, 180, 160],
      [110, 160, 110, 200],
      [170, 160, 170, 200],
    ],
    frames: [
      {
        head: [126, 74],
        shoulder: [128, 96],
        hip: [132, 152],
        elbow: [152, 126],
        hand: [180, 142],
        knee: [184, 150],
        foot: [186, 200],
      },
      {
        head: [126, 74],
        shoulder: [128, 96],
        hip: [132, 152],
        elbow: [152, 126],
        hand: [182, 114],
        knee: [184, 150],
        foot: [186, 200],
      },
    ],
  },

  plank: {
    frames: [
      {
        head: [232, 146],
        shoulder: [213, 153],
        hip: [158, 170],
        elbow: [216, 189],
        hand: [246, 190],
        knee: [114, 184],
        foot: [70, 198],
      },
      {
        head: [232, 143],
        shoulder: [213, 150],
        hip: [158, 165],
        elbow: [216, 189],
        hand: [246, 190],
        knee: [114, 182],
        foot: [70, 198],
      },
    ],
  },

  "hanging-leg-raise": {
    scene: pullBar,
    frames: [
      {
        head: [158, 24],
        shoulder: [150, 46],
        hip: [150, 102],
        elbow: [150, 20],
        hand: [150, -8],
        knee: [152, 148],
        foot: [150, 194],
      },
      {
        head: [158, 24],
        shoulder: [150, 46],
        hip: [150, 102],
        elbow: [150, 20],
        hand: [150, -8],
        knee: [196, 106],
        foot: [242, 104],
      },
    ],
  },

  burpee: {
    frames: [
      stand({ elbow: [152, 22], hand: [152, -6] }),
      {
        head: [178, 100],
        shoulder: [166, 116],
        hip: [122, 142],
        elbow: [184, 160],
        hand: [196, 198],
        knee: [160, 150],
        foot: [140, 198],
      },
      pushUpUp,
    ],
  },

  "worlds-greatest-stretch": {
    extras: FAR_LEG,
    frames: [
      {
        head: [204, 110],
        shoulder: [188, 120],
        hip: [140, 146],
        elbow: [192, 160],
        hand: [196, 198],
        knee: [190, 148],
        foot: [192, 198],
        k2: [100, 184],
        f2: [64, 198],
      },
      {
        head: [172, 80],
        shoulder: [166, 100],
        hip: [140, 146],
        elbow: [178, 70],
        hand: [184, 42],
        knee: [190, 148],
        foot: [192, 198],
        k2: [100, 184],
        f2: [64, 198],
      },
    ],
  },

  "cat-cow": {
    frames: [
      {
        head: [230, 152],
        shoulder: [216, 134],
        mid: [173, 116],
        hip: [130, 146],
        elbow: [216, 166],
        hand: [216, 196],
        knee: [130, 192],
        foot: [84, 196],
      },
      {
        head: [236, 116],
        shoulder: [216, 134],
        mid: [173, 158],
        hip: [130, 146],
        elbow: [216, 166],
        hand: [216, 196],
        knee: [130, 192],
        foot: [84, 196],
      },
    ],
  },
};
