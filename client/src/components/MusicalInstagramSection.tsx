import InstagramEmbed from "./InstagramEmbed";
import { getMusicalInstagramPosts } from "@/lib/musical-instagram";

export default function MusicalInstagramSection({ musicalId }: { musicalId: string }) {
  const posts = getMusicalInstagramPosts(musicalId);
  if (posts.length === 0) return null;

  return (
    <section className="py-10 md:py-14" data-testid="musical-instagram-section" aria-labelledby="musical-instagram-heading">
      <div className="container max-w-4xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">Aus der Musicalwelt</p>
        <h2 id="musical-instagram-heading" className="mb-3 font-display text-2xl font-bold text-white md:text-3xl">Backstage auf Instagram</h2>
        <p className="mb-8 max-w-2xl leading-relaxed text-cream/80">Entdecke ausgewählte Beiträge zur Show. Du entscheidest, ob und wann Instagram geladen wird.</p>
        <div className="space-y-8">
          {posts.map((post) => <InstagramEmbed key={post.url} {...post} />)}
        </div>
      </div>
    </section>
  );
}
