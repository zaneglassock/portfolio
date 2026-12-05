/**
 * "What Was It For?": an invented short-video app, with every attention
 * feature switched on, taken apart one piece at a time. The posts never change;
 * only the form around them does.
 *
 * Every person, handle and number here is invented. The "for / does / you can"
 * text for each layer is a draft for Zane's approval, and its sources are
 * collected in reference/interactives-research/05-attention-design-sources.md.
 */

export const layerIds = ["color", "sound", "pings", "rewards", "numbers", "language", "autoplay", "algorithm", "endless"] as const;
export type LayerId = (typeof layerIds)[number];
export type Layers = Record<LayerId, boolean>;

export const allOn: Layers = {
  color: true,
  sound: true,
  pings: true,
  rewards: true,
  numbers: true,
  language: true,
  autoplay: true,
  algorithm: true,
  endless: true,
};

export type Layer = {
  id: LayerId;
  /** A short name: "Color". */
  name: string;
  /** The button that removes it: "Take away the color". */
  remove: string;
  /** What the player now sees, said plainly once it's gone. */
  gone: string;
  /** What it was for: the business purpose. */
  forWhat: string;
  /** What it does to the person using it. */
  does: string;
  /** One thing a person can actually do about it. */
  youCan: string;
  /** The sources behind "does" and "you can". */
  sources: { label: string; href: string }[];
};

export const layers: Layer[] = [
  {
    id: "color",
    name: "Color",
    remove: "Take away the color",
    gone: "Everything is grey now.",
    forWhat:
      "Bright, saturated color catches the eye before you've decided to look. Red is saved for the things meant to feel urgent: badges, hearts, the record button.",
    does: "It makes the screen more rewarding to look at than the room around it, so the eye goes back to it first.",
    youCan: "Most phones can show the whole screen in grayscale, in the accessibility settings (on some Android phones, only at bedtime).",
    sources: [{ label: "Holte & Ferraro, The Social Science Journal (2020)", href: "https://doi.org/10.1080/03623319.2020.1737461" }],
  },
  {
    id: "sound",
    name: "Sound and buzz",
    remove: "Take away the sound",
    gone: "Silence. No beat, no chimes, no buzz in your hand.",
    forWhat:
      "Sound reaches you when you aren't looking. Some feeds start videos with the sound on, and every alert comes with a chime or a buzz, so the phone can call you back from across the room.",
    does: "Even an alert you ignore costs attention. In a lab study, people made more mistakes on a task right after a call or text alert, though they never touched their phones.",
    youCan: "Let notifications arrive silently. Some apps can start videos muted: YouTube's 'Playback in feeds', Facebook's 'Reels start with sound'.",
    sources: [
      { label: "Stothart, Mitchum & Yehnert, JEP: Human Perception and Performance (2015)", href: "https://doi.org/10.1037/xhp0000100" },
      { label: "YouTube Help, Playback in feeds", href: "https://support.google.com/youtube/answer/7640367?hl=en" },
    ],
  },
  {
    id: "pings",
    name: "Pings",
    remove: "Take away the pings",
    gone: "No more alerts, no more red counts on the inbox.",
    forWhat:
      "A notification is an invitation back that arrives on the app's schedule, not yours. A badge that stays until you open it turns 'later' into a small debt.",
    does: "Each one splits your attention, even when you don't open it. In a two-week study, students reported more inattention in the week their alerts were on, with the phone in reach, than in the week alerts were off and the phone was put away.",
    youCan: "Get notifications in a batch a few times a day. In one study that helped people more than turning them all off, which made some of them anxious about missing things.",
    sources: [
      { label: "Kushlev et al., CHI (2016)", href: "https://doi.org/10.1145/2858036.2858359" },
      { label: "Fitz et al., Computers in Human Behavior (2019)", href: "https://scholars.duke.edu/publication/1402953" },
    ],
  },
  {
    id: "rewards",
    name: "Rewards",
    remove: "Take away the rewards",
    gone: "No bursts, no confetti, no streak.",
    forWhat:
      "Rewards that come sometimes but not always (a burst of hearts, a surprise bonus, a streak kept alive) give you a reason to check one more time.",
    does: "Likes work like rewards. Across more than a million posts, people posted sooner after getting more likes, the way reward learning predicts. A streak adds a reason to come back that has nothing to do with wanting to.",
    youCan: "Notice which rewards are about the app (streaks, points) and which are about people. Only the second kind needs you.",
    sources: [{ label: "Lindström et al., Nature Communications (2021)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7910435/" }],
  },
  {
    id: "numbers",
    name: "Numbers",
    remove: "Take away the numbers",
    gone: "No likes, views or follower counts.",
    forWhat:
      "Counts turn a post into a score. A big number tells you what to think of a post before you've seen it, and keeps everyone, viewers and posters, comparing.",
    does: "You start reading the number first and the post second, and measuring yourself by your own. Artists have built browser tools that hide every number on a platform, just to let people feel what the numbers were doing.",
    youCan: "Instagram and Facebook let you hide like counts, on what you see and on what you post. After two years of testing, they made it an option, not the default.",
    sources: [{ label: "Meta, Giving people more control (2021)", href: "https://about.instagram.com/blog/announcements/giving-people-more-control" }],
  },
  {
    id: "language",
    name: "Pushy words",
    remove: "Take away the pushy words",
    gone: "The app speaks plainly now: 'Posts', not 'For You 🔥'.",
    forWhat:
      "Words like 'don't miss', 'trending', 'only 2 hours left' and 'keep watching' are written to create urgency. Researchers who catalogue manipulative design call these urgency and nagging.",
    does: "They make leaving feel like losing something. Without them, stopping is just stopping.",
    youCan: "When an app tells you to hurry, ask what happens if you don't. Usually nothing.",
    sources: [{ label: "Gray et al., The Dark (Patterns) Side of UX Design, CHI (2018)", href: "https://deceptive.design/articles/the-dark-patterns-side-of-ux-design" }],
  },
  {
    id: "autoplay",
    name: "Autoplay",
    remove: "Take away autoplay",
    gone: "Nothing moves until you tap it, and it moves slowly.",
    forWhat:
      "When the next thing starts by itself, quick and already moving, the end of a video stops being a place to decide whether to keep watching.",
    does: "In a survey of YouTube users, autoplay and recommendations were the features most often said to take away their sense of control. The end of a video, they said, was a natural place to stop.",
    youCan: "Many apps have an autoplay setting. Turning it off puts the choice back before each video.",
    sources: [{ label: "Lukoff et al., CHI (2021)", href: "https://arxiv.org/abs/2101.11778" }],
  },
  {
    id: "algorithm",
    name: "The algorithm",
    remove: "Take away the algorithm",
    gone: "The feed stops learning. Posts arrive in order, the newest first.",
    forWhat:
      "A ranked feed learns from what you do without deciding to: how long you linger, whether you watch to the end. TikTok, YouTube and Instagram have each said they use signals like these. Linger on the slime for a while and watch what comes next.",
    does: "It learns what holds you, which isn't always what you'd choose. Taking it away cuts time on that app, but the pull doesn't vanish; it moves to other apps.",
    youCan: "Instagram and Facebook have a Following feed, newest first. In the EU, the largest platforms must offer a feed that isn't based on profiling you.",
    sources: [
      { label: "Guess et al., Science (2023)", href: "https://doi.org/10.1126/science.abp9364" },
      { label: "TikTok, How TikTok recommends videos (2020)", href: "https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you" },
      { label: "Instagram, Favorites and Following", href: "https://about.instagram.com/blog/announcements/favorites-and-following" },
    ],
  },
  {
    id: "endless",
    name: "Endless scroll",
    remove: "Take away the endless scroll",
    gone: "The feed ends. There are twelve posts, then there's nothing.",
    forWhat:
      "A feed with no bottom removes the natural places to stop: the end of a page, an episode or a chapter. The designer who invented it in 2006 has since said he is sorry.",
    does: "Without a stopping point, you stop when something outside interrupts you, not when you're done. In a week-long study of people's scrolling, most of the reasons they stopped came from around them, not from the app.",
    youCan: "Decide on the stopping point before you start, since the app won't give you one: a number of posts, or a time.",
    sources: [
      { label: "NPR, The Indicator (2026)", href: "https://thepublicsradio.org/npr/why-infinite-scrolls-inventor-wants-to-kill-his-creation/" },
      { label: "Rixen et al., PACM HCI (2023)", href: "https://doi.org/10.1145/3604275" },
    ],
  },
];

export const feelings = ["Calmer", "Duller", "Easier to put down", "I miss it", "No different"] as const;

export type SceneKind =
  | "sunset"
  | "pasta"
  | "rain"
  | "dance"
  | "city"
  | "plant"
  | "slime"
  | "fact"
  | "skate"
  | "ocean"
  | "workout"
  | "dog";

export type Post = {
  handle: string;
  caption: string;
  sound: string;
  scene: SceneKind;
  /** Invented counts. */
  likes: number;
  comments: number;
  views: number;
  /** Text shown inside the scene, if any. */
  text?: string;
};

export const posts: Post[] = [
  { handle: "marisol.films", caption: "the sun did that thing again", sound: "original sound", scene: "sunset", likes: 48_200, comments: 312, views: 910_000 },
  { handle: "cookwithdev", caption: "3-ingredient pasta for when you're too tired to cook", sound: "kitchen noises", scene: "pasta", likes: 126_000, comments: 2_104, views: 2_400_000 },
  { handle: "quietroom", caption: "rain on the window. ten minutes. no talking.", sound: "rain", scene: "rain", likes: 9_830, comments: 88, views: 140_000 },
  { handle: "jojo.moves", caption: "tried the new routine. fell twice. kept going", sound: "a song everyone's using", scene: "dance", likes: 302_000, comments: 5_610, views: 4_800_000 },
  { handle: "nightbus", caption: "the 2am bus home", sound: "original sound", scene: "city", likes: 21_400, comments: 190, views: 380_000 },
  { handle: "slowgrow", caption: "my basil, thirty days in eight seconds", sound: "soft piano", scene: "plant", likes: 74_900, comments: 640, views: 1_100_000 },
  { handle: "goo.lab", caption: "the most satisfying thing I've made", sound: "squish", scene: "slime", likes: 512_000, comments: 8_900, views: 9_200_000 },
  { handle: "smallfacts", caption: "you're welcome", sound: "original sound", scene: "fact", likes: 88_100, comments: 1_420, views: 1_600_000, text: "An octopus has three hearts." },
  { handle: "tess.rolls", caption: "first time landing it", sound: "a song everyone's using", scene: "skate", likes: 33_700, comments: 402, views: 520_000 },
  { handle: "salt.and.light", caption: "low tide this morning", sound: "waves", scene: "ocean", likes: 15_600, comments: 97, views: 210_000 },
  { handle: "coachkai", caption: "one minute. you can do one minute.", sound: "beat", scene: "workout", likes: 61_000, comments: 930, views: 870_000, text: "60" },
  { handle: "biscuit.the.dog", caption: "he heard the word walk", sound: "original sound", scene: "dog", likes: 940_000, comments: 12_800, views: 15_000_000 },
];

/** Comments that float up over each kind of video, when pings are on. Invented. */
export const liveComments: Record<SceneKind, string[]> = {
  sunset: ["where is this 😍", "needed this today", "the colors!!"],
  pasta: ["making this tonight", "that's a lot of butter 😂", "chef's kiss"],
  rain: ["I fell asleep to this", "so calm", "🌧️🌧️🌧️"],
  dance: ["the second fall 😭", "don't give up!!", "you got this"],
  city: ["this is so real", "me every friday", "the driver is a hero"],
  plant: ["mine died in a week 😭", "teach me", "so satisfying"],
  slime: ["THE SOUND", "I can hear this", "again again"],
  fact: ["wait what", "three???", "I didn't know this"],
  skate: ["47 tries 😭", "LETS GOOO", "worth it"],
  ocean: ["where's he going lol", "little guy", "peaceful"],
  workout: ["did it ✅", "my legs", "ok one more"],
  dog: ["HE KNOWS", "the jump 😂", "mine does this too"],
};

export const pings = {
  pushy: [
    "🔥 mia.k and 12 others liked your video!",
    "👀 3 new followers. See who!",
    "⏰ Your streak ends in 2h. Don't lose it!",
    "😱 Everyone's watching this right now",
    "💬 sam_r replied to you. Tap to see!",
    "🎉 Your video is taking off!",
  ],
  plain: ["mia.k liked your video", "3 people followed you", "Your streak is 12 days", "New posts", "sam_r replied to you", "Your video has new views"],
};

export const surprises = {
  pushy: ["🎉 +50 XP!", "⭐ You found a gem!", "🔥 Streak +1!", "💎 Bonus unlocked!"],
  plain: ["+50 points", "Bonus", "Streak +1", "Bonus"],
};

/** 1234 → "1.2K", 15_000_000 → "15M". */
export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return String(n);
}
