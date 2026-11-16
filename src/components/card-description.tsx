import { isBulletLine } from "@/lib/description";

/** Renders one <p> per line; bullet lines get a hanging indent so wrapped text aligns. */
export function CardDescription({ lines }: { lines: readonly string[] }) {
  return (
    <div className="flex-1 text-sm leading-relaxed text-gray-600">
      {lines.map((line, index) => (
        <p
          key={index}
          className={isBulletLine(line) ? "pl-4 -indent-4" : undefined}
        >
          {line}
        </p>
      ))}
    </div>
  );
}
