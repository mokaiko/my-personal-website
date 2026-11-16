import deepseekHarness from "@/assets/deepseek-harness.png";

import type { SkillGroup, SkillIcon } from "./types";

/** Third-party favicons shown at 16px are served as-is; optimizing them gains nothing. */
function remoteIcon(src: string): SkillIcon {
  return {
    kind: "image",
    source: { src, width: 16, height: 16 },
    unoptimized: true,
  };
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "llm",
    tags: [
      { name: "Claude API / OpenAI API", icon: { kind: "emoji", value: "🔌" } },
      { name: "Agent / Tool Use", icon: { kind: "emoji", value: "🤖" } },
      { name: "Prompt Engineering", icon: { kind: "emoji", value: "✨" } },
    ],
  },
  {
    id: "tools",
    tags: [
      {
        name: "Claude Code",
        icon: remoteIcon(
          "https://cdn.prod.website-files.com/6889473510b50328dbb70ae6/689f4a9aff1f63fde75cf733_favicon.png",
        ),
      },
      {
        name: "Codex",
        icon: remoteIcon(
          "https://avatars.githubusercontent.com/u/14957082?s=48&v=4",
        ),
      },
      {
        name: "OpenCode",
        icon: remoteIcon(
          "https://avatars.githubusercontent.com/in/1549082?v=4&size=40",
        ),
      },
      {
        name: "DeepSeek Harness",
        icon: { kind: "image", source: deepseekHarness },
      },
    ],
  },
  {
    id: "ml",
    tags: [{ name: "Machine Learning", icon: { kind: "emoji", value: "🧠" } }],
  },
];
