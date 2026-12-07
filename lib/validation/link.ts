import { z } from "zod";

export const linkTitleSchema = z
  .string()
  .trim()
  .min(1, "Title is required.")
  .max(100, "Title must be 100 characters or fewer.");

export const linkUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required.")
  .max(2048, "URL is too long.")
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid http:// or https:// URL." }
  );

export const linkInputSchema = z.object({
  title: linkTitleSchema,
  url: linkUrlSchema,
});

export type LinkInput = z.infer<typeof linkInputSchema>;

export function formatDisplayUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "");
    const path = parsed.pathname === "/" ? "" : parsed.pathname;
    return `${host}${path}`;
  } catch {
    return rawUrl;
  }
}
