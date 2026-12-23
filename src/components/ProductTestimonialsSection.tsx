import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Columns2,
  Maximize2,
  MoveHorizontal,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ProductCategory, ViewType } from '../types/wellness';

interface ProductTestimonialsSectionProps {
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
}

interface LightboxState {
  title: string;
  caption: string;
  src?: string;
  beforeSrc?: string;
  afterSrc?: string;
}

export const ProductTestimonialsSection: React.FC<ProductTestimonialsSectionProps> = ({
  onNavigate,
}) => {
  const [skinMode, setSkinMode] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [skinSliderPos, setSkinSliderPos] = useState(50);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section
      id="product-testimonials"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
            Real Product Experiences
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
            Product Testimonials &amp; Customer Journeys
          </h2>
          <p className="text-sm sm:text-base text-[#0D4F2C]/75 mt-3 leading-relaxed">
            Real before-and-after photos shared by customers using Perfect Health Solutions natural wellness formulas alongside consistent daily habits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('products', 'All')}
          className="inline-flex items-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#E3007B] text-white px-5 py-2.5 text-xs font-bold transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          <span>Explore Product Store</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2x2 Visual Testimonials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: THEN -> NOW Body Transformation */}
        <article className="bunny-card rounded-3xl overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() =>
              setLightbox({
                title: 'Full-Body Transformation · Then & Now',
                caption:
                  'Customer-shared before and after journey combining natural metabolic support with consistent daily nutrition and lifestyle habits.',
                src: '/assets/aistudio/image_0cb6e70f.png',
              })
            }
            className="group relative aspect-[16/10] w-full bg-[#F5F4F2] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3007B]"
            aria-label="Enlarge Then and Now customer transformation photo"
          >
            <img
              src="/assets/aistudio/image_0cb6e70f.png"
              alt="Customer before and after full-body wellness transformation labeled Then and Now"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C]/88 backdrop-blur-sm text-white px-3 py-1 font-mono text-[10px] font-semibold">
              <Maximize2 className="w-3 h-3 text-[#A2D824]" />
              <span>View Full Photo</span>
            </span>
          </button>

          <div className="p-6 space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              01 · Weight &amp; Metabolism Journey
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C]">
              Renewed Confidence, Then &amp; Now
            </h3>
            <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
              Shared customer milestone highlighting steady lifestyle consistency alongside natural metabolic and wellness care.
            </p>
          </div>
        </article>

        {/* Card 2: Before & After Body Wellness */}
        <article className="bunny-card rounded-3xl overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() =>
              setLightbox({
                title: 'Customer Transformation · Before & After',
                caption:
                  'Customer-shared side-by-side wellness progression from our East African community.',
                src: '/assets/aistudio/image_bc88cfe9.png',
              })
            }
            className="group relative aspect-[16/10] w-full bg-white overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3007B]"
            aria-label="Enlarge Before and After customer transformation photo"
          >
            <img
              src="/assets/aistudio/image_bc88cfe9.png"
              alt="Customer before and after side-by-side wellness transformation photo"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C]/88 backdrop-blur-sm text-white px-3 py-1 font-mono text-[10px] font-semibold">
              <Maximize2 className="w-3 h-3 text-[#A2D824]" />
              <span>View Full Photo</span>
            </span>
          </button>

          <div className="p-6 space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              02 · Body Vitality &amp; Wellness
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C]">
              Visible Progress, Inside &amp; Out
            </h3>
            <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
              An inspiring before-and-after customer photo showing how steady natural nutrition and daily wellness routines add up.
            </p>
          </div>
        </article>

        {/* Card 3: Skin Radiance & Clarity (Paired Before + After) */}
        <article className="bunny-card rounded-3xl overflow-hidden flex flex-col">
          <div className="relative aspect-[4/3] w-full bg-[#F5F4F2] overflow-hidden border-b border-[#0D4F2C]/8">
            {/* Toggle Controls */}
            <div className="absolute top-3 right-3 z-30 inline-flex items-center rounded-full bg-white/95 backdrop-blur-sm border border-[#0D4F2C]/12 p-0.5 shadow-sm">
              <button
                type="button"
                onClick={() => setSkinMode('side-by-side')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                  skinMode === 'side-by-side'
                    ? 'bg-[#0D4F2C] text-white'
                    : 'text-[#0D4F2C]/75 hover:text-[#0D4F2C]'
                }`}
              >
                <Columns2 className="w-3 h-3" />
                <span>Side by Side</span>
              </button>
              <button
                type="button"
                onClick={() => setSkinMode('slider')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                  skinMode === 'slider'
                    ? 'bg-[#0D4F2C] text-white'
                    : 'text-[#0D4F2C]/75 hover:text-[#0D4F2C]'
                }`}
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Slider</span>
              </button>
            </div>

            {skinMode === 'side-by-side' ? (
              <div className="grid grid-cols-2 w-full h-full gap-1 bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'Skin Clarity Journey · Before & After',
                      caption:
                        'Close-up customer-shared before and after skin wellness photos.',
                      beforeSrc: '/assets/aistudio/image_09b7b135.png',
                      afterSrc: '/assets/aistudio/image_d21155b6.png',
                    })
                  }
                  className="relative w-full h-full overflow-hidden cursor-pointer"
                  aria-label="Enlarge skin clarity before photo"
                >
                  <img
                    src="/assets/aistudio/image_09b7b135.png"
                    alt="Customer skin wellness before photo"
                    className="w-full h-full object-cover object-[50%_28%]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#0D4F2C]/90 text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                    BEFORE
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'Skin Clarity Journey · Before & After',
                      caption:
                        'Close-up customer-shared before and after skin wellness photos.',
                      beforeSrc: '/assets/aistudio/image_09b7b135.png',
                      afterSrc: '/assets/aistudio/image_d21155b6.png',
                    })
                  }
                  className="relative w-full h-full overflow-hidden cursor-pointer"
                  aria-label="Enlarge skin clarity after photo"
                >
                  <img
                    src="/assets/aistudio/image_d21155b6.png"
                    alt="Customer skin wellness after photo showing clearer radiant skin"
                    className="w-full h-full object-cover object-[50%_25%]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#E3007B]/92 text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                    AFTER
                  </span>
                </button>
              </div>
            ) : (
              <div className="relative w-full h-full select-none">
                <img
                  src="/assets/aistudio/image_d21155b6.png"
                  alt="Customer skin wellness after photo showing clearer radiant skin"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - skinSliderPos}% 0 0)` }}
                >
                  <img
                    src="/assets/aistudio/image_09b7b135.png"
                    alt="Customer skin wellness before photo"
                    className="w-full h-full object-cover object-[50%_28%]"
                  />
                </div>
                <span className="absolute bottom-3 left-3 z-10 rounded-full bg-[#0D4F2C]/90 text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                  BEFORE
                </span>
                <span className="absolute bottom-3 right-3 z-10 rounded-full bg-[#E3007B]/92 text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                  AFTER
                </span>
                <div
                  className="absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] pointer-events-none"
                  style={{ left: `${skinSliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#0D4F2C] shadow-xl border-2 border-[#0D4F2C] flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={skinSliderPos}
                  onChange={(e) => setSkinSliderPos(Number(e.target.value))}
                  aria-label="Drag to compare before and after skin photos"
                  className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
            )}
          </div>

          <div className="p-6 space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              03 · Skin Clarity &amp; Beauty Support
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C]">
              From Breakouts to Sunlit Confidence
            </h3>
            <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
              Close-up before-and-after customer photos. Switch to Slider mode to compare both stages directly.
            </p>
          </div>
        </article>

        {/* Card 4: Foot & Skin Wellness Routine Progress Collage */}
        <article className="bunny-card rounded-3xl overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() =>
              setLightbox({
                title: 'Skin & Foot Wellness Progress Collage',
                caption:
                  'Customer-shared progress collage alongside Colon Detox, Muscle-Bone Care, Total Vitality Blend, and Hair, Skin + Nails. Individual results vary; consult a healthcare provider for medical skin or wound conditions.',
                src: '/assets/aistudio/image_7f03f7e1.png',
              })
            }
            className="group relative aspect-[4/3] w-full bg-[#1C231E] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3007B]"
            aria-label="Enlarge skin and foot wellness progress collage"
          >
            <img
              src="/assets/aistudio/image_7f03f7e1.png"
              alt="Customer-shared skin and foot wellness progress collage alongside OQATA supplement bottles"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C]/92 backdrop-blur-sm text-white px-3 py-1 font-mono text-[10px] font-semibold">
              <Maximize2 className="w-3 h-3 text-[#A2D824]" />
              <span>View Full Collage</span>
            </span>
          </button>

          <div className="p-6 space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              04 · Targeted Wellness Routine
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C]">
              Shared Skin &amp; Recovery Progress
            </h3>
            <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
              Community progress photos alongside Colon Detox, Muscle-Bone Care, Total Vitality Blend, and Hair, Skin + Nails.
            </p>
          </div>
        </article>
      </div>

      {/* Responsible Notice */}
      <p className="mt-5 text-[11px] sm:text-xs text-[#0D4F2C]/60 leading-relaxed max-w-4xl">
        Individual customer photos are shared for informational purposes. Results vary based on consistency, nutrition, and personal health factors. Dietary supplements support general wellness and are not intended to diagnose, treat, cure, or prevent any disease—consult a qualified healthcare provider for medical concerns.
      </p>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FCF8EE] p-4 sm:p-6 shadow-2xl border border-white/15 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C]">
                  {lightbox.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1">
                  {lightbox.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#0D4F2C]/15 text-[#0D4F2C] hover:text-[#E3007B] shrink-0 cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {lightbox.beforeSrc && lightbox.afterSrc ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative rounded-2xl overflow-hidden bg-white border border-[#0D4F2C]/10">
                  <img
                    src={lightbox.beforeSrc}
                    alt="Before skin wellness photo"
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#0D4F2C]/90 text-white px-3 py-1 font-mono text-[10px] font-bold">
                    BEFORE
                  </span>
                </div>
                <div className="relative rounded-2xl overflow-hidden bg-white border border-[#0D4F2C]/10">
                  <img
                    src={lightbox.afterSrc}
                    alt="After skin wellness photo"
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#E3007B]/92 text-white px-3 py-1 font-mono text-[10px] font-bold">
                    AFTER
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden bg-slate-900/5 border border-[#0D4F2C]/10">
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
