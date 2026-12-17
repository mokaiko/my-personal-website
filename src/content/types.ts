import type { StaticImageData } from "next/image";

export type SkillGroupId = "llm" | "tools" | "ml" | "web3";
export type CertificateGroupId = "ai" | "nft";
export type CertificateId =
  | "claudeCode101"
  | "aiCapabilities"
  | "alchemyU"
  | "encode"
  | "ethereum10Years";
export type ProjectGroupId = "edu" | "life" | "web3";
export type ProjectId =
  | "uecAiTutor"
  | "nyushi"
  | "firstra"
  | "integralPractice"
  | "gaimenKirikae"
  | "tokyoChinese"
  | "nitchuGakuin"
  | "volcano"
  | "apollo"
  | "hashtag"
  | "cryptoTrends";
export type ActionId =
  | "viewNft"
  | "verifyTransaction"
  | "viewProject"
  | "viewWebsite"
  | "viewIntroVideo";
export type MetaLabel =
  "issuer" | "issuedAt" | "owner" | "contract" | "network";
export type ContactId = "email" | "linkedin" | "github" | "discord";
/** One per showcase image; the translated alt text lives in the dictionary under `imageAlts`. */
export type ImageId =
  | "claudeCode101"
  | "aiCapabilities"
  | "alchemyUCertificate"
  | "alchemyUNft"
  | "encode"
  | "ethereum10Years"
  | "uecAiTutor"
  | "nyushi"
  | "firstra"
  | "integralPractice"
  | "gaimenKirikae"
  | "tokyoChinese"
  | "nitchuGakuin"
  | "volcano"
  | "apollo"
  | "hashtag"
  | "cryptoTrends";

/** Card color scheme; the class names live in components/showcase-card.tsx. */
export type Accent = "orange" | "blue" | "rose" | "emerald" | "violet";

/** A static import, or a remote URL with its intrinsic size. */
export type ImageSource = Pick<StaticImageData, "src" | "width" | "height">;

export interface ShowcaseImage {
  readonly id: ImageId;
  readonly source: ImageSource;
}

/** Either a translated action label or fixed text such as "GitHub". */
export type LinkLabel =
  { readonly action: ActionId } | { readonly text: string };

export interface ShowcaseLink {
  readonly href: string;
  readonly label: LinkLabel;
  readonly primary?: boolean;
}

/** A fixed value (addresses, names) or a calendar date formatted per locale. */
export type MetaEntry =
  | { readonly label: MetaLabel; readonly value: string }
  | { readonly label: MetaLabel; /** YYYY-MM-DD */ readonly date: string };

export interface ShowcaseItem<Id extends string> {
  readonly id: Id;
  readonly accent: Accent;
  /** An empty array renders a dashed placeholder. */
  readonly images: readonly ShowcaseImage[];
  readonly links?: readonly ShowcaseLink[];
  readonly meta?: readonly MetaEntry[];
}

export interface ShowcaseGroup<GroupId extends string, Id extends string> {
  readonly id: GroupId;
  /** Tailwind background class for the bar next to the group title. */
  readonly barClassName: string;
  readonly items: readonly ShowcaseItem<Id>[];
}

export type SkillIcon =
  | { readonly kind: "emoji"; readonly value: string }
  | { readonly kind: "image"; readonly source: ImageSource };

export interface SkillTag {
  readonly name: string;
  readonly icon: SkillIcon;
}

/** Skill card color scheme; the class names live in components/skills-section.tsx. */
export type SkillAccent = "indigo" | "violet";

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly accent: SkillAccent;
  readonly tags: readonly SkillTag[];
}

/**
 * The visible label comes from the dictionary (`contact.labels`). The email address is
 * kept in parts and only joined in the browser (see components/email-link.tsx).
 */
export type Contact =
  | { readonly id: Exclude<ContactId, "email">; readonly href: string }
  | {
      readonly id: "email";
      readonly email: { readonly user: string; readonly domain: string };
    };
