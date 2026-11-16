import type { StaticImageData } from "next/image";

import apollo from "@/assets/project-apollo.webp";
import cryptoTrends from "@/assets/project-cryptotrends.webp";
import firstra from "@/assets/project-firstra.webp";
import hashtag from "@/assets/project-hashtag.webp";
import integralPractice from "@/assets/project-integral-practice.webp";
import nitchuGakuin from "@/assets/project-nitchu-gakuin.webp";
import nyushi from "@/assets/project-nyushi.webp";
import tokyoChinese from "@/assets/project-tokyo-chinese.webp";
import volcanoSvg from "@/assets/project-volcano.svg";

import type { ProjectGroupId, ProjectId, ShowcaseGroup } from "./types";

// next-env 把 *.svg 声明为 any，这里收窄成 Next 实际返回的 StaticImageData
const volcano = volcanoSvg as StaticImageData;

export const projectGroups: readonly ShowcaseGroup<
  ProjectGroupId,
  ProjectId
>[] = [
  {
    id: "edu",
    barClassName: "bg-rose-400",
    items: [
      {
        id: "nyushi",
        accent: "rose",
        images: [
          {
            source: nyushi,
            alt: "Graduate Entrance Exam Prep - AI study platform",
          },
        ],
        links: [
          {
            href: "https://nyushi-taisaku.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
      {
        id: "firstra",
        accent: "rose",
        images: [
          {
            source: firstra,
            alt: "Firstra - learning and task management app",
          },
        ],
        links: [
          {
            href: "https://apps.apple.com/jp/app/firstra/id6773582786",
            label: { text: "App Store" },
            primary: true,
          },
          {
            href: "https://firstra.vercel.app/",
            label: { action: "viewWebsite" },
          },
        ],
      },
      {
        id: "integralPractice",
        accent: "rose",
        images: [
          {
            source: integralPractice,
            alt: "Integral Practice - integral calculus drill app",
          },
        ],
        links: [
          {
            href: "https://apps.apple.com/jp/app/%E7%A9%8D%E5%88%86%E5%AE%9F%E8%B7%B5%E6%BC%94%E7%BF%92/id6818971016",
            label: { text: "App Store" },
            primary: true,
          },
        ],
      },
    ],
  },
  {
    id: "life",
    barClassName: "bg-emerald-400",
    items: [
      {
        id: "tokyoChinese",
        accent: "emerald",
        images: [
          {
            source: tokyoChinese,
            alt: "Tokyo Delicious Chinese Cuisine Complete Guide",
          },
        ],
        links: [
          {
            href: "https://chinese-restaurants-in-tokyo.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
    ],
  },
  {
    id: "web3",
    barClassName: "bg-violet-400",
    items: [
      {
        id: "nitchuGakuin",
        accent: "violet",
        images: [
          { source: nitchuGakuin, alt: "Nitchu Gakuin Digital Collections" },
        ],
        links: [
          {
            href: "https://nitchu-gakuin-collections-frontend.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
          {
            href: "https://github.com/mokaiko/nitchu-gakuin-collections",
            label: { text: "GitHub" },
          },
          {
            href: "https://opensea.io/collection/0x9d291c7a50a3bf0980e732890177fd4e0998e13a",
            label: { action: "viewNft" },
          },
        ],
      },
      {
        id: "volcano",
        accent: "violet",
        images: [
          { source: volcano, alt: "Volcano NFT - on-chain generative SVG" },
        ],
        links: [
          {
            href: "https://github.com/mokaiko/volcano-nft",
            label: { text: "GitHub" },
            primary: true,
          },
          {
            href: "https://testnet.rarible.com/collection/0x37d272B8d4f844c29eB05C5ABC8271E8f22cFeA3/activity",
            label: { action: "viewNft" },
          },
          {
            href: "https://youtu.be/g_ULDhqWbtY",
            label: { action: "viewIntroVideo" },
          },
        ],
      },
      {
        id: "apollo",
        accent: "violet",
        images: [{ source: apollo, alt: "Apollo Protocol" }],
        links: [
          {
            href: "https://github.com/0xApolloCrypto",
            label: { text: "GitHub" },
            primary: true,
          },
          {
            href: "https://andromeda-explorer.metis.io/address/0xC09d94b59705863174A09CC38506EADcC76C086b/contracts",
            label: { action: "viewProject" },
          },
        ],
      },
      {
        id: "hashtag",
        accent: "violet",
        images: [
          { source: hashtag, alt: "HashTag - block explorer extension" },
        ],
        links: [
          {
            href: "https://social-media-block-explorer.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
          {
            href: "https://youtu.be/b9cp6FqVDuc?si=rXhOVy5ENXnVQ6sk",
            label: { action: "viewIntroVideo" },
          },
        ],
      },
      {
        id: "cryptoTrends",
        accent: "violet",
        images: [{ source: cryptoTrends, alt: "CryptoTrends Indicators" }],
        links: [
          {
            href: "https://crypto-trends-indicators.vercel.app/index.html",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
    ],
  },
];
