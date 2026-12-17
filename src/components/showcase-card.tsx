import type {
  Accent,
  LinkLabel,
  MetaEntry,
  ShowcaseItem,
} from "@/content/types";
import type { Dictionary, ShowcaseText } from "@/i18n/types";
import { externalLinkProps } from "@/lib/external-link";
import { formatDate } from "@/lib/format";
import { fillTemplate } from "@/lib/template";

import { CardDescription } from "./card-description";
import { ImagePlaceholderIcon } from "./icons";
import { ZoomableImage } from "./zoomable-image";

// Tailwind needs complete class names in source, so every accent is spelled out.
const accentStyles: Record<
  Accent,
  { card: string; media: string; image: string }
> = {
  orange: {
    card: "border-orange-100",
    media: "border-orange-100 bg-orange-50/70",
    image: "border-orange-200",
  },
  blue: {
    card: "border-blue-100",
    media: "border-blue-100 bg-blue-50/70",
    image: "border-amber-300",
  },
  rose: {
    card: "border-rose-100",
    media: "border-rose-100 bg-rose-50/70",
    image: "border-rose-200",
  },
  emerald: {
    card: "border-emerald-100",
    media: "border-emerald-100 bg-emerald-50/70",
    image: "border-emerald-200",
  },
  violet: {
    card: "border-violet-100",
    media: "border-violet-100 bg-violet-50/70",
    image: "border-violet-200",
  },
};

const PRIMARY_LINK =
  "rounded-md bg-blue-500 px-2.5 py-1 text-sm text-white transition-colors hover:bg-blue-600";
const SECONDARY_LINK =
  "rounded-md border border-gray-300 px-2.5 py-1 text-sm text-gray-600 transition-colors hover:bg-gray-50";

export type ShowcaseLabels = Pick<
  Dictionary,
  "actions" | "metaLabels" | "imageAlts" | "formats" | "ui"
>;

function linkText(label: LinkLabel, actions: Dictionary["actions"]) {
  return "action" in label ? actions[label.action] : label.text;
}

function metaLine(entry: MetaEntry, labels: ShowcaseLabels, lang: string) {
  const value = "date" in entry ? formatDate(entry.date, lang) : entry.value;
  return fillTemplate(labels.formats.metaEntry, {
    label: labels.metaLabels[entry.label],
    value,
  }).join("");
}

interface ShowcaseCardProps<Id extends string> {
  item: ShowcaseItem<Id>;
  text: ShowcaseText;
  labels: ShowcaseLabels;
  /** BCP 47 tag used to format dates. */
  lang: string;
}

/** Image column on the left, text on the right. Shared by certificates and projects. */
export function ShowcaseCard<Id extends string>({
  item,
  text,
  labels,
  lang,
}: ShowcaseCardProps<Id>) {
  const accent = accentStyles[item.accent];
  const links = item.links ?? [];
  const meta = item.meta ?? [];

  return (
    <div
      data-card=""
      className={`flex overflow-hidden rounded-xl border bg-white shadow-xs transition-shadow hover:shadow-lg ${accent.card}`}
    >
      <div
        className={`flex w-28 shrink-0 flex-col items-center justify-center gap-3 border-r p-3 sm:w-32 ${accent.media}`}
      >
        {item.images.length === 0 ? (
          <div
            className="flex aspect-4/3 w-full items-center justify-center rounded-sm border border-dashed border-slate-300"
            aria-hidden="true"
          >
            <ImagePlaceholderIcon className="h-6 w-6 text-slate-300" />
          </div>
        ) : (
          item.images.map((image) => (
            <ZoomableImage
              key={image.id}
              source={image.source}
              alt={labels.imageAlts[image.id]}
              borderClassName={accent.image}
              closeLabel={labels.ui.close}
            />
          ))
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <h4 className="mb-1.5 text-base leading-snug font-semibold text-balance [word-break:auto-phrase] text-gray-800">
          {text.title}
        </h4>
        <CardDescription
          lines={text.description}
          showMoreLabel={labels.ui.showMore}
          showLessLabel={labels.ui.showLess}
        />

        {links.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...externalLinkProps(link.href)}
                className={link.primary ? PRIMARY_LINK : SECONDARY_LINK}
              >
                {linkText(link.label, labels.actions)}
              </a>
            ))}
          </div>
        )}

        {meta.length > 0 && (
          <div className="mt-3 space-y-0.5 border-t border-gray-100 pt-2.5 text-xs text-gray-400">
            {meta.map((entry) => (
              <p key={entry.label}>{metaLine(entry, labels, lang)}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
