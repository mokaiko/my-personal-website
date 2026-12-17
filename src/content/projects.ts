import type { StaticImageData } from "next/image";

import apollo from "@/assets/project-apollo.webp";
import cryptoTrends from "@/assets/project-cryptotrends.webp";
import firstra from "@/assets/project-firstra.webp";
import gaimenKirikae from "@/assets/project-gaimen-kirikae.webp";
import hashtag from "@/assets/project-hashtag.webp";
import integralPractice from "@/assets/project-integral-practice.webp";
import nitchuGakuin from "@/assets/project-nitchu-gakuin.webp";
import nyushi from "@/assets/project-nyushi.webp";
import tokyoChinese from "@/assets/project-tokyo-chinese.webp";
import uecAiTutor from "@/assets/project-uec-ai-tutor.webp";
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
        id: "uecAiTutor",
        accent: "rose",
        images: [
          {
            source: uecAiTutor,
            id: "uecAiTutor",
          },
        ],
        links: [
          {
            href: "https://uec-ai-tutor.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
      {
        id: "nyushi",
        accent: "rose",
        images: [
          {
            source: nyushi,
            id: "nyushi",
          },
        ],
        links: [
          {
            href: "https://nyushi.mokaiko.com/",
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
            id: "firstra",
          },
        ],
        links: [
          {
            href: "https://apps.apple.com/jp/app/firstra/id6773582786",
            label: { text: "App Store" },
            primary: true,
          },
          {
            href: "https://firstra.mokaiko.com/",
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
            id: "integralPractice",
          },
        ],
        links: [
          {
            href: "https://apps.apple.com/jp/app/%E7%A9%8D%E5%88%86%E5%AE%9F%E8%B7%B5%E6%BC%94%E7%BF%92/id6818971016",
            label: { text: "App Store" },
            primary: true,
          },
          {
            href: "https://integral.mokaiko.com/",
            label: { action: "viewWebsite" },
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
        id: "gaimenKirikae",
        accent: "emerald",
        images: [
          {
            source: gaimenKirikae,
            id: "gaimenKirikae",
          },
        ],
        links: [
          {
            href: "https://apps.apple.com/jp/app/%E5%A4%96%E5%85%8D%E5%88%87%E6%9B%BF/id6844368329",
            label: { text: "App Store" },
            primary: true,
          },
          {
            href: "https://gaimen.mokaiko.com/",
            label: { action: "viewWebsite" },
          },
        ],
      },
      {
        id: "tokyoChinese",
        accent: "emerald",
        images: [
          {
            source: tokyoChinese,
            id: "tokyoChinese",
          },
        ],
        links: [
          {
            href: "https://chuka.mokaiko.com/",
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
        images: [{ source: nitchuGakuin, id: "nitchuGakuin" }],
        links: [
          {
            href: "https://nitchu.mokaiko.com/",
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
        images: [{ source: volcano, id: "volcano" }],
        links: [
          {
            href: "https://github.com/mokaiko/volcano-nft",
            label: { text: "GitHub" },
            primary: true,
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
        images: [{ source: apollo, id: "apollo" }],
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
        images: [{ source: hashtag, id: "hashtag" }],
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
        images: [{ source: cryptoTrends, id: "cryptoTrends" }],
        links: [
          {
            href: "https://crypto-trends.mokaiko.com/index.html",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
    ],
  },
];
