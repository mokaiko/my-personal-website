import alchemyUCertificate from "@/assets/alchemy-u-certificate.png";
import alchemyUNft from "@/assets/alchemy-u-nft.webp";
import claudeAcademyAiCapabilities from "@/assets/claude-academy-ai-capabilities.png";
import claudeAcademyClaudeCode101 from "@/assets/claude-academy-claude-code-101.png";

import type { CertificateGroupId, CertificateId, ShowcaseGroup } from "./types";

export const certificateGroups: readonly ShowcaseGroup<
  CertificateGroupId,
  CertificateId
>[] = [
  {
    id: "ai",
    barClassName: "bg-orange-400",
    items: [
      {
        id: "claudeCode101",
        accent: "orange",
        images: [
          {
            source: claudeAcademyClaudeCode101,
            alt: "Claude Academy - Claude Code 101 Course Completion Badge",
          },
        ],
        meta: [
          { label: "issuer", value: "Claude Academy" },
          { label: "issuedAt", value: "2026-08-26" },
        ],
      },
      {
        id: "aiCapabilities",
        accent: "orange",
        images: [
          {
            source: claudeAcademyAiCapabilities,
            alt: "Claude Academy - AI Capabilities and Limitations Course Completion Badge",
          },
        ],
        meta: [
          { label: "issuer", value: "Claude Academy" },
          { label: "issuedAt", value: "2026-08-27" },
        ],
      },
    ],
  },
  {
    id: "nft",
    barClassName: "bg-blue-400",
    items: [
      {
        id: "alchemyU",
        accent: "blue",
        images: [
          {
            source: alchemyUCertificate,
            alt: "Alchemy University EVM Chain Certification",
          },
          {
            source: alchemyUNft,
            alt: "Alchemy University EVM Chain Certification NFT",
          },
        ],
        links: [
          {
            href: "https://opensea.io/item/shape/0xcbe9500ef4f760d05d70381ccdf0169470b137de/23",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://shapescan.xyz/token/0xCBE9500Ef4F760d05D70381cCDF0169470b137DE/instance/23",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x34F3...3612" },
          { label: "contract", value: "0xCBE95...37DE" },
          { label: "network", value: "Shape Network" },
        ],
      },
      {
        id: "encode",
        accent: "blue",
        images: [
          {
            source: {
              src: "https://i2.seadn.io/polygon/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/8516d699437d9155e2639696991b9b/da8516d699437d9155e2639696991b9b.jpeg?w=1000",
              width: 1000,
              height: 1000,
            },
            alt: "Encode Graduate Certificate NFT",
          },
        ],
        links: [
          {
            href: "https://opensea.io/item/polygon/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/1371",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://polygonscan.com/nft/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/1371",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x3a9E...10c1" },
          { label: "contract", value: "0xdBf2...51F5" },
          { label: "network", value: "Polygon Network" },
        ],
      },
      {
        id: "ethereum10Years",
        accent: "blue",
        images: [
          {
            source: {
              src: "https://i2.seadn.io/ethereum/0x26d85a13212433fe6a8381969c2b0db390a0b0ae/8497cf59a89f826df103db2bae50d4/3f8497cf59a89f826df103db2bae50d4.png?w=1000",
              width: 1000,
              height: 1000,
            },
            alt: "Ten Years Of Ethereum NFT",
          },
        ],
        links: [
          {
            href: "https://opensea.io/item/ethereum/0x26d85a13212433fe6a8381969c2b0db390a0b0ae/602055",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://etherscan.io/tx/0x6480ff81bc14a6bc1ebfec07b4640eac839789b8636057b9189388cddc2c0fa7",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x3a9E...10c1" },
          { label: "contract", value: "0x26D8...B0ae" },
          { label: "network", value: "Ethereum Mainnet" },
        ],
      },
    ],
  },
];
