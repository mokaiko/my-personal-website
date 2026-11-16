import type {
  ActionId,
  CertificateGroupId,
  CertificateId,
  MetaLabel,
  ProjectGroupId,
  ProjectId,
  SkillGroupId,
} from "@/content/types";

export interface ShowcaseText {
  readonly title: string;
  /** One entry per rendered line; lines starting with ✓ or ・ get a hanging indent. */
  readonly description: readonly string[];
}

export interface Dictionary {
  readonly meta: { readonly title: string };
  readonly profile: {
    readonly name: string;
    readonly location: string;
    readonly position: string;
    readonly positionSub: string;
    readonly bio: string;
  };
  readonly skills: {
    readonly heading: string;
    readonly groups: Readonly<Record<SkillGroupId, string>>;
  };
  readonly certificates: {
    readonly heading: string;
    readonly groups: Readonly<Record<CertificateGroupId, string>>;
    readonly items: Readonly<Record<CertificateId, ShowcaseText>>;
  };
  readonly projects: {
    readonly heading: string;
    readonly groups: Readonly<Record<ProjectGroupId, string>>;
    readonly items: Readonly<Record<ProjectId, ShowcaseText>>;
  };
  readonly metaLabels: Readonly<Record<MetaLabel, string>>;
  readonly actions: Readonly<Record<ActionId, string>>;
  readonly contact: { readonly heading: string };
  /** Accessible labels that are not visible text. */
  readonly ui: { readonly languageSwitcher: string; readonly close: string };
}
