import type { StaticImageData } from "next/image";

import deepseekHarness from "@/assets/deepseek-harness.png";
import anthropicSvg from "@/assets/skill-anthropic.svg";
import arbitrumSvg from "@/assets/skill-arbitrum.svg";
import claudeCode from "@/assets/skill-claude-code.png";
import openAi from "@/assets/skill-codex.png";
import ethereumSvg from "@/assets/skill-ethereum.svg";
import foundry from "@/assets/skill-foundry.png";
import hardhat from "@/assets/skill-hardhat.png";
import machineLearningSvg from "@/assets/skill-machine-learning.svg";
import mcpSvg from "@/assets/skill-mcp.svg";
import openCode from "@/assets/skill-opencode.png";
import openZeppelinSvg from "@/assets/skill-openzeppelin.svg";
import promptSvg from "@/assets/skill-prompt.svg";
import soliditySvg from "@/assets/skill-solidity.svg";
import tokenSvg from "@/assets/skill-token.svg";

import type { SkillGroup } from "./types";

// next-env 把 *.svg 声明为 any，这里收窄成 Next 实际返回的 StaticImageData
const svg = (source: unknown) => source as StaticImageData;

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "llm",
    accent: "indigo",
    tags: [
      { name: "Claude API", icon: svg(anthropicSvg) },
      { name: "OpenAI API", icon: openAi },
      // MCP（Model Context Protocol）：智能体连接工具的开放标准
      { name: "Agent / Tool Use", icon: svg(mcpSvg) },
      { name: "Prompt Engineering", icon: svg(promptSvg) },
    ],
  },
  {
    id: "tools",
    accent: "indigo",
    tags: [
      { name: "Claude Code", icon: claudeCode },
      { name: "Codex", icon: openAi },
      { name: "OpenCode", icon: openCode },
      { name: "DeepSeek Harness", icon: deepseekHarness },
    ],
  },
  {
    id: "ml",
    accent: "indigo",
    tags: [{ name: "Machine Learning", icon: svg(machineLearningSvg) }],
  },
  {
    id: "web3",
    accent: "violet",
    tags: [
      { name: "Solidity", icon: svg(soliditySvg) },
      { name: "Hardhat", icon: hardhat },
      { name: "Foundry", icon: foundry },
      { name: "ERC-20 / 721 / 1155", icon: svg(tokenSvg) },
      // OpenZeppelin 的 UUPSUpgradeable 是 UUPS 的标准实现
      { name: "Upgradeable (UUPS)", icon: svg(openZeppelinSvg) },
      // EVM 即以太坊虚拟机，没有单独的 logo
      { name: "EVM", icon: svg(ethereumSvg) },
      // 按锁定价值计算最大的以太坊二层网络
      { name: "Layer 2", icon: svg(arbitrumSvg) },
    ],
  },
];
