import deepseekHarness from "@/assets/deepseek-harness.png";
import claudeCode from "@/assets/skill-claude-code.png";
import codex from "@/assets/skill-codex.png";
import openCode from "@/assets/skill-opencode.png";

import type { SkillGroup } from "./types";

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "llm",
    accent: "indigo",
    tags: [
      { name: "Claude API / OpenAI API", icon: { kind: "emoji", value: "🔌" } },
      { name: "Agent / Tool Use", icon: { kind: "emoji", value: "🤖" } },
      { name: "Prompt Engineering", icon: { kind: "emoji", value: "✨" } },
    ],
  },
  {
    id: "tools",
    accent: "indigo",
    tags: [
      { name: "Claude Code", icon: { kind: "image", source: claudeCode } },
      { name: "Codex", icon: { kind: "image", source: codex } },
      { name: "OpenCode", icon: { kind: "image", source: openCode } },
      {
        name: "DeepSeek Harness",
        icon: { kind: "image", source: deepseekHarness },
      },
    ],
  },
  {
    id: "ml",
    accent: "indigo",
    tags: [{ name: "Machine Learning", icon: { kind: "emoji", value: "🧠" } }],
  },
  {
    id: "web3",
    accent: "violet",
    tags: [
      { name: "Solidity", icon: { kind: "emoji", value: "📜" } },
      { name: "Hardhat / Foundry", icon: { kind: "emoji", value: "🛠️" } },
      { name: "ERC-20 / 721 / 1155", icon: { kind: "emoji", value: "🪙" } },
      { name: "Upgradeable (UUPS)", icon: { kind: "emoji", value: "🔄" } },
      { name: "EVM / Layer 2", icon: { kind: "emoji", value: "⛓️" } },
    ],
  },
];
