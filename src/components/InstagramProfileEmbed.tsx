import React from 'react';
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

export interface InstagramProfileEmbedProps {
  profileUrl: string;
  label: string;
  handleLabel?: string;
  accentColor?: string;
}

export const InstagramProfileEmbed: React.FC<InstagramProfileEmbedProps> = ({
  profileUrl,
  label,
  handleLabel,
  accentColor = 'var(--gold)',
}) => {
  const [titlePart, subtitlePart] = label.split(' · ');

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div
        className="card-static w-full p-5 sm:p-6 flex flex-col gap-5 overflow-hidden"
        style={{ borderTop: `3px solid ${accentColor}` }}
      >
        {/* Himalayan Editorial Luxury Card Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border)]">
          <div className="space-y-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              {subtitlePart || 'Official Instagram'}
            </p>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text)]">
              {titlePart || label}
            </h4>
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[var(--surface-2)] border border-[var(--border)] flex items-center justify-center shrink-0"
            style={{ color: accentColor }}
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Official Instagram Native Embed Blockquote */}
        <div className="w-full overflow-x-auto flex justify-center">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={profileUrl}
            data-instgrm-version="14"
            style={{ minWidth: '326px', maxWidth: '540px', width: '100%', margin: '0 auto' }}
          >
            <div className="rounded-[12px] bg-[var(--surface-2)] border border-[var(--border)] p-6 text-center space-y-2.5">
              <p className="font-serif text-lg font-semibold text-[var(--text)]">{label}</p>
              <p className="text-sm text-[var(--text-muted)]">
                Loading official Instagram profile{handleLabel ? ` (${handleLabel})` : ''}…
              </p>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold)] hover:text-[var(--gold-hover)] underline underline-offset-4"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </blockquote>
        </div>
      </div>

      {/* Fallback Button Underneath Each Embed */}
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
      >
        <Instagram className="w-4 h-4" aria-hidden="true" />
        <span>Visit on Instagram</span>
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
};
