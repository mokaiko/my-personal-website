import { CopyrightYear } from "./copyright-year";

const BUILD_YEAR = new Date().getFullYear();

export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
      <p>
        © <CopyrightYear buildYear={BUILD_YEAR} /> {name}. All rights reserved.
      </p>
    </footer>
  );
}
