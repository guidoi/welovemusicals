export type InstagramPost = {
  kind: "reel" | "p";
  shortcode: string;
  url: string;
  embedUrl: string;
};

/** Accept only editorial post/reel URLs; discard all query and fragment data. */
export function parseInstagramUrl(value: string): InstagramPost | null {
  // Check the original string, not a URL-normalized path: no credentials,
  // alternate ports, encoded shortcodes, backslashes or dot-segment rewriting.
  if (typeof value !== "string" || /[\s\\\u0000-\u001f\u007f]/.test(value)) {
    return null;
  }

  const match = value.match(
    /^https:\/\/(?:www\.)?instagram\.com\/(reel|p)\/([a-zA-Z0-9_-]+)\/?(?:\?[^#]*)?(?:#.*)?$/,
  );
  if (!match) return null;

  const kind = match[1] as InstagramPost["kind"];
  const shortcode = match[2];
  const url = `https://www.instagram.com/${kind}/${shortcode}/`;

  return { kind, shortcode, url, embedUrl: `${url}embed/` };
}

/**
 * No Instagram/CDN thumbnails, remote URLs, data URLs or arbitrary endpoints.
 * Only root-relative raster assets in the site's own public image directories
 * may load before consent. Absolute URLs are deliberately not accepted, even
 * when they look first-party, so SSR and browser behavior remain identical.
 */
export function getInstagramPreviewImage(value?: string): string | null {
  if (
    typeof value !== "string" ||
    !/^\/(?:images|manus-storage\/public)\/[a-zA-Z0-9_./-]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(value) ||
    value.split("/").some((segment, index) =>
      index > 0 && (segment === "" || segment === "." || segment === ".."),
    )
  ) {
    return null;
  }

  return value;
}
