import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  HeartPulse,
  Leaf,
  MessageCircle,
  Sparkles,
  Utensils,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCategory, ViewType } from '../types/wellness';
import {
  ACTIVE_COUNTRIES,
  CORE_VALUES,
  FOUNDER_PORTRAIT_IMAGE,
  MASTERCLASS_VIDEOS,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/programsAndContent';
import { SilentAutoplayVideo } from './SilentAutoplayVideo';
import { TechPartnersMarquee } from './TechPartnersMarquee';
import { ProductTestimonialsSection } from './ProductTestimonialsSection';
import { CertificationsSection } from './CertificationsSection';

interface HomeViewProps {
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative z-10 pb-16">
      {/* 1. CINEMATIC DARK BOTANICAL HERO CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div className="relative rounded-3xl bg-slate-950 overflow-hidden shadow-2xl border border-[#0D4F2C]/30">
          {/* Silent Continuous-Loop Background Video + Directional Contrast Scrim */}
          <video
            src="/assets/aistudio/a9d8a88a685514680af8bfa060ad85ce_720w_dc4ab574.mp4"
            poster="/assets/aistudio/image_97cc44af.png"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-100 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-slate-950/15 pointer-events-none" />

          {/* Subtle Warm #CBB049 / #A2D824 Light Leaks */}
          <div
            className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full blur-3xl opacity-15"
            style={{ background: 'radial-gradient(circle, #CBB049 0%, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full blur-3xl opacity-10"
            style={{ background: 'radial-gradient(circle, #A2D824 0%, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-14">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5">
                <Leaf className="w-3.5 h-3.5 text-[#A2D824]" />
                <span className="font-mono text-[11px] font-semibold tracking-wide text-[#A2D824]">
                  Clinical Botanical Formulations &amp; Mind Protection
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                Get Natural{' '}
                <span className="text-[#A2D824]">Health Guidance</span>
              </h1>

              <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
                Feel Different in Your Body. See How Natural Care Makes It Possible. Scroll down to see how simple, natural shifts add up.
              </p>

              {/* Embedded New Organ Detox Cycle Launcher Bar */}
              <div className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-xl">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E3007B]/20 border border-[#E3007B]/40 flex items-center justify-center text-[#E3007B] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#CBB049]">
                      Flagship Program
                    </p>
                    <p className="text-sm font-bold text-white">
                      New Organ Detox Cycle · 21-Day Purification
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('business')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#A2D824] hover:bg-[#b5eb36] text-[#072b18] px-4 py-2 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Hero CTA */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'All')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-6 py-3.5 text-sm font-bold transition-colors breathing-glow cursor-pointer"
                >
                  <span>Explore Product Store</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Phone-style Silent Autoplay Portrait Embed */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[300px] rounded-[2.25rem] bg-slate-900 p-2.5 border-2 border-white/15 shadow-2xl">
                <div className="flex items-center justify-between px-4 py-1.5 text-[10px] font-mono text-white/60">
                  <span>09:41</span>
                  <div className="w-16 h-3 rounded-full bg-slate-950" />
                  <span>5G</span>
                </div>
                <SilentAutoplayVideo
                  title="Perfect Health Solutions · Natural Wellness"
                  subtitle="@perfecthealthsolutionske"
                  posterImage={FOUNDER_PORTRAIT_IMAGE}
                  embedType="tiktok"
                  embedUrl="https://www.tiktok.com/@perfecthealthsolutionske/video/7615533768266255637?is_from_webapp=1&sender_device=pc&web_id=7717284884033979922"
                  badgeLabel="Live Studio Demo"
                  aspectClass="aspect-[9/16]"
                />
              </div>
            </div>
          </div>

          {/* Glowing Bottom Accent Line */}
          <div className="h-1 w-full bg-gradient-to-r from-[#0D4F2C] via-[#A2D824] to-[#E3007B]" />
        </div>
      </section>

      {/* 2. PARTNERS INFINITE MARQUEE */}
      <TechPartnersMarquee />

      {/* 3. PRODUCT TESTIMONIALS & CUSTOMER JOURNEYS */}
      <ProductTestimonialsSection onNavigate={onNavigate} />

      {/* 4. OUR SPECIALIZED WELLNESS SERVICES (3-COLUMN BENTO GRID) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
            Guided Lifestyle Architecture
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
            Our Specialized Wellness Services
          </h2>
          <p className="text-sm sm:text-base text-[#0D4F2C]/75 mt-3">
            Supplements deliver lasting change when paired with daily nutrition rhythm, nervous-system calm, and clear cellular drainage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Personalized Meal Plans */}
          <button
            type="button"
            onClick={() => onNavigate('nutrition')}
            className="bunny-card rounded-3xl p-7 text-left flex flex-col justify-between gap-6 cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0D4F2C]/10 text-[#0D4F2C] flex items-center justify-center group-hover:bg-[#0D4F2C] group-hover:text-white transition-colors">
                <Utensils className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3007B]">
                  01 · Metabolic Nutrition
                </p>
                <h3 className="text-xl font-extrabold text-[#0D4F2C] mt-1">
                  Personalized Meal Plans
                </h3>
                <p className="text-sm text-[#0D4F2C]/75 mt-2 leading-relaxed">
                  Local-market anti-inflammatory meal sequencing built for Kenyan, Nigerian, Ghanaian, and Southern African kitchens to stabilize blood sugar and vitality.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors">
              <span>Explore Diet Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Card 2: Custom Guided Meditation */}
          <button
            type="button"
            onClick={() => onNavigate('meditation')}
            className="bunny-card rounded-3xl p-7 text-left flex flex-col justify-between gap-6 cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3007B]/10 text-[#E3007B] flex items-center justify-center group-hover:bg-[#E3007B] group-hover:text-white transition-colors">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3007B]">
                  02 · Nervous System Reset
                </p>
                <h3 className="text-xl font-extrabold text-[#0D4F2C] mt-1">
                  Custom Guided Meditation
                </h3>
                <p className="text-sm text-[#0D4F2C]/75 mt-2 leading-relaxed">
                  12-minute vagus-nerve breathwork and somatic relaxation practices engineered to quiet elevated evening cortisol and restore digestive enzyme flow.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors">
              <span>Enter Meditation Lab</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Card 3: Organ Detox & Purifying */}
          <button
            type="button"
            onClick={() => onNavigate('business')}
            className="bunny-card rounded-3xl p-7 text-left flex flex-col justify-between gap-6 cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#A2D824]/25 text-[#0D4F2C] flex items-center justify-center group-hover:bg-[#0D4F2C] group-hover:text-[#A2D824] transition-colors">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3007B]">
                  03 · Cellular Purification
                </p>
                <h3 className="text-xl font-extrabold text-[#0D4F2C] mt-1">
                  Organ Detox &amp; Purifying
                </h3>
                <p className="text-sm text-[#0D4F2C]/75 mt-2 leading-relaxed">
                  A structured 21-day liver, colon, and lymphatic purification cycle that clears stagnation, eases bloating, and primes maximum nutrient absorption.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors">
              <span>View 21-Day Protocol</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </section>

      {/* 4. MISS G'S BIOLOGICAL MASTERCLASSES (3-CARD TIKTOK PHONE-MOCKUP GRID) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
              Visual Education First
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
              Clinical Biological Masterclasses
            </h2>
            <p className="text-sm sm:text-base text-[#0D4F2C]/75 mt-3">
              Bite-sized clinical insights on acid reflux, throat warning signals, digestive recovery, and mindful nutrition habits.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('recipes')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#E3007B] hover:underline whitespace-nowrap cursor-pointer"
          >
            <span>Explore Full Tips &amp; Recipes Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {MASTERCLASS_VIDEOS.map((video) => (
            <div
              key={video.id}
              className="bunny-card rounded-3xl p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                {/* Realistic Smartphone Frame */}
                <div className="rounded-[2rem] bg-slate-950 p-2.5 shadow-xl border border-slate-800">
                  <div className="flex items-center justify-between px-3 py-1.5 text-[9px] font-mono text-white/70">
                    <span>PORTRAIT STREAM</span>
                    <div className="w-14 h-2.5 rounded-full bg-slate-900 border border-white/10" />
                    <span className="text-[#A2D824] font-bold">TIKTOK ACTIVE</span>
                  </div>
                  <SilentAutoplayVideo
                    title={video.title}
                    subtitle="Perfect Health · Clinical Briefing"
                    posterImage={video.posterImage}
                    duration={video.duration}
                    embedType={video.embedType}
                    embedUrl={video.embedUrl}
                    aspectClass="aspect-[9/16]"
                  />
                </div>

                {/* Masterclass Details */}
                <div className="space-y-3 px-1">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                    {video.topicBadge}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0D4F2C] leading-snug">
                    {video.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
                    {video.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {video.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-xs text-[#0D4F2C]/85"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D4F2C] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(video.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#E3007B] text-white px-4 py-3 text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consult a Specialist</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ABOUT US / FOUNDER SPOTLIGHT CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-3xl bg-white border border-[#0D4F2C]/10 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[360px]">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_fafbf263149b1775_0f2fb373.jpeg"
              alt="Perfect Health Solutions Clinical Wellness Specialist"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_28%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D4F2C]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A2D824]">
                SAMUEL NTHAKANIO CEO
              </p>
              <p className="text-xl font-extrabold">Perfect Health Solutions</p>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
                Our Philosophy &amp; Leadership
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
                Empowering Your Body&apos;s Natural Architecture
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#0D4F2C]/80 leading-relaxed">
              Dedicated to providing natural solutions for overall wellness, <strong className="text-[#0D4F2C]">Perfect Health Solutions</strong> bridges clinical nutritional science with practical, empowering holistic care. Instead of one-size-fits-all pills, every client receives honest biological education, structured whole-food guidance, and verified botanical formulations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4 flex items-start gap-3">
                <Award className="w-5 h-5 text-[#E3007B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0D4F2C]">
                    Oqata Wellness Certified
                  </p>
                  <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                    Clinical botanical protocols &amp; safety-first dosing
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4 flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-[#0D4F2C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0D4F2C]">
                    Pan-African Footprint
                  </p>
                  <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                    Direct fulfillment across 7 active African nations
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-6 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('business')}
                className="inline-flex items-center gap-2 rounded-full border border-[#0D4F2C]/20 hover:border-[#E3007B] text-[#0D4F2C] hover:text-[#E3007B] px-6 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Explore Programs</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CORE VALUES DARK PANEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="rounded-3xl bg-[#0D4F2C] text-white p-7 sm:p-12 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A2D824]">
                What Guides Every Consultation
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2 [text-wrap:balance]">
                Education Before Promotion.
              </h2>
            </div>

            {/* 7 Active Country Footprint Tags */}
            <div className="flex flex-wrap gap-2">
              {ACTIVE_COUNTRIES.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-xs text-white/90"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A2D824]" />
                  <span>{country}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-8">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="rounded-2xl bg-white/7 border border-white/12 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#A2D824]">
                    {val.number}
                  </span>
                  <h3 className="text-base font-bold text-white mt-2">
                    {val.title}
                  </h3>
                </div>
                <p className="text-xs text-white/75 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLINICAL CERTIFICATIONS & SAFETY STANDARDS */}
      <CertificationsSection />

      {/* 8. TESTIMONIALS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
            Real Client Outcomes
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
            Trusted Across East, West &amp; Southern Africa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bunny-card rounded-3xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#A2D824]/25 text-[#0D4F2C] px-3 py-1 font-mono text-[11px] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.achievement}</span>
                </div>
                <p className="text-sm text-[#0D4F2C]/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#0D4F2C]/10 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#0D4F2C]">{item.name}</p>
                  <p className="text-xs text-[#0D4F2C]/65">
                    {item.city}, {item.country}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#E3007B] text-right">
                  {item.program}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. BOTTOM GRADIENT CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div
          className="rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          style={{
            background: 'linear-gradient(125deg, #0D4F2C 0%, #5a1f4c 55%, #E3007B 100%)',
          }}
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A2D824]">
              Ready for Personalized Botanical Care?
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight [text-wrap:balance]">
              Begin Your 21-Day Organ Reset or Order Directly on WhatsApp
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Speak directly with the Perfect Health Solutions desk on <strong className="text-white">0722 353 225</strong> for city-specific courier delivery in Kenya, Nigeria, Cameroon, Ghana, Zimbabwe, Zambia, and Uganda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Hello Perfect Health Solutions! I am ready to start my holistic wellness consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-6 py-3.5 text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('business')}
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0D4F2C] hover:bg-[#FCF8EE] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Enroll in Detox Program</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
