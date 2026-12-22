import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  MessageCircle,
  Plus,
  Settings2,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import {
  OpportunitySectionId,
  ProductCategory,
  SuccessStory,
  ViewType,
} from '../types/wellness';
import {
  COMPENSATION_FACTORS,
  IBO_JOURNEY_STAGES,
  INCOME_DISCLAIMER,
  LEADERSHIP_MODULES,
  OPPORTUNITY_PILLARS,
  OPPORTUNITY_SUB_NAV,
} from '../data/businessOpportunity';
import { ACTIVE_COUNTRIES, buildWhatsAppUrl } from '../data/programsAndContent';
import { ResolvedImage } from './ResolvedMedia';
import { SuccessStoryViewer } from './SuccessStoryViewer';
import {
  BECOME_IBO_GROUP_AVATAR,
  OpportunityPillarAvatar,
} from './OpportunityPillarAvatar';

interface BusinessOpportunityViewProps {
  stories: SuccessStory[];
  initialSection?: OpportunitySectionId;
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
  onOpenAdmin: (options?: { editStoryId?: string; createNew?: boolean }) => void;
}

export const BusinessOpportunityView: React.FC<BusinessOpportunityViewProps> = ({
  stories,
  initialSection = 'explore',
  onNavigate,
  onOpenAdmin,
}) => {
  const [activeSection, setActiveSection] =
    useState<OpportunitySectionId>(initialSection);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeStory, setActiveStory] = useState<SuccessStory | null>(null);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const scrollToSection = (sectionId: OpportunitySectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`opp-${sectionId}`);
    if (el) {
      const yOffset = -112;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (initialSection && initialSection !== 'explore') {
      const timer = window.setTimeout(() => {
        scrollToSection(initialSection);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [initialSection]);

  const orderedStories = [...stories]
    .sort((a, b) => a.order - b.order)
    .filter((s) => s.status !== 'draft');

  const displayedStories = showFeaturedOnly
    ? orderedStories.filter((s) => s.featured && s.status === 'published')
    : orderedStories;

  const activeStage = IBO_JOURNEY_STAGES[activeStageIdx];
  const publishedCount = orderedStories.filter((s) => s.status === 'published').length;

  const joinWhatsAppUrl = buildWhatsAppUrl(
    'Hello Perfect Health Solutions! I would like to learn more about becoming an OQATA Wellness Solutions Independent Business Owner (IBO). Please share the honest starter details, training schedule, and next briefing.'
  );

  return (
    <div className="relative z-10 pb-12">
      {/* Sub-Section Sticky Navigation Strip */}
      <div className="sticky top-[68px] sm:top-[74px] z-30 bg-[#FCF8EE]/92 backdrop-blur-lg border-y border-[#0D4F2C]/10 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 min-w-max">
            {OPPORTUNITY_SUB_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#0D4F2C] text-white'
                    : 'bg-white/80 hover:bg-white text-[#0D4F2C] border border-[#0D4F2C]/10'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenAdmin()}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#E3007B]/10 hover:bg-[#E3007B]/18 text-[#E3007B] px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Manage Stories</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20 sm:space-y-24 pt-10 sm:pt-14">
        {/* 1. EXPLORE THE OPPORTUNITY */}
        <section id="opp-explore" className="scroll-mt-32 space-y-10">
          <div className="rounded-3xl bg-[#0D4F2C] text-white p-6 sm:p-12 shadow-2xl overflow-hidden relative">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#A2D824]/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#E3007B]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#A2D824]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OQATA Wellness Solutions · Business Opportunity</span>
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                  Build a Real Wellness Business—Grounded in Mentorship, Not Hype.
                </h1>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                  Alongside our holistic health coaching and certified natural supplements, OQATA Wellness Solutions offers a structured path for everyday professionals, educators, and entrepreneurs to become Independent Business Owners (IBOs)—learning real marketing, leadership, and customer care skills to build additional income over time.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-6 py-3 text-sm font-bold shadow-lg transition-colors cursor-pointer"
                  >
                    <span>Explore the 8-Stage IBO Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('stories')}
                    className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white px-5 py-3 text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Read Success Stories</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[16/10] bg-slate-900">
                  <ResolvedImage
                    src="/assets/stories/jalia/team-3.jpg"
                    alt="Pan-African OQATA team celebration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A2D824]">
                      Active Markets
                    </p>
                    <p className="text-xl font-extrabold mt-0.5">
                      {ACTIVE_COUNTRIES.length}+ Regions
                    </p>
                    <p className="text-[11px] text-white/70">
                      East, West &amp; Southern Africa
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A2D824]">
                      Business Model
                    </p>
                    <p className="text-xl font-extrabold mt-0.5">Product-First</p>
                    <p className="text-[11px] text-white/70">
                      Certified wellness formulas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Honest Income Transparency Notice */}
          <div className="flex items-start gap-3 rounded-2xl bg-[#CBB049]/15 border border-[#CBB049]/40 p-4 sm:p-5">
            <AlertCircle className="w-5 h-5 text-[#0D4F2C] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#0D4F2C]/90 leading-relaxed">
              <strong className="font-bold">Honest Expectations:</strong>{' '}
              {INCOME_DISCLAIMER}
            </p>
          </div>

          {/* 8 Pillars Grid */}
          <div className="space-y-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                Why Wellness Entrepreneurship
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D4F2C] tracking-tight mt-1">
                Eight Practical Pillars of the OQATA Opportunity
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {OPPORTUNITY_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group rounded-3xl bg-white border border-[#0D4F2C]/12 p-4 shadow-xs hover:shadow-lg hover:border-[#E3007B]/35 transition-all flex flex-col gap-3.5"
                >
                  <OpportunityPillarAvatar
                    iconKey={pillar.iconKey}
                    title={pillar.title}
                  />
                  <div className="px-1 pb-1 space-y-1.5 flex-1">
                    <p className="text-[11px] font-medium text-[#E3007B]">
                      {pillar.tag}
                    </p>
                    <h3 className="text-base font-extrabold text-[#0D4F2C] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BECOME AN IBO */}
        <section id="opp-become-ibo" className="scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-9 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#FCF8EE]">
                  <img
                    src={BECOME_IBO_GROUP_AVATAR}
                    alt="3D avatars of everyday professionals—a teacher, healthcare worker, and entrepreneurs—becoming Independent Business Owners"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                  Become an Independent Business Owner
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D4F2C] tracking-tight">
                  Who This Opportunity Is Built For—And What It Actually Takes
                </h2>
                <p className="text-sm text-[#0D4F2C]/80 leading-relaxed">
                  You do not need a medical degree or a massive budget to start learning. Many of our active leaders began as teachers, nurses, students, parents, or retail workers looking to build a flexible, ethical wellness business alongside their responsibilities.
                </p>
                <ul className="space-y-2.5 pt-1">
                  {[
                    'A genuine interest in helping people improve their daily health naturally.',
                    'Willingness to learn product knowledge, communication, and follow-up skills.',
                    'Consistency—dedicating focused hours each week instead of expecting shortcuts.',
                    'Coachability—plugging into mentorship sessions and respecting ethical marketing standards.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D4F2C]/88"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A2D824] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={joinWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-5 py-3 text-xs sm:text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Official IBO Starter Guide</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'All')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/20 hover:border-[#0D4F2C] text-[#0D4F2C] px-5 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Explore Wellness Products</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-6 sm:p-9 space-y-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/65">
                  Verified Compensation Principles
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0D4F2C] mt-1">
                  How Tangible Income Is Earned
                </h3>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1">
                  Every reward in OQATA Wellness Solutions is tied strictly to verified product sales, active customer relationships, and official company compensation rules—never empty recruiting.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {COMPENSATION_FACTORS.map((factor, idx) => (
                  <div
                    key={factor.title}
                    className="rounded-2xl bg-white border border-[#0D4F2C]/10 p-4 space-y-1.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#E3007B]">
                      0{idx + 1}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#0D4F2C]">
                      {factor.title}
                    </h4>
                    <p className="text-xs text-[#0D4F2C]/75 leading-relaxed">
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-[#0D4F2C]/65 leading-relaxed">
                Exact starter pack pricing, local currency rates, and published bonus tables are confirmed directly with an authorized consultant during your briefing—no hidden fees.
              </p>
            </div>
          </div>
        </section>

        {/* 3. HOW THE BUSINESS WORKS — INTERACTIVE 8-STAGE IBO JOURNEY */}
        <section id="opp-how-it-works" className="scroll-mt-32 space-y-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                How the Business Works
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D4F2C] tracking-tight mt-1">
                The 8-Stage Interactive IBO Journey
              </h2>
              <p className="text-sm text-[#0D4F2C]/75 mt-1.5">
                Click any stage below to explore how new partners progress from first discovery to leading regional teams.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeStageIdx === 0}
                onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#0D4F2C]/15 text-[#0D4F2C] disabled:opacity-35 hover:border-[#0D4F2C] cursor-pointer"
                aria-label="Previous journey stage"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs font-bold text-[#0D4F2C] px-2 tabular-nums">
                Stage {activeStage.step} / 8
              </span>
              <button
                type="button"
                disabled={activeStageIdx === IBO_JOURNEY_STAGES.length - 1}
                onClick={() =>
                  setActiveStageIdx((i) =>
                    Math.min(IBO_JOURNEY_STAGES.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0D4F2C] text-white disabled:opacity-35 hover:bg-[#093a20] cursor-pointer"
                aria-label="Next journey stage"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 8 Clickable Stage Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {IBO_JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isCompleted = idx < activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`text-left rounded-2xl p-3 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0D4F2C] text-white border-[#0D4F2C] shadow-lg'
                      : isCompleted
                      ? 'bg-[#A2D824]/18 text-[#0D4F2C] border-[#0D4F2C]/15'
                      : 'bg-white text-[#0D4F2C]/80 border-[#0D4F2C]/12 hover:border-[#E3007B]/40'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      isActive ? 'text-[#A2D824]' : 'text-[#E3007B]'
                    }`}
                  >
                    Step {stage.step}
                  </span>
                  <p className="text-[11px] font-bold leading-snug mt-1 line-clamp-2">
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Card */}
          <motion.div
            key={activeStage.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-white border border-[#0D4F2C]/12 shadow-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#E3007B] text-white px-3 py-1 font-mono text-[11px] font-bold">
                  Stage {activeStage.step} of 8
                </span>
                <span className="rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#0D4F2C]">
                  Typical Pace: {activeStage.timeframeHint}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D4F2C]">
                {activeStage.title}
              </h3>
              <p className="font-mono text-xs font-semibold text-[#E3007B]">
                {activeStage.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#0D4F2C]/82 leading-relaxed">
                {activeStage.description}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-5 space-y-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D4F2C]/65">
                  Key Focus Actions
                </p>
                <ul className="space-y-2.5">
                  {activeStage.whatYouDo.map((action) => (
                    <li
                      key={action}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D4F2C]/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A2D824] shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#0D4F2C] text-white p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A2D824]">
                  Stage Outcome
                </p>
                <p className="text-xs sm:text-sm text-white/92 mt-1 leading-relaxed">
                  {activeStage.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4. LEADERSHIP AND MENTORSHIP */}
        <section id="opp-leadership" className="scroll-mt-32 space-y-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              Leadership and Mentorship
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D4F2C] tracking-tight mt-1">
              You Learn Directly From Active Field Mentors
            </h2>
            <p className="text-sm text-[#0D4F2C]/75 mt-1.5">
              We invest in skill development—digital marketing, responsible wellness education, public speaking, and steady team leadership across Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-3xl overflow-hidden bg-white border border-[#0D4F2C]/12 shadow-sm">
              <div className="aspect-[16/10] bg-slate-900">
                <ResolvedImage
                  src="/assets/stories/jalia/team-1.jpg"
                  alt="Jalia Lukwago mentoring leaders in a live training room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3007B]">
                  Live Coaching &amp; Note-Taking Workshops
                </p>
                <h3 className="text-base font-extrabold text-[#0D4F2C] mt-1">
                  Practical Training Rooms, Not Just Theory
                </h3>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1">
                  New IBOs learn presentation skills, customer consultation, and goal-tracking directly inside mentor-led sessions.
                </p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden bg-white border border-[#0D4F2C]/12 shadow-sm">
              <div className="aspect-[16/10] bg-slate-900">
                <ResolvedImage
                  src="/assets/stories/elias/team-togo.jpg"
                  alt="Cross-border OQATA Togo leadership team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3007B]">
                  Pan-African Collaboration
                </p>
                <h3 className="text-base font-extrabold text-[#0D4F2C] mt-1">
                  Cross-Border Leadership &amp; Support
                </h3>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1">
                  From Kenya and Uganda to DRC and Togo, leaders share proven presentation guides and support emerging teams.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LEADERSHIP_MODULES.map((mod) => (
              <div
                key={mod.title}
                className="rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 space-y-3"
              >
                <span className="inline-block rounded-full bg-[#A2D824]/25 text-[#0D4F2C] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                  {mod.audience}
                </span>
                <h3 className="text-lg font-extrabold text-[#0D4F2C]">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
                  {mod.description}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-[#0D4F2C]/8">
                  {mod.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-[#0D4F2C]/85"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E3007B] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. SUCCESS STORIES — REAL PEOPLE. REAL JOURNEYS. REAL RESULTS. */}
        <section id="opp-stories" className="scroll-mt-32 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                Success Stories · {publishedCount} Published · {orderedStories.length} Total Positions
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D4F2C] tracking-tight">
                Real People. Real Journeys. Real Results.
              </h2>
              <p className="text-sm text-[#0D4F2C]/75">
                Explore authentic stories from verified presentations. All financial and rank figures reflect individually reported historical achievements—never guaranteed outcomes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowFeaturedOnly((prev) => !prev)}
                className={`rounded-full px-4 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                  showFeaturedOnly
                    ? 'bg-[#0D4F2C] text-white border-[#0D4F2C]'
                    : 'bg-white text-[#0D4F2C] border-[#0D4F2C]/15 hover:border-[#0D4F2C]'
                }`}
              >
                {showFeaturedOnly ? 'Showing Featured' : 'All Positions'}
              </button>
              <button
                type="button"
                onClick={() => onOpenAdmin({ createNew: true })}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-5 py-2.5 text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Success Story</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAdmin()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C]/10 hover:bg-[#0D4F2C]/18 text-[#0D4F2C] px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Manage</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedStories.map((story) => {
              if (story.status === 'slot') {
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => onOpenAdmin({ editStoryId: story.id })}
                    className="group rounded-3xl border-2 border-dashed border-[#0D4F2C]/22 hover:border-[#E3007B] bg-[#FCF8EE] hover:bg-white p-6 flex flex-col items-center justify-center text-center min-h-[340px] transition-all cursor-pointer space-y-3"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#0D4F2C]/8 group-hover:bg-[#E3007B]/12 text-[#0D4F2C] group-hover:text-[#E3007B] flex items-center justify-center transition-colors">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D4F2C]/55">
                      Story Position #{story.slotNumber ?? story.order}
                    </span>
                    <h3 className="text-base font-extrabold text-[#0D4F2C]">
                      Available for upload
                    </h3>
                    <p className="text-xs text-[#0D4F2C]/65 max-w-[220px] leading-relaxed">
                      Add a verified leader story, photo gallery, video, PDF, or PowerPoint deck via the Story Dashboard.
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white group-hover:bg-[#E3007B] text-[#0D4F2C] group-hover:text-white border border-[#0D4F2C]/15 group-hover:border-[#E3007B] px-4 py-1.5 text-xs font-bold transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Upload Story</span>
                    </span>
                  </button>
                );
              }

              return (
                <article
                  key={story.id}
                  onClick={() => setActiveStory(story)}
                  className="group rounded-3xl bg-white border border-[#0D4F2C]/12 hover:border-[#E3007B]/45 hover:shadow-xl transition-all overflow-hidden flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <ResolvedImage
                      src={story.profilePhoto}
                      alt={story.fullName}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {story.country && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0D4F2C]/90 text-white px-2.5 py-0.5 font-mono text-[10px] font-bold">
                          <Globe2 className="w-3 h-3 text-[#A2D824]" />
                          {story.country}
                        </span>
                      )}
                      {story.featured && (
                        <span className="rounded-full bg-[#E3007B] text-white px-2.5 py-0.5 font-mono text-[10px] font-bold">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3007B]">
                        {story.profession || 'OQATA Leader'}
                      </p>
                      <h3 className="text-lg font-extrabold text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors leading-snug">
                        {story.fullName}
                      </h3>
                      <p className="text-sm font-bold text-[#0D4F2C]/85">
                        {story.storyTitle}
                      </p>
                      <p className="text-xs text-[#0D4F2C]/72 line-clamp-3 leading-relaxed">
                        {story.personalIntroduction}
                      </p>
                    </div>

                    {story.highlights.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#0D4F2C]/8">
                        {story.highlights.slice(0, 2).map((h, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-[#FCF8EE] p-2.5"
                          >
                            <p className="font-mono text-[9px] uppercase tracking-wider text-[#0D4F2C]/60 line-clamp-1">
                              {h.label}
                            </p>
                            <p className="text-xs font-extrabold text-[#0D4F2C] mt-0.5 line-clamp-1">
                              {h.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D4F2C] group-hover:text-[#E3007B]">
                        <span>Read Full Story</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="font-mono text-[10px] text-[#0D4F2C]/55">
                        {story.media.length} media
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 6. JOIN THE BUSINESS */}
        <section id="opp-join" className="scroll-mt-32">
          <div className="rounded-3xl bg-gradient-to-br from-[#0D4F2C] via-[#105f35] to-[#0D4F2C] text-white p-7 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A2D824]">
                Join the Business
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Start With an Honest Conversation—No Pressure, No Hype.
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                Connect directly with our Perfect Health Solutions &amp; OQATA team on WhatsApp to ask about starter options, local delivery hubs, training times, and how to begin building responsibly.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {ACTIVE_COUNTRIES.map((country) => (
                  <span
                    key={country}
                    className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-[11px]"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={joinWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-6 py-4 text-sm font-bold shadow-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp · 0722 353 225</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenAdmin({ createNew: true })}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add a Success Story (Admin)</span>
              </button>
              <p className="text-[11px] text-white/65 text-center leading-relaxed pt-1">
                Results require effort, consistency, and real product sales. Zero guaranteed income claims.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Story Viewer Modal */}
      <SuccessStoryViewer
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onEdit={(story) => {
          setActiveStory(null);
          onOpenAdmin({ editStoryId: story.id });
        }}
      />
    </div>
  );
};
