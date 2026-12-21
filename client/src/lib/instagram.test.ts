import { describe, expect, it } from "vitest";
import { getInstagramPreviewImage, parseInstagramUrl } from "./instagram";

describe("parseInstagramUrl", () => {
  it.each([
    ["https://www.instagram.com/reel/DhN9zThBxl6/", "reel", "DhN9zThBxl6"],
    ["https://instagram.com/p/Ab_09-z", "p", "Ab_09-z"],
    ["https://www.instagram.com/p/a/?igsh=tracking&utm_source=share#caption", "p", "a"],
    ["https://instagram.com/reel/Z_9-?utm_medium=copy_link", "reel", "Z_9-"],
  ])("canonicalizes %s without tracking data", (input, kind, shortcode) => {
    expect(parseInstagramUrl(input)).toEqual({
      kind,
      shortcode,
      url: `https://www.instagram.com/${kind}/${shortcode}/`,
      embedUrl: `https://www.instagram.com/${kind}/${shortcode}/embed/`,
    });
  });

  it.each([
    "",
    "/reel/DhN9zThBxl6/",
    "//www.instagram.com/reel/DhN9zThBxl6/",
    "http://www.instagram.com/reel/DhN9zThBxl6/",
    "javascript:alert(1)",
    "https://instagram.com.evil.test/reel/abc/",
    "https://evil.test/instagram.com/reel/abc/",
    "https://m.instagram.com/reel/abc/",
    "https://instagram.com./reel/abc/",
    "https://www.instagram.com:443/reel/abc/",
    "https://www.instagram.com:8443/reel/abc/",
    "https://evil@www.instagram.com/reel/abc/",
    "https://www.instagram.com@evil.test/reel/abc/",
    "https://www.instagram.com/reels/abc/",
    "https://www.instagram.com/stories/abc/",
    "https://www.instagram.com/draculamusical.de/",
    "https://www.instagram.com/reel/",
    "https://www.instagram.com/reel/a.b/",
    "https://www.instagram.com/reel/%61bc/",
    "https://www.instagram.com/reel/äbc/",
    "https://www.instagram.com/reel/abc/embed/",
    "https://www.instagram.com/reel/abc/extra/",
    "https://www.instagram.com/other/../reel/abc/",
    "https://www.instagram.com/reel/../p/abc/",
    "https://www.instagram.com//reel/abc/",
    "https://www.instagram.com\\reel\\abc\\",
    " https://www.instagram.com/reel/abc/",
    "https://www.instagram.com/reel/abc/\n",
    "https://www.instagram.com/reel/ab\tc/",
    "https://www.instagram.com/reel/abc/?x=\u0000",
  ])("rejects unsafe or unsupported URL %j", (input) => {
    expect(parseInstagramUrl(input)).toBeNull();
  });
});

describe("getInstagramPreviewImage", () => {
  it.each([
    "/images/dracula/instagram-preview.webp",
    "/images/dracula/standbild.jpg",
    "/manus-storage/public/dracula-preview_01.avif",
  ])("allows an explicitly local raster asset %s", (input) => {
    expect(getInstagramPreviewImage(input)).toBe(input);
  });

  it.each([
    undefined,
    "",
    "https://www.instagram.com/preview.jpg",
    "https://scontent.cdninstagram.com/preview.jpg",
    "https://welovemusicals.com/images/dracula/preview.webp",
    "//www.instagram.com/preview.jpg",
    "images/dracula/preview.jpg",
    "data:image/png;base64,abc",
    "blob:https://welovemusicals.com/id",
    "/api/redirect/preview.jpg",
    "/images/../redirect.jpg",
    "/images/./preview.jpg",
    "/images//preview.jpg",
    "/images/%2e%2e/preview.jpg",
    "/images/preview.svg",
    "/images/preview.jpg?url=https://instagram.com",
    "/images/preview.jpg#fragment",
    "/images\\preview.jpg",
    "/images/preview.jpg\n",
  ])("rejects a remote, ambiguous or unsafe image %j", (input) => {
    expect(getInstagramPreviewImage(input)).toBeNull();
  });
});
