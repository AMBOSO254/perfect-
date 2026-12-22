import React, { useState } from 'react';
import { CheckCircle2, Columns2, MoveHorizontal, SlidersHorizontal } from 'lucide-react';
import { BeforeAfterComparison } from '../types/wellness';
import { ResolvedImage } from './ResolvedMedia';

interface BeforeAfterSliderProps {
  comparison: BeforeAfterComparison;
  personName: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  comparison,
  personName,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [layoutMode, setLayoutMode] = useState<'slider' | 'side-by-side'>('slider');

  if (!comparison.enabled || (!comparison.beforeImage && !comparison.afterImage)) {
    return null;
  }

  return (
    <div className="rounded-3xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
            Before &amp; After Journey Comparison
          </p>
          <h4 className="text-lg sm:text-xl font-extrabold text-[#0D4F2C] mt-0.5">
            {personName}&rsquo;s Personal Progression
          </h4>
        </div>

        <div className="inline-flex items-center rounded-full bg-white border border-[#0D4F2C]/12 p-1 self-start">
          <button
            type="button"
            onClick={() => setLayoutMode('slider')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              layoutMode === 'slider'
                ? 'bg-[#0D4F2C] text-white'
                : 'text-[#0D4F2C]/75 hover:text-[#0D4F2C]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('side-by-side')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              layoutMode === 'side-by-side'
                ? 'bg-[#0D4F2C] text-white'
                : 'text-[#0D4F2C]/75 hover:text-[#0D4F2C]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Side by Side</span>
          </button>
        </div>
      </div>

      {layoutMode === 'slider' ? (
        <div className="space-y-3">
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 select-none border border-[#0D4F2C]/15 shadow-lg">
            {/* After Image (Full background) */}
            <div className="absolute inset-0">
              <ResolvedImage
                src={comparison.afterImage}
                alt={comparison.afterLabel}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <ResolvedImage
                src={comparison.beforeImage}
                alt={comparison.beforeLabel}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Labels */}
            <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0D4F2C]/88 backdrop-blur-sm text-white px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold">
              {comparison.beforeLabel}
            </span>
            <span className="absolute top-3 right-3 z-10 rounded-full bg-[#E3007B]/90 backdrop-blur-sm text-white px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold">
              {comparison.afterLabel}
            </span>

            {/* Vertical Divider Handle */}
            <div
              className="absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.55)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#0D4F2C] shadow-xl border-2 border-[#0D4F2C] flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Accessible Range Input covering frame */}
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Drag to compare before and after photos"
              className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
          <p className="text-center font-mono text-[11px] text-[#0D4F2C]/60">
            Drag left or right across the photo to compare stages
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-[#0D4F2C]/12">
              <ResolvedImage
                src={comparison.beforeImage}
                alt={comparison.beforeLabel}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-[#0D4F2C]/90 text-white px-3 py-1 font-mono text-[10px] font-bold">
                {comparison.beforeLabel}
              </span>
            </div>
            {comparison.beforeDescription && (
              <p className="text-xs text-[#0D4F2C]/80 leading-relaxed">
                {comparison.beforeDescription}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-[#0D4F2C]/12">
              <ResolvedImage
                src={comparison.afterImage}
                alt={comparison.afterLabel}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-[#E3007B]/90 text-white px-3 py-1 font-mono text-[10px] font-bold">
                {comparison.afterLabel}
              </span>
            </div>
            {comparison.afterDescription && (
              <p className="text-xs text-[#0D4F2C]/80 leading-relaxed">
                {comparison.afterDescription}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Descriptions in Slider Mode */}
      {layoutMode === 'slider' &&
        (comparison.beforeDescription || comparison.afterDescription) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {comparison.beforeDescription && (
              <div className="rounded-2xl bg-white p-4 border border-[#0D4F2C]/10">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D4F2C]/65">
                  {comparison.beforeLabel}
                </p>
                <p className="text-xs text-[#0D4F2C]/85 mt-1 leading-relaxed">
                  {comparison.beforeDescription}
                </p>
              </div>
            )}
            {comparison.afterDescription && (
              <div className="rounded-2xl bg-white p-4 border border-[#E3007B]/20">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3007B]">
                  {comparison.afterLabel}
                </p>
                <p className="text-xs text-[#0D4F2C]/85 mt-1 leading-relaxed">
                  {comparison.afterDescription}
                </p>
              </div>
            )}
          </div>
        )}

      {/* Transformation Story & Milestones */}
      {(comparison.transformationStory || comparison.milestones.length > 0) && (
        <div className="rounded-2xl bg-white p-4 sm:p-5 border border-[#0D4F2C]/10 space-y-3">
          {comparison.transformationStory && (
            <p className="text-xs sm:text-sm text-[#0D4F2C]/85 leading-relaxed">
              {comparison.transformationStory}
            </p>
          )}
          {comparison.milestones.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {comparison.milestones.map((m, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-[#0D4F2C]/90"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#A2D824] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
