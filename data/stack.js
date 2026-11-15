// Icons live in assets/stack. Most come from svgl.app; `icon` is a pair
// when the logo needs a separate light-theme and dark-theme file.
const themed = (name, ext = "svg") => ({
  light: `assets/stack/${name}-light.${ext}`,
  dark: `assets/stack/${name}-dark.${ext}`,
});
const single = (file) => `assets/stack/${file}`;

export const stack = [
  {
    id: "coding",
    title: "Coding",
    items: [
      { name: "Cursor", url: "https://cursor.com", icon: themed("cursor") },
      { name: "Claude Code", url: "https://claude.com/product/claude-code", icon: single("claude-code.svg") },
      { name: "ChatGPT", url: "https://chatgpt.com", icon: themed("openai") },
      { name: "OpenCode", url: "https://opencode.ai", icon: themed("opencode") },
      { name: "Devin", url: "https://devin.ai", icon: themed("devin") },
      { name: "Grok", url: "https://grok.com", icon: themed("grok") },
      { name: "T3 Code", url: "https://t3.codes", icon: single("t3code.png") },
    ],
  },
  {
    id: "browsers",
    title: "Browsers",
    items: [
      { name: "Chrome", url: "https://www.google.com/chrome/", icon: single("chrome.svg") },
      { name: "Brave", url: "https://brave.com", icon: single("brave.svg") },
      { name: "Firefox", url: "https://www.firefox.com", icon: single("firefox.svg") },
    ],
  },
  {
    id: "others",
    title: "Others",
    items: [
      { name: "Macshot", url: "https://macshot.io", icon: single("macshot.png") },
      { name: "Discord", url: "https://discord.com", icon: single("discord.svg") },
      { name: "Slack", url: "https://slack.com", icon: single("slack.svg") },
      { name: "GitHub Desktop", url: "https://desktop.github.com", icon: themed("github") },
      { name: "MongoDB Compass", url: "https://www.mongodb.com/products/tools/compass", icon: themed("mongodb") },
      { name: "Postman", url: "https://www.postman.com", icon: single("postman.svg") },
      { name: "Jira", url: "https://www.atlassian.com/software/jira", icon: single("jira.svg") },
      { name: "Google Keep", url: "https://keep.google.com", icon: single("google-keep.svg") },
      { name: "Apple Notes", url: "https://www.icloud.com/notes", icon: single("apple-notes.png") },
    ],
  },
];
