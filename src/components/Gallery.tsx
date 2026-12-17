import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhotoItem } from '../data/siteConfig';
import { OptimizedImage } from './OptimizedImage';
import { InstagramProfileEmbed } from './InstagramProfileEmbed';

const INSTAGRAM_EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
  }, []);

  const categories = ['ALL', ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.category)))];

  const filteredPhotos: GalleryPhotoItem[] =
    selectedCategory === 'ALL'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-shell section-bg">
      <div className="site-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="section-eyebrow">Gallery</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)]">
            Inside the Salon, Boutique, Kitchen &amp; Workshops
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Select any image to inspect full-size photography from Gangtok.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter gallery photos">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-3 rounded-[12px] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[48px] ${
                  active
                    ? 'bg-[var(--gold)] text-[var(--on-gold)] border border-transparent'
                    : 'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
              >
                {cat === 'ALL' ? 'All Photos' : cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredPhotos.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full-size image: ${item.title}`}
              className="group card-elevated text-left overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--border)]">
                <div className="absolute inset-2 flex items-center justify-center">
                  <OptimizedImage
                    webpSrc={item.webp}
                    fallbackSrc={item.fallback}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="w-full h-full flex items-center justify-center"
                    imgClassName="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackTitle={item.title}
                  />
                </div>
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs font-semibold text-[var(--gold)]">{item.category}</p>
                <h3 className="font-serif text-lg font-bold text-[var(--text)] group-hover:text-[var(--gold)] transition-colors">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Official Instagram Profiles (3-Column Desktop / Stacked Mobile) */}
        <div className="pt-12 border-t border-[var(--border)] space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <p className="section-eyebrow">Official Instagram Feeds · Namnang, Gangtok</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text)]">
              Shova Rai, Cutting Edge &amp; Blush on Instagram
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Follow updates on Zayel’s Organic Pickles, community mentorship, hair transformations, and boutique arrivals across all three official accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <InstagramProfileEmbed
              profileUrl="https://www.instagram.com/rais_hova/"
              label="Mrs. Shova Rai · Founder, Pickles & Mentorship"
              handleLabel="@rais_hova"
              accentColor="var(--gold)"
            />

            <InstagramProfileEmbed
              profileUrl="https://www.instagram.com/cuttingedge_hair_salon_gtk__/"
              label="Cutting Edge Hair & Beauty · Salon & Bridal"
              handleLabel="@cuttingedge_hair_salon_gtk__"
              accentColor="var(--salon)"
            />

            <InstagramProfileEmbed
              profileUrl="https://www.instagram.com/blush.clothingstore/"
              label="Blush Fashion Store · Boutique & Ethnic Wear"
              handleLabel="@blush.clothingstore"
              accentColor="var(--blush)"
            />
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(12, 10, 9, 0.94)' }}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="card-static relative max-w-4xl w-full max-h-[92vh] flex flex-col p-4 sm:p-6 gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 shrink-0">
              <div>
                <p className="text-xs font-semibold text-[var(--gold)]">{activePhoto.category}</p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text)]">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="w-12 h-12 rounded-[12px] bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text)] hover:text-[var(--gold)] hover:border-[var(--gold)] flex items-center justify-center cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[var(--bg)] border border-[var(--border)] rounded-[12px] overflow-hidden p-2">
              <OptimizedImage
                webpSrc={activePhoto.webp}
                fallbackSrc={activePhoto.fallback}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                priority={true}
                className="w-full h-full flex items-center justify-center"
                imgClassName="max-h-[64vh] max-w-full w-auto h-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                  )
                }
                aria-label="Previous image"
                className="btn-secondary !px-4 !text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-sm text-[var(--text-muted)] tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {filteredPhotos.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredPhotos.length
                  )
                }
                aria-label="Next image"
                className="btn-secondary !px-4 !text-sm"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
