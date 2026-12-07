import { describe, expect, it } from "vitest";

import { formatDisplayUrl, linkInputSchema } from "./link";

describe("linkInputSchema", () => {
  it("accepts valid title and http/https URLs", () => {
    const httpsResult = linkInputSchema.safeParse({
      title: "  YouTube Channel  ",
      url: "  https://youtube.com/@linkbase  ",
    });
    expect(httpsResult.success).toBe(true);
    if (httpsResult.success) {
      expect(httpsResult.data.title).toBe("YouTube Channel");
      expect(httpsResult.data.url).toBe("https://youtube.com/@linkbase");
    }

    const httpResult = linkInputSchema.safeParse({
      title: "Docs",
      url: "http://example.com/docs",
    });
    expect(httpResult.success).toBe(true);
  });

  it("rejects empty title or title exceeding 100 characters", () => {
    expect(
      linkInputSchema.safeParse({ title: "   ", url: "https://example.com" })
        .success
    ).toBe(false);

    expect(
      linkInputSchema.safeParse({
        title: "a".repeat(101),
        url: "https://example.com",
      }).success
    ).toBe(false);
  });

  it("accepts boundary title length of 1 and 100 characters", () => {
    expect(
      linkInputSchema.safeParse({ title: "X", url: "https://example.com" })
        .success
    ).toBe(true);

    expect(
      linkInputSchema.safeParse({
        title: "a".repeat(100),
        url: "https://example.com",
      }).success
    ).toBe(true);
  });

  it("rejects non-http protocols and malformed URLs", () => {
    expect(
      linkInputSchema.safeParse({
        title: "Bad",
        url: "javascript:alert(1)",
      }).success
    ).toBe(false);

    expect(
      linkInputSchema.safeParse({
        title: "FTP",
        url: "ftp://example.com/file",
      }).success
    ).toBe(false);

    expect(
      linkInputSchema.safeParse({
        title: "Missing scheme",
        url: "youtube.com",
      }).success
    ).toBe(false);
  });
});

describe("formatDisplayUrl", () => {
  it("strips scheme, www prefix, and trailing root slash", () => {
    expect(formatDisplayUrl("https://www.youtube.com/")).toBe("youtube.com");
    expect(formatDisplayUrl("https://github.com/First2666/linkbase")).toBe(
      "github.com/First2666/linkbase"
    );
  });
});
