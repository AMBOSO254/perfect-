import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShoppingBag } from 'lucide-react';
import { ProductCategory, ViewType } from '../types/wellness';
import { PROGRAM_DETAILS, buildWhatsAppUrl } from '../data/programsAndContent';
import { SilentAutoplayVideo } from './SilentAutoplayVideo';

interface ProgramViewProps {
  programKey: 'meditation' | 'nutrition' | 'business';
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
}

export const ProgramView: React.FC<ProgramViewProps> = ({
  programKey,
  onNavigate,
}) => {
  const program = PROGRAM_DETAILS[programKey];

  const relatedCategory: ProductCategory =
    programKey === 'business'
      ? 'Targeted Organ Care'
      : programKey === 'nutrition'
      ? 'Weight & Metabolism'
      : 'Joint & Cognitive Performance';

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Program Intro Header */}
      <div className="max-w-3xl mb-10 space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
          {program.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0D4F2C] [text-wrap:balance]">
          {program.title}
        </h1>
        <p className="text-sm sm:text-base text-[#0D4F2C]/80 leading-relaxed">
          {program.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Silent Autoplay Video + Dark Green Clinical Explanation Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[2rem] bg-slate-950 p-3 shadow-xl border border-[#0D4F2C]/20">
            <SilentAutoplayVideo
              title={program.videoTitle}
              subtitle="Perfect Health Solutions · Guided Protocol"
              posterImage={program.videoPoster}
              duration={program.videoDuration}
              badgeLabel="Program Briefing"
              aspectClass="aspect-[9/12]"
            />
          </div>

          <div className="rounded-3xl bg-[#0D4F2C] text-white p-6 sm:p-7 space-y-3 shadow-lg">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A2D824]">
              Clinical Mechanism
            </p>
            <h2 className="text-lg sm:text-xl font-bold">
              {program.clinicalNoteTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {program.clinicalNoteBody}
            </p>
          </div>
        </div>

        {/* Right Column: Duration Header + 3-Step Roadmap + 2 Outcome Stat Tiles + WhatsApp CTA */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-white border border-[#0D4F2C]/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#0D4F2C]/10">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E3007B]">
                  Program Structure
                </span>
                <p className="text-lg font-extrabold text-[#0D4F2C] mt-0.5">
                  {program.durationBadge}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A2D824]/25 text-[#0D4F2C] px-3 py-1 font-mono text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Guided by Perfect Health Solutions</span>
              </span>
            </div>

            {/* Numbered 3-Step Milestone Roadmap */}
            <div className="space-y-4">
              {program.milestones.map((m) => (
                <div
                  key={m.step}
                  className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-5 flex items-start gap-4"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0D4F2C] text-[#A2D824] font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {m.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0D4F2C]">
                      {m.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 2 Outcome Stat Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {program.outcomes.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-[#0D4F2C]/15 p-5"
                >
                  <p className="font-mono text-3xl font-extrabold text-[#E3007B] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-sm font-bold text-[#0D4F2C] mt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#0D4F2C]/65 mt-0.5">
                    {stat.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Enrollment & Store Pairing CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(program.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-6 py-4 text-sm font-bold shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{program.ctaLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('products', relatedCategory)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-6 py-4 text-sm font-bold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#A2D824]" />
                <span>Shop Paired Formulas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
