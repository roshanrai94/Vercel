import React, { useEffect } from 'react';
import { Instagram, ExternalLink } from 'lucide-react';

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const INSTAGRAM_EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js';
const DEFAULT_PROFILE_URL = 'https://www.instagram.com/blush.clothingstore/';

interface InstagramProfileEmbedProps {
  profileUrl?: string;
  handleLabel?: string;
}

export const InstagramProfileEmbed: React.FC<InstagramProfileEmbedProps> = ({
  profileUrl = DEFAULT_PROFILE_URL,
  handleLabel = '@blush.clothingstore',
}) => {
  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds.process();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${INSTAGRAM_EMBED_SCRIPT_SRC}"]`
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = INSTAGRAM_EMBED_SCRIPT_SRC;
      script.async = true;
      script.onload = processEmbeds;
      document.body.appendChild(script);
    } else {
      processEmbeds();
    }
  }, [profileUrl]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div
        className="card-static w-full max-w-[600px] mx-auto p-4 sm:p-6 flex flex-col items-center overflow-hidden"
        style={{ borderTop: '3px solid var(--blush)' }}
      >
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={profileUrl}
          data-instgrm-version="14"
          style={{ maxWidth: '540px', width: '100%', margin: '0 auto' }}
        >
          <div className="rounded-[12px] bg-[var(--surface-2)] border border-[var(--border)] p-6 text-center space-y-3">
            <div className="w-11 h-11 mx-auto rounded-full bg-[var(--blush-soft)] border border-[var(--border)] flex items-center justify-center text-[var(--blush)]">
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-serif text-xl font-bold text-[var(--text)]">
              Blush Fashion Store
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Loading official Instagram profile ({handleLabel})…
            </p>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold)] hover:text-[var(--gold-hover)] underline underline-offset-4"
            >
              <span>Open {handleLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </blockquote>
      </div>

      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
      >
        <Instagram className="w-4 h-4" aria-hidden="true" />
        <span>Visit {handleLabel} on Instagram</span>
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
};
