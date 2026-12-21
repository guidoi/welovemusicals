import React, { useEffect, useId, useState } from "react";
import { ExternalLink, Instagram, Play, ShieldCheck } from "lucide-react";
import { useConsent } from "@/contexts/ConsentContext";
import { parseInstagramUrl } from "@/lib/instagram";
import HoverVideoPreview from "./HoverVideoPreview";
import { getInstagramPreviewImage } from "./hover-video-preview";
import "./InstagramEmbed.css";

export interface InstagramEmbedProps {
  url: string;
  title: string;
  account: string;
  previewImage?: string;
  previewAlt?: string;
  previewVideo?: string;
}

/** One editorially selected post, never an automatic feed or Instagram script. */
export default function InstagramEmbed(props: InstagramEmbedProps) {
  // Remount on every URL change, including a return to a previously loaded post.
  // A previous click must never authorize a newly selected editorial item.
  return <InstagramPostEmbed key={props.url} {...props} />;
}

function InstagramPostEmbed({
  url,
  title,
  account,
  previewImage,
  previewAlt = "",
  previewVideo,
}: InstagramEmbedProps) {
  const { consent, openSettings } = useConsent();
  const [activated, setActivated] = useState(false);
  const descriptionId = useId();
  const titleId = useId();
  const post = parseInstagramUrl(url);
  const preview = getInstagramPreviewImage(previewImage);
  const hasExternalMediaConsent = consent?.externalMedia === true;
  const isLoaded = Boolean(post && hasExternalMediaConsent && activated);

  // The render gate removes the iframe immediately on revocation; the existing
  // provider also reloads the document. Reset even if no reload takes place.
  useEffect(() => {
    if (!hasExternalMediaConsent) setActivated(false);
  }, [hasExternalMediaConsent]);

  const loadPost = () => {
    if (!hasExternalMediaConsent) {
      openSettings();
      return;
    }
    if (post) setActivated(true);
  };

  return (
    <figure className="instagram-embed" aria-labelledby={titleId}>
      <figcaption className="instagram-embed__caption">
        <span className="instagram-embed__eyebrow">
          <Instagram size={16} aria-hidden="true" /> Redaktioneller Einblick
        </span>
        <p className="instagram-embed__title" id={titleId}>{title}</p>
        <p className="instagram-embed__account">{account}</p>
      </figcaption>

      {isLoaded && post ? (
        <div className="instagram-embed__frame-wrap">
          <iframe
            className="instagram-embed__frame"
            src={post.embedUrl}
            title={`${title} – Instagram-Beitrag von ${account}`}
            width="540"
            height="720"
            loading="lazy"
            referrerPolicy="no-referrer"
            allow="encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className={`instagram-embed__preview${preview ? " instagram-embed__preview--image" : ""}`}>
          {preview && <HoverVideoPreview previewImage={preview} previewAlt={previewAlt} previewVideo={previewVideo} />}
          <div className="instagram-embed__prompt">
            <span className="instagram-embed__symbol" aria-hidden="true">
              <Instagram size={30} />
            </span>
            <p className="instagram-embed__prompt-title">Ein Moment hinter den Kulissen</p>
            {post ? (
              <>
                <p className="instagram-embed__hint">
                  {hasExternalMediaConsent
                    ? "Du entscheidest, wann dieser Beitrag geladen wird."
                    : "Erst externe Medien erlauben, dann den Beitrag bewusst laden."}
                </p>
                <button
                  className="instagram-embed__button"
                  type="button"
                  onClick={loadPost}
                  aria-describedby={descriptionId}
                >
                  {hasExternalMediaConsent
                    ? <Play size={17} aria-hidden="true" />
                    : <ShieldCheck size={17} aria-hidden="true" />}
                  {hasExternalMediaConsent
                    ? "Instagram-Beitrag laden"
                    : "Datenschutz-Einstellungen öffnen"}
                </button>
              </>
            ) : (
              <p className="instagram-embed__hint" role="status">
                Dieser Instagram-Beitrag ist nicht verfügbar.
              </p>
            )}
          </div>
        </div>
      )}

      <div className="instagram-embed__details">
        <p className="instagram-embed__privacy" id={descriptionId}>
          {preview && <>Das eigene Standbild{previewVideo ? " und die kurze stumme redaktionelle Vorschau werden" : " wird"} von unserem CDN geladen, ohne Verbindung zu Instagram/Meta. Der vollständige Beitrag ist optional. </>}
          Erst beim Laden des Instagram-Beitrags entsteht eine Verbindung zu Instagram/Meta. Dabei können
          deine IP-Adresse und Geräteinformationen übermittelt werden, auch in
          Drittländer. Mehr dazu im <a href="/datenschutz">Datenschutz</a>.
        </p>
        {post && (
          <a
            className="instagram-embed__external"
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
          >
            Direkt auf Instagram ansehen (neuer Tab)
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </figure>
  );
}
