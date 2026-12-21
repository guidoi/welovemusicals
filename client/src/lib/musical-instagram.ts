export interface MusicalInstagramPost {
  url: string;
  title: string;
  account: string;
}

/** Nur verifizierte, redaktionell zugeordnete Beiträge; kein automatischer Profilfeed. */
export const DRACULA_CAST_INSTAGRAM: MusicalInstagramPost = {
  url: "https://www.instagram.com/reel/DhN9zThBxl6/",
  title: "Drei Stars, ein Graf: das Cast-Announcement",
  account: "@draculamusical.de",
};

const postsByMusical: Readonly<Record<string, readonly MusicalInstagramPost[]>> = {
  dracula: [DRACULA_CAST_INSTAGRAM],
};

/** Ohne bestätigte Beiträge bleibt die Landingpage frei von leeren Social-Bereichen. */
export function getMusicalInstagramPosts(musicalId: string): readonly MusicalInstagramPost[] {
  return postsByMusical[musicalId] ?? [];
}
