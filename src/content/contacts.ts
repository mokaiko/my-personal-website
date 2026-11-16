import type { Contact } from "./types";

export const contacts: readonly Contact[] = [
  // Stored in two parts so the full address never appears in the built HTML.
  { id: "email", email: { user: "vipmenghaigang", domain: "gmail.com" } },
  { id: "linkedin", href: "https://www.linkedin.com/in/mokaiko/" },
  { id: "github", href: "https://github.com/mokaiko/" },
  { id: "discord", href: "https://discord.com/users/782056032867188736" },
];
