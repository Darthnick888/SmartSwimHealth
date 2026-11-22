export type PainLocation =
  | "Shoulder"
  | "Shoulder Rotator"
  | "Neck"
  | "Lower Back"
  | "Back"
  | "Hip"
  | "Knee"
  | "Ankle"
  | "Wrist";

export const locationsList: PainLocation[] = [
  "Shoulder",
  "Shoulder Rotator",
  "Neck",
  "Lower Back",
  "Back",
  "Hip",
  "Knee",
  "Ankle",
  "Wrist"
];

export const stretches: Record<string, string[]> = {
  shoulder: [
    "Sleeper stretch - Hold for 30 seconds each side",
    "Cross-body shoulder stretch - Pull arm across chest",
    "Doorway pectoral stretch - Lean forward gently",
    "Reverse shoulder shrug - Hold 10 seconds, repeat 10x"
  ],
  shoulder_rotator: [
    "Internal rotation - Hold arm at 90°, rotate inward",
    "External rotation - Hold arm at 90°, rotate outward",
    "Sleeper stretch - Hold for 30 seconds each side",
    "Band pull-aparts - 3 sets of 12 reps"
  ],
  neck: [
    "Neck tilt - Tilt ear toward shoulder, hold 20 seconds",
    "Neck rotation - Look over each shoulder, hold 15 seconds",
    "Chin tucks - 3 sets of 10 reps",
    "Neck flexion - Gently bring chin to chest, hold 20 seconds"
  ],
  lower_back: [
    "Child's pose - Hold for 30-45 seconds",
    "Knee to chest stretch - Hold each leg 30 seconds",
    "Cat-cow stretch - Flow between positions for 10 reps",
    "Piriformis stretch - Hold 30 seconds each side"
  ],
  lower: [
    "Child's pose - Hold for 30-45 seconds",
    "Knee to chest stretch - Hold each leg 30 seconds",
    "Cat-cow stretch - Flow between positions for 10 reps",
    "Piriformis stretch - Hold 30 seconds each side"
  ],
  back: [
    "Child's pose - Hold for 30-45 seconds",
    "Knee to chest stretch - Hold each leg 30 seconds",
    "Cat-cow stretch - Flow between positions for 10 reps",
    "Supine spinal twist - Hold 30 seconds each side"
  ],
  hip: [
    "Pigeon pose - Hold 45 seconds each side",
    "Hip flexor stretch - Lunge position, hold 30 seconds",
    "Butterfly stretch - Hold 30-45 seconds",
    "Lying figure-4 stretch - Hold 30 seconds each side"
  ],
  knee: [
    "Quad stretch - Pull foot to glute, hold 30 seconds",
    "Hamstring stretch - Bent knee, fold forward gently",
    "Calf stretch - Against wall or step, hold 30 seconds",
    "IT band stretch - Standing position, hold 30 seconds each side"
  ],
  ankle: [
    "Ankle circles - Rotate ankle 10 times each direction",
    "Calf stretch - Against wall or step, hold 30 seconds",
    "Plantar fascia roll - Use ball under foot, roll for 1 minute",
    "Shin stretch - Press top of foot down, hold 20 seconds"
  ],
  wrist: [
    "Wrist flexor stretch - Palm up, gently press back",
    "Wrist extensor stretch - Palm down, gently press down",
    "Pronation/supination - Rotate forearm palm up/down",
    "Prayer stretch - Hold hands in prayer position, slowly lower"
  ]
};

export type StretchMedia = {
  src: string;
  alt: string;
};

export const stretchMedia: Record<string, StretchMedia> = {
  "sleeper stretch": {
    src: "https://media.post.rvohealth.io/wp-content/uploads/2023/08/400x400_Sleeper_Stretch_Sleeper_Stretch.gif",
    alt: "Animated demonstration of the sleeper stretch"
  },
  "cross-body shoulder stretch": {
    src: "https://i.ytimg.com/vi/Pg0JvLSfWwM/maxresdefault.jpg",
    alt: "Demonstration of a cross-body shoulder stretch"
  },
  "doorway pectoral stretch": {
    src: "https://digitaldentistrynm.com/wp-content/uploads/2019/08/doorway-stretches.jpg",
    alt: "Demonstration of a doorway pectoral stretch"
  },
  "child's pose": {
    src: "https://workoutguru.fit/wp-content/uploads/2023/10/child-pose-male-video-exercise-guide-tips-2-1536x864.jpg",
    alt: "Demonstration of child's pose"
  },
  "neck tilt": {
    src: "https://samarpanphysioclinic.com/wp-content/uploads/2019/02/Neck-tilt-side-to-side.gif",
    alt: "Animated demonstration of a neck tilt"
  },
  "neck rotation": {
    src: "https://fitnessprogramer.com/wp-content/uploads/2021/07/Rotating-Neck-Stretch.gif",
    alt: "Animated demonstration of neck rotation"
  },
  "chin tucks": {
    src: "https://images.ctfassets.net/yixw23k2v6vo/39MBSncaS8H8Jpl4CLUDcZ/0a45e20d6313a125ccc094c790159d9a/CHIN_TUCK.jpg",
    alt: "Demonstration of chin tucks"
  },
  "neck flexion": {
    src: "https://bodyworksprime.com/wp-content/uploads/neck-flexion.jpg",
    alt: "Demonstration of neck flexion"
  },
  "knee to chest stretch": {
    src: "https://gymvisual.com/img/p/9/1/4/5/9145.gif",
    alt: "Animated demonstration of a knee-to-chest stretch"
  },
  "cat-cow stretch": {
    src: "https://media.tenor.com/LPwFzdwK9AEAAAAM/cat-cow-stretch.gif",
    alt: "Animated demonstration of the cat-cow stretch"
  },
  "piriformis stretch": {
    src: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Piriformis-Stretch.gif",
    alt: "Animated demonstration of the piriformis stretch"
  },
  "pigeon pose": {
    src: "https://liftmanual.com/wp-content/uploads/2023/04/pigeon-hip-stretch.gif",
    alt: "Animated demonstration of pigeon pose"
  },
  "hip flexor stretch": {
    src: "https://cdn.jefit.com/assets/img/exercises/gifs/908.gif",
    alt: "Animated demonstration of a hip flexor stretch"
  },
  "butterfly stretch": {
    src: "https://1.bp.blogspot.com/-wVHDJ8nFnrE/XstqWIG4m-I/AAAAAAAAD0c/WRDNcCAOXOcCZzfGXjSojde5K7J25LcKQCLcBGAsYHQ/s1600/butterfly.gif",
    alt: "Animated demonstration of the butterfly stretch"
  },
  "lying figure-4 stretch": {
    src: "https://cdn-prod.medicalnewstoday.com/content/images/articles/326/326922/a-gif-of-a-figure-4-stretch.gif",
    alt: "Animated demonstration of a lying figure-4 stretch"
  },
  "quad stretch": {
    src: "https://www.spotebi.com/wp-content/uploads/2015/03/quad-stretch-exercise-illustration.gif",
    alt: "Animated demonstration of a quad stretch"
  },
  "hamstring stretch": {
    src: "https://gymvisual.com/img/p/1/8/3/3/8/18338.gif",
    alt: "Animated demonstration of a hamstring stretch"
  }
};

export function getStretchesForLocation(location: string): string[] {
  if (!location.trim()) return [];
  const lowercased = location.toLowerCase();

  for (const [key, value] of Object.entries(stretches)) {
    if (lowercased.includes(key) || key.includes(lowercased.split(" ")[0] || "")) {
      return value;
    }
  }

  return [];
}

export function getStretchMediaForStretch(stretch: string): StretchMedia | null {
  const normalized = stretch.trim().toLowerCase();
  const mediaKey = Object.keys(stretchMedia).find((key) => normalized.startsWith(key));
  return mediaKey ? stretchMedia[mediaKey] : null;
}

export type CauseGuide = {
  title: string;
  context?: string;
  sections: { heading: string; items: string[] }[];
};

export const causeGuides: Record<string, CauseGuide> = {
  shoulder: {
    title: 'Shoulder ("Swimmer\'s Shoulder")',
    context: "Most common injury",
    sections: [
      {
        heading: "Common injuries",
        items: ["Rotator cuff inflammation", "Shoulder impingement", "Tendinitis"]
      },
      {
        heading: "Causes",
        items: ["Thousands of overhead arm movements", "Poor stroke technique", "Weak shoulder stabilizers"]
      }
    ]
  },
  knee: {
    title: "Knee (\"Breaststroker's Knee\")",
    context: "Especially common in breaststroke.",
    sections: [
      {
        heading: "Causes",
        items: ["Repetitive whip kick", "Stress on the medial collateral ligament (MCL)", "Hip and knee rotation"]
      }
    ]
  },
  lower_back: {
    title: "Lower back pain",
    context: "Common in butterfly and breaststroke.",
    sections: [
      {
        heading: "Causes",
        items: ["Repeated back extension", "Weak core muscles"]
      }
    ]
  },
  neck: {
    title: "Neck pain",
    sections: [
      {
        heading: "Causes",
        items: ["Repeated breathing to one side", "Poor body position"]
      }
    ]
  },
  hip: {
    title: "Hip injuries",
    context: "Often seen in breaststrokers because of repeated external hip rotation.",
    sections: []
  }
};

export function getCauseGuideForLocation(location: string): CauseGuide | null {
  const normalized = location.trim().toLowerCase();
  if (!normalized) return null;
  if (normalized.startsWith("shoulder")) return causeGuides.shoulder;
  if (normalized.startsWith("knee")) return causeGuides.knee;
  if (normalized === "lower back") return causeGuides.lower_back;
  if (normalized === "back") return causeGuides.lower_back;
  if (normalized.startsWith("neck")) return causeGuides.neck;
  if (normalized.startsWith("hip")) return causeGuides.hip;
  return null;
}
