// Agent skills, grouped by the stage of work they help with.
// Categories render in this order: workflows, plan, write, review.
//
// A category's blurb says when to reach for its skills, so keep it general
// enough to cover anything added later.
//
// To add a skill, push an object into a category's `skills` array:
//   name        skill name as the agent sees it
//   href        source (repo folder or docs page)
//   source      who publishes it, shown next to the name
//   description one line on what it does
//   install     command that installs it (shell or Claude Code slash command)

export const skillCategories = [
  {
    id: "workflows",
    title: "Workflows (pick one)",
    blurb: "One command runs the whole job, from planning through review.",
    skills: [
      {
        name: "pstack",
        href: "https://github.com/cursor/plugins/tree/main/pstack",
        source: "Cursor",
        description:
          "Type /pstack:poteto-mode and it picks a playbook for the task (bug fix, feature, refactor, perf, shipping), then runs the skills each step needs, unslop included.",
        install:
          "claude plugin marketplace add cursor/plugins && claude plugin install pstack@cursor-plugins",
      },
      {
        name: "superpowers",
        href: "https://github.com/obra/superpowers",
        source: "Jesse Vincent",
        description:
          "A set of skills that hand off to each other: brainstorm the idea, write a plan, build it test-first with subagents, then request a code review.",
        install: "/plugin install superpowers@claude-plugins-official",
      },
    ],
  },
  {
    id: "plan",
    title: "Plan",
    blurb: "Before building. Turning an idea into a spec and a plan.",
    skills: [
      {
        name: "grill-me",
        href: "https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me",
        source: "Matt Pocock",
        description:
          "Questions you in rounds, each with a recommended answer, until every decision in the plan is settled. It looks up facts itself and only asks you for decisions.",
        install: "npx skills@latest add mattpocock/skills --skill grill-me grilling",
      },
      {
        name: "pick-ui-library",
        href: "https://aiforui.dev/skills/pick-ui-library",
        source: "Emil Kowalski",
        description:
          "Checks what the project already uses and helps you decide whether to build a component or use a library.",
        install: "npx skills@latest add emilkowalski/skills --skill pick-ui-library",
      },
    ],
  },
  {
    id: "write",
    title: "Write",
    blurb: "While writing code or docs.",
    skills: [
      {
        name: "modern-web-guidance",
        href: "https://developer.chrome.com/docs/modern-web-guidance",
        source: "Google Chrome",
        description:
          "Around 200 guides with Baseline browser data. The agent searches them before writing UI code, so it skips patterns the platform has replaced.",
        install: "npx modern-web-guidance@latest install",
      },
      {
        name: "senior-frontend",
        href: "https://github.com/davila7/claude-code-templates/tree/main/cli-tool/components/skills/development/senior-frontend",
        source: "claude-code-templates",
        description:
          "Reads the project before writing, builds every state (loading, empty, error, long content), then checks the page in a real browser at phone and desktop width.",
        install:
          "npx claude-code-templates@latest --skill development/senior-frontend",
      },
      {
        name: "unslop",
        href: "https://github.com/cursor/plugins/tree/main/pstack/skills/unslop",
        source: "Cursor",
        description:
          "Strips the patterns that make text read as machine-written: em dashes, puffery, \"serves as\", forced groups of three.",
        install: "npx skills add cursor/plugins --skill unslop",
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    blurb: "Before anything ships. Checking work for problems.",
    skills: [
      {
        name: "checklist-design",
        href: "https://www.checklist.design/skill",
        source: "Checklist Design",
        description:
          "Audits a screen or flow against a published design checklist, or gives quick feedback on layout, accessibility, and interaction.",
        install: "npx skills add checklist-design/skills",
      },
      {
        name: "ocd",
        href: "https://github.com/zainzafar90/skills/tree/main/skills/ocd",
        source: "Zain Zafar",
        description:
          "A last-mile polish pass over screens and code: it proves each finding with a screenshot or file:line, ranks the list, and only fixes once you approve it.",
        install: "npx skills add zainzafar90/skills --skill ocd",
      },
    ],
  },
];
