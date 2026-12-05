/**
 * "The Subway Car": three invented strangers, each met through six media,
 * from a like to a seat across from them on the train. At each step the
 * player guesses how they are. Each medium has a bias, not a verdict: more
 * bandwidth is not always more truth.
 */

export const levels = ["like", "profile", "text", "phone", "video", "train"] as const;
export type Level = (typeof levels)[number];

export const levelLabel: Record<Level, string> = {
  like: "A like",
  profile: "A profile",
  text: "A message",
  phone: "A call",
  video: "A video call",
  train: "On the train",
};

export type Face = {
  eyes: "forward" | "down" | "away" | "closed";
  mouth: "smile" | "flat" | "tight" | "small";
  brows?: "worried" | "neutral";
  tired?: boolean;
};

export type Figure = {
  slump: number; // 0 upright, 1 hunched
  hood?: boolean;
  earbuds?: boolean;
  wristband?: boolean;
  badge?: boolean;
  hold?: "bag" | "book" | "phone";
};

/**
 * A cue the player can say they went by. `read` is what it actually pointed to:
 * "true" toward how they really are, "false" away from it, "empty" toward nothing.
 */
export type CueRead = "true" | "false" | "empty";
export type Cue = { label: string; read: CueRead };

/** The cue choice when nothing in particular told you. */
export const FEELING = "feeling";

/** Cue ids are "<level index>-<cue index>", or FEELING. */
export const cueId = (level: number, i: number) => `${level}-${i}`;

export function cueOf(s: Stranger, id: string | undefined): Cue | undefined {
  if (!id || id === FEELING) return undefined;
  const [l, i] = id.split("-").map(Number);
  return s.cues[levels[l]]?.[i];
}

/** A point on the guessing square: x from low (-1) to bright (1), y from calm (-1) to tense (1). */
export type Mood = { x: number; y: number };

/** Small ink drawings for profile posts. */
export type Thumb = "plant" | "coffee" | "cat" | "baby" | "pot";

/** What's behind them on a video call. */
export type Backdrop = "corridor" | "room" | "ceiling";

export type Stranger = {
  name: string;
  initial: string;
  handle: string;
  like: string;
  /** When the like arrived: a cue in itself. */
  likeTime: string;
  profile: {
    bio: string;
    stats: { posts: number; followers: number; following: number };
    since: string;
    posts: { text: string; when: string; img: Thumb; likes: number }[];
  };
  chat: { status: string; when: string };
  /** delay: seconds of typing before it appears. restarts: times the typing stops and starts again first. */
  text: { from: "you" | "them"; text: string; delay: number; restarts?: number }[];
  phone: { text: string; note?: boolean; pause?: number }[];
  /** On a video call the face moves between `face` and `alt`. */
  video: { face: Face; alt: Face; close?: boolean; backdrop: Backdrop; caption: string };
  figure: Figure;
  moments: { caption: string; face: Face }[];
  /** What the player might have gone by at each medium, and where it really pointed. */
  cues: Record<Level, Cue[]>;
  truth: Mood & { story: string; carried: string };
};

export const strangers: Stranger[] = [
  {
    name: "Ana",
    initial: "A",
    handle: "@ana.k",
    like: "ana.k liked your photo.",
    likeTime: "2:14 AM",
    profile: {
      bio: "coffee, cats & chaos ☀︎",
      stats: { posts: 214, followers: 1203, following: 980 },
      since: "2016",
      posts: [
        { text: "sunday reset 🌿 grateful for slow mornings", when: "3 days ago", img: "plant", likes: 87 },
        { text: "new plant who dis", when: "2 weeks ago", img: "coffee", likes: 102 },
        { text: "he thinks he pays rent", when: "1 month ago", img: "cat", likes: 140 },
      ],
    },
    chat: { status: "Active now", when: "Today 11:48 PM" },
    text: [
      { from: "you", text: "hey! how are you?", delay: 0 },
      { from: "them", text: "haha all good!! just busy 😅", delay: 1.4, restarts: 2 },
      { from: "them", text: "you?", delay: 0.8 },
    ],
    phone: [
      { text: "Hey! Yeah, no, I'm good." },
      { text: "(a pause)", note: true, pause: 2 },
      { text: "It's been a long week, that's all." },
      { text: "(she clears her throat)", note: true, pause: 1 },
      { text: "Anyway! How are you?" },
    ],
    video: {
      face: { eyes: "forward", mouth: "smile", brows: "worried", tired: true },
      alt: { eyes: "away", mouth: "flat", brows: "worried", tired: true },
      backdrop: "corridor",
      caption: "She's smiling. Every few seconds she glances at something off-screen.",
    },
    figure: { slump: 0.45, wristband: true, hold: "phone" },
    moments: [
      { caption: "She smiles at a child across the aisle.", face: { eyes: "forward", mouth: "smile", tired: true } },
      { caption: "When the child looks away, the smile goes.", face: { eyes: "down", mouth: "flat", brows: "worried", tired: true } },
      { caption: "A hospital visitor's wristband. She turns it, again and again.", face: { eyes: "down", mouth: "tight", brows: "worried", tired: true } },
      { caption: "Her phone lights up. She doesn't answer. She holds it for a long time.", face: { eyes: "closed", mouth: "tight", brows: "worried", tired: true } },
    ],
    cues: {
      like: [
        { label: "That she liked it at all", read: "empty" },
        { label: "The heart", read: "empty" },
        { label: "It came at 2:14 a.m.", read: "true" },
      ],
      profile: [
        { label: "“coffee, cats & chaos ☀︎”", read: "false" },
        { label: "“grateful for slow mornings”", read: "false" },
        { label: "Nothing posted for three days", read: "true" },
      ],
      text: [
        { label: "“all good!!”", read: "false" },
        { label: "The 😅", read: "true" },
        { label: "“just busy”", read: "true" },
        { label: "How fast she turned it back to you", read: "true" },
        { label: "The typing that stopped and started", read: "true" },
      ],
      phone: [
        { label: "“I’m good”", read: "false" },
        { label: "The pause", read: "true" },
        { label: "“A long week, that’s all”", read: "true" },
        { label: "The bright “Anyway!”", read: "true" },
      ],
      video: [
        { label: "Her smile", read: "false" },
        { label: "The glances off-screen", read: "true" },
        { label: "Her tired eyes", read: "true" },
      ],
      train: [
        { label: "Her smile at the child", read: "false" },
        { label: "The smile going", read: "true" },
        { label: "The wristband", read: "true" },
        { label: "The call she didn’t answer", read: "true" },
      ],
    },
    truth: {
      x: -0.65,
      y: 0.7,
      story: "Her father went into the hospital on Tuesday. She has been there every night since. She is frightened and very tired, and she hasn't told most people.",
      carried: "The train. What she did when she thought no one was watching.",
    },
  },
  {
    name: "Theo",
    initial: "",
    handle: "@t_",
    like: "t_ liked your photo.",
    likeTime: "11:52 PM",
    profile: { bio: "", stats: { posts: 0, followers: 41, following: 212 }, since: "2017", posts: [] },
    chat: { status: "Active 4h ago", when: "Today 11:48 PM" },
    text: [
      { from: "you", text: "hey, how are you?", delay: 0 },
      {
        from: "them",
        text: "honestly? really good. i finished the thing i've been writing for three years. last night, around 4am. i haven't told anyone yet. you're the first person who asked.",
        delay: 4.5,
      },
    ],
    phone: [
      { text: "Hey." },
      { text: "(a pause)", note: true, pause: 2 },
      { text: "Yeah. Good." },
      { text: "(a longer pause)", note: true, pause: 3 },
      { text: "Not much. You?" },
    ],
    video: {
      face: { eyes: "away", mouth: "flat" },
      alt: { eyes: "down", mouth: "flat" },
      backdrop: "room",
      caption: "He looks just past the camera. Short answers. He seems to want to hang up.",
    },
    figure: { slump: 0.85, hood: true, earbuds: true },
    moments: [
      { caption: "Hood up, earbuds in. He looks at nothing.", face: { eyes: "down", mouth: "flat" } },
      { caption: "Someone bumps him. He doesn't look up.", face: { eyes: "down", mouth: "tight" } },
      { caption: "For a second, the corner of his mouth lifts. Then it's gone.", face: { eyes: "down", mouth: "small" } },
      { caption: "He gets off without looking at anyone.", face: { eyes: "away", mouth: "flat" } },
    ],
    cues: {
      like: [
        { label: "That he liked it at all", read: "empty" },
        { label: "No name, just “t_”", read: "empty" },
        { label: "It came near midnight", read: "empty" },
      ],
      profile: [
        { label: "No bio", read: "false" },
        { label: "No posts", read: "false" },
      ],
      text: [
        { label: "How long he took to type", read: "true" },
        { label: "“honestly? really good.”", read: "true" },
        { label: "“you’re the first person who asked”", read: "true" },
        { label: "The lowercase", read: "empty" },
      ],
      phone: [
        { label: "“Yeah. Good.”", read: "true" },
        { label: "The long pauses", read: "false" },
        { label: "“Not much.”", read: "false" },
      ],
      video: [
        { label: "His eyes past the camera", read: "false" },
        { label: "The short answers", read: "false" },
        { label: "Wanting to hang up", read: "false" },
      ],
      train: [
        { label: "Hood up, earbuds in", read: "false" },
        { label: "Not looking up when bumped", read: "false" },
        { label: "The corner of his mouth", read: "true" },
        { label: "Leaving without a look", read: "false" },
      ],
    },
    truth: {
      x: 0.75,
      y: -0.35,
      story: "Last night he finished a novel he has been writing for three years. He is quietly overjoyed. Out loud he can't say so; in writing, he can.",
      carried: "His words. In a message he could say what his face never would.",
    },
  },
  {
    name: "Rosa",
    initial: "R",
    handle: "Rosa M.",
    like: "Rosa M. liked your photo.",
    likeTime: "6:05 AM",
    profile: {
      bio: "",
      stats: { posts: 2, followers: 88, following: 61 },
      since: "2021",
      posts: [
        { text: "My grandson Mateo 6 months!!! ❤️❤️❤️", when: "1 week ago", img: "baby", likes: 64 },
        { text: "Domingo 🙏", when: "3 weeks ago", img: "pot", likes: 31 },
      ],
    },
    chat: { status: "Active yesterday", when: "Today 11:48 PM" },
    text: [
      { from: "you", text: "hey, how are you?", delay: 0 },
      { from: "them", text: "Ok.", delay: 6, restarts: 1 },
    ],
    phone: [
      { text: "(she laughs)", note: true },
      { text: "Oh, you won't believe the night I had." },
      { text: "(she tells you the whole story, and laughs through most of it)", note: true, pause: 2 },
      { text: "And the baby? So big now. Come Sunday, I'm making pozole." },
    ],
    video: {
      face: { eyes: "forward", mouth: "smile" },
      alt: { eyes: "closed", mouth: "smile" },
      close: true,
      backdrop: "ceiling",
      caption: "She holds the phone too close: half her face and a ceiling light. She's laughing.",
    },
    figure: { slump: 0.6, badge: true, hold: "bag" },
    moments: [
      { caption: "A work badge under her coat. She's coming off a night shift.", face: { eyes: "closed", mouth: "flat", tired: true } },
      { caption: "She sleeps for two stops.", face: { eyes: "closed", mouth: "flat", tired: true } },
      { caption: "A baby across the aisle grabs her finger. She lights up.", face: { eyes: "forward", mouth: "smile", tired: true } },
      { caption: "She's still smiling long after the baby has gone.", face: { eyes: "down", mouth: "smile", tired: true } },
    ],
    cues: {
      like: [
        { label: "That she liked it at all", read: "empty" },
        { label: "Her full name", read: "empty" },
        { label: "It came at 6:05 a.m.", read: "true" },
      ],
      profile: [
        { label: "“My grandson Mateo 6 months!!!”", read: "true" },
        { label: "No bio", read: "empty" },
      ],
      text: [
        { label: "“Ok.”", read: "false" },
        { label: "The six-second wait", read: "false" },
        { label: "The period", read: "false" },
      ],
      phone: [
        { label: "Her laugh", read: "true" },
        { label: "“The night I had”", read: "true" },
        { label: "The pozole on Sunday", read: "true" },
      ],
      video: [
        { label: "Her laughing", read: "true" },
        { label: "The phone held too close", read: "empty" },
      ],
      train: [
        { label: "The work badge", read: "true" },
        { label: "Sleeping for two stops", read: "true" },
        { label: "Lighting up at the baby", read: "true" },
        { label: "Still smiling after", read: "true" },
      ],
    },
    truth: {
      x: 0.6,
      y: -0.55,
      story: "She works nights at a care home and is bone-tired, and she is happy: a new grandson, a full table on Sundays. She just doesn't type.",
      carried: "Her voice. Her message looked cold; she simply doesn't text.",
    },
  },
];

/** 1 when the guess is exactly right, 0 at the far corner of the square. */
export const readLabel: Record<CueRead, string> = {
  true: "pointed the right way",
  false: "pointed the wrong way",
  empty: "said nothing about how they were",
};

export function closeness(a: Mood, b: Mood): number {
  return 1 - Math.hypot(a.x - b.x, a.y - b.y) / Math.hypot(2, 2);
}
