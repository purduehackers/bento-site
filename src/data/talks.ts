// Names, titles, and summaries adapted from src/assets/brochure.png (April 11, 2026).
// Start times follow the chapters in Purdue Hackers’ recording.
export interface Talk {
  id: string;
  title: string;
  speaker: string;
  summary: string;
  links: { label: string; href: string }[];
  start: number;
}
export const recordingUrl = "https://www.youtube.com/watch?v=6tqaLtKiJJQ";

export function formatTimestamp(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${hours}:${pad(minutes)}:${pad(seconds % 60)}`;
}

export const talks: Talk[] = [
  {
    id: "varibad",
    title: "VariBAD: Variational Bayes-Adaptive Deep RL via Meta-Learning",
    speaker: "John Zeng",
    start: 40,
    summary:
      "Exploring unknown environments in reinforcement learning, with applications to robotics and recommendation systems.",
    links: [],
  },
  {
    id: "djing",
    title: "DJing from Scratch",
    speaker: "Hazel Roeder",
    start: 750,
    summary:
      "Modern DJing and its techniques, explained from a software engineer’s perspective.",
    links: [],
  },
  {
    id: "lasertag",
    title: "Lasertag",
    speaker: "Julian Triveri",
    start: 1541,
    summary: "Misadventures in turning the world into a laser tag arena.",
    links: [
      {
        label: "Exhibited at spill",
        href: "https://spill.purduehackers.com/#brochure-grid",
      },
    ],
  },
  {
    id: "gradient-descent",
    title: "Large stepsizes in gradient descent",
    speaker: "Alexandre Sauquet",
    start: 2280,
    summary: "Understanding unstable convergence in deep learning.",
    links: [],
  },
  {
    id: "birds",
    title: "BIRDS",
    speaker: "Kurt Khaustov",
    start: 3215,
    summary:
      "An exploration of ornithomancy and whether birds can predict the outcome of a BENTO presentation.",
    links: [],
  },
  {
    id: "drones",
    title: "How to Make Drones Fly Themselves",
    speaker: "Reid Jacobsen",
    start: 4092,
    summary:
      "Lessons from using machine-learning algorithms to fly simulated drones autonomously between two points.",
    links: [],
  },
  {
    id: "nugget",
    title: "iOS PosterBoard and Nugget",
    speaker: "Josh Irizarry",
    start: 4881,
    summary:
      "How iOS handles wallpapers and how Nugget uses its hidden capabilities.",
    links: [],
  },
  {
    id: "predictive-coding",
    title: "Hebb and Flow: An Intro to Predictive Coding",
    speaker: "Jack Hogan",
    start: 5562,
    summary:
      "An exploration of predictive coding networks and how they compare with other neural-network techniques.",
    links: [
      {
        label: "Jack’s account of BENTO",
        href: "https://www.jackhogan.me/blog/from-tiny-seed-to-towering-sequoia",
      },
    ],
  },
  {
    id: "door-opener",
    title: "Door-Opener & Ada-Pusher",
    speaker: "Eric Park",
    start: 6420,
    summary:
      "How the door-opening experience at Hack Night was improved with new hardware and software.",
    links: [
      {
        label: "Talk & slides",
        href: "https://ericswpark.com/pages/purdue/hackers/presentations/bento/",
      },
      {
        label: "Detailed retrospective",
        href: "https://blog.purduehackers.com/posts/door-opener-2",
      },
    ],
  },
  {
    id: "crazy-english",
    title: "The Crazy English Method",
    speaker: "Basant Sharma",
    start: 7350,
    summary:
      "An account of an English-learning method and its influence in China.",
    links: [],
  },
  {
    id: "qter",
    title: "Overcomplicating Qter’s Computer Vision for Fun and Profit",
    speaker: "Henry Rovnyak",
    start: 8227,
    summary: "Computer vision for a robot that solves Rubik’s cubes.",
    links: [
      {
        label: "Project website",
        href: "https://qter.dev/",
      },
    ],
  },
  {
    id: "mac-gaming",
    title: "You shouldn’t buy a MacBook for gaming—or should you?",
    speaker: "Aditya Gandhi",
    start: 9137,
    summary:
      "Porting Windows games to macOS and Linux through translation or emulation.",
    links: [],
  },
  {
    id: "animal-rights",
    title: "Why Animal Rights Are So Important",
    speaker: "Samuel Rogers",
    start: 9970,
    summary:
      "A talk about animal rights and their connections to the environment and individual choices.",
    links: [],
  },
  {
    id: "quantum",
    title: "Quantum Acromathics: do small balls wave through walls?",
    speaker: "Ishan Goel",
    start: 10770,
    summary:
      "Exploring quantum mechanics through mathematics, GPU computing, and visualizations.",
    links: [],
  },
  {
    id: "gifts",
    title: "How to give good gifts to anyone",
    speaker: "Kartavya Vashishtha",
    start: 11754,
    summary: "Ideas for choosing thoughtful gifts.",
    links: [],
  },
];
