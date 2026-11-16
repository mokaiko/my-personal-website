import type { StaticImageData } from "next/image";

export type SkillGroupId = "llm" | "tools" | "ml";
export type CertificateGroupId = "ai" | "nft";
export type CertificateId =
  | "claudeCode101"
  | "aiCapabilities"
  | "alchemyU"
  | "encode"
  | "ethereum10Years";
export type ProjectGroupId = "edu" | "life" | "web3";
export type ProjectId =
  | "nyushi"
  | "firstra"
  | "integralPractice"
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

/** Card color scheme; the class names live in components/showcase-card.tsx. */
export type Accent = "orange" | "blue" | "rose" | "emerald" | "violet";

/** A static import, or a remote URL with its intrinsic size. */
export type ImageSource = Pick<StaticImageData, "src" | "width" | "height">;

export interface ShowcaseImage {
  readonly source: ImageSource;
  readonly alt: string;
}

/** Either a translated action label or fixed text such as "GitHub". */
export type LinkLabel =
  { readonly action: ActionId } | { readonly text: string };

export interface ShowcaseLink {
  readonly href: string;
  readonly label: LinkLabel;
  readonly primary?: boolean;
}

export interface MetaEntry {
  readonly label: MetaLabel;
  readonly value: string;
}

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
  | {
      readonly kind: "image";
      readonly source: ImageSource;
      readonly unoptimized?: boolean;
    };

export interface SkillTag {
  readonly name: string;
  readonly icon: SkillIcon;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly tags: readonly SkillTag[];
}

export interface Contact {
  readonly id: ContactId;
  readonly label: string;
  readonly href: string;
}
