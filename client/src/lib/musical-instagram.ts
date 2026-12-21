export interface MusicalInstagramPost {
  url: string;
  title: string;
  account: string;
  /** Own editorial copy, not a remotely loaded Instagram thumbnail. */
  previewImage?: string;
  previewAlt?: string;
  /** Short, silent editorial excerpt; the optional Meta embed stays separate. */
  previewVideo?: string;
}

/** Nur verifizierte, redaktionell zugeordnete Beiträge; kein automatischer Profilfeed. */
export const DRACULA_CAST_INSTAGRAM: MusicalInstagramPost = {
  url: "https://www.instagram.com/reel/DhN9zThBxl6/",
  title: "Drei Stars, ein Graf: das Cast-Announcement",
  account: "@draculamusical.de",
  previewImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/dracula-DhN9zThBxl6-poster.webp",
  previewAlt: "Ein Darsteller spricht im verifizierten Dracula-Cast-Announcement",
  previewVideo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/dracula-DhN9zThBxl6-preview.mp4",
};

/** Vom Projektinhaber am 22.12.2026 ausdrücklich als Burlesque-Reel geliefert. */
export const BURLESQUE_INSTAGRAM: MusicalInstagramPost = {
  url: "https://www.instagram.com/reel/Dgu3OxZxm0u/",
  title: "Burlesque – das Musical kommt nach Deutschland und Österreich",
  account: "@burlesque_musical.de",
  previewImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/burlesque-Dgu3OxZxm0u-poster.webp",
  previewAlt: "Burlesque-Bühnenszene aus dem verifizierten offiziellen Reel",
  previewVideo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510091225/JeioEZoPZ6g8uvSM7g4a8t/public/reel-hover-2026-12-21/burlesque-Dgu3OxZxm0u-preview.mp4",
};

const postsByMusical: Readonly<Record<string, readonly MusicalInstagramPost[]>> = {
  dracula: [DRACULA_CAST_INSTAGRAM],
  burlesque: [BURLESQUE_INSTAGRAM],
};

/** Ohne bestätigte Beiträge bleibt die Landingpage frei von leeren Social-Bereichen. */
export function getMusicalInstagramPosts(musicalId: string): readonly MusicalInstagramPost[] {
  return postsByMusical[musicalId] ?? [];
}
