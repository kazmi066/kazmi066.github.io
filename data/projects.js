// og:      the project's Open Graph image, 800x420 JPEG in assets/projects/og/.
//          Without one the card shows a small logo badge instead.
// wide:    the card spans both columns.
// metrics: short numbers shown in the accent colour. Update them by hand.
//          RankLocal: admin console, Dec 7 2026.
export const projects = [
  {
    title: "RankLocal",
    description:
      "Generates local business websites built to rank on Google, then deploys them and sends their pages for indexing.",
    url: "https://ranklocal.cc/",
    host: "ranklocal.cc",
    logo: "./assets/projects/ranklocal-logo.svg",
    og: "./assets/projects/og/ranklocal.jpg",
    wide: true,
    metrics: ["3.2k+ users", "5.4k+ sites generated", "249 paying customers"],
  },
  {
    title: "Bhej",
    description: "Share your IBAN and bank details with one link instead of a screenshot.",
    url: "https://bhej.cc/",
    host: "bhej.cc",
    logo: "./assets/projects/bhej-logo.png",
    og: "./assets/projects/og/bhej.jpg",
  },
  {
    title: "QuickSaas",
    description: "Put together a SaaS homepage by picking a variant for each section.",
    url: "https://quicksaas.cc/",
    host: "quicksaas.cc",
    logo: "./assets/projects/quicksaas-logo.png",
    og: "./assets/projects/og/quicksaas.jpg",
    metrics: ["500+ visitors"],
  },
  {
    title: "Better-launch",
    description: "Make product launch videos in the browser.",
    url: "https://better-launch.cc/",
    host: "better-launch.cc",
    logo: "./assets/projects/better-launch-logo.svg",
  },
  {
    title: "Heaven Design System",
    description: "A component library, documented in Storybook.",
    url: "https://kazmi066.github.io/heaven-design-system/",
    host: "storybook",
    logo: "./assets/projects/heaven-logo.svg",
  },
];

// Rotates under "Working on" in the intro.
export const workingOn = ["RankLocal", "QuickSaas", "Bhej"];

export const codepens = [
  {
    title: "Smooth native accordion",
    url: "https://codepen.io/kazmi066/pen/gbPNaQO",
  },
  {
    title: "Snake game loading button",
    url: "https://codepen.io/kazmi066/pen/WbrKawy",
  },
  {
    title: "Add to cart with offset animation",
    url: "https://codepen.io/kazmi066/pen/JoGmWKv",
  },
];
