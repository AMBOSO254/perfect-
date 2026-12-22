import React from 'react';
import { Award, Globe2, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { ProductCategory, ViewType } from '../types/wellness';
import {
  ACTIVE_COUNTRIES,
  CORE_VALUES,
  FOUNDER_PORTRAIT_IMAGE,
  buildWhatsAppUrl,
} from '../data/programsAndContent';
import { CertificationsSection } from './CertificationsSection';

interface AboutViewProps {
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative z-10 pb-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="rounded-3xl bg-white border border-[#0D4F2C]/12 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[420px]">
            <img
              src={FOUNDER_PORTRAIT_IMAGE}
              alt="Perfect Health Solutions Holistic Wellness Practice"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D4F2C]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A2D824]">
                0722 353 225 · Natural Wellness Desk
              </p>
              <h2 className="text-2xl font-extrabold mt-0.5">Perfect Health Solutions</h2>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
                About Perfect Health Solutions
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
                Providing Natural Solutions For Overall Wellness
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#0D4F2C]/80 leading-relaxed">
              <strong className="text-[#0D4F2C]">Perfect Health Solutions</strong> was built on a clear conviction: people do not fail at health because they lack willpower—they struggle because nobody taught them how their liver, gut lining, adrenal cortisol rhythm, and nutrient absorption actually work together.
            </p>
            <p className="text-sm sm:text-base text-[#0D4F2C]/80 leading-relaxed">
              Through direct human consultations, practical local nutrition protocols, and lab-certified botanical formulations, we serve individuals and families across seven African nations with integrity, education, and measurable vitality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4">
                <Award className="w-5 h-5 text-[#E3007B] mb-2" />
                <p className="text-sm font-bold text-[#0D4F2C]">Oqata Certified</p>
                <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                  Clinical wellness guidance
                </p>
              </div>
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4">
                <Globe2 className="w-5 h-5 text-[#0D4F2C] mb-2" />
                <p className="text-sm font-bold text-[#0D4F2C]">7 Countries</p>
                <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                  Direct courier dispatch
                </p>
              </div>
              <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4">
                <ShieldCheck className="w-5 h-5 text-[#0D4F2C] mb-2" />
                <p className="text-sm font-bold text-[#0D4F2C]">6 Safety Seals</p>
                <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                  FDA, ISO, GMP, NSF &amp; Halal
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello Perfect Health Solutions! I read your story and would love to book a personal wellness consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-6 py-3.5 text-sm font-bold shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consult on WhatsApp · 0722 353 225</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('products', 'All')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Visit Supplement Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Active Logistics Footprint */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="rounded-3xl bg-[#0D4F2C] text-white p-7 sm:p-12 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A2D824]">
                Pan-African Presence
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">
                Our Five Core Commitments
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {ACTIVE_COUNTRIES.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-xs text-white"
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
                className="rounded-2xl bg-white/8 border border-white/12 p-5 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-[#A2D824]">
                  {val.number}
                </span>
                <h3 className="text-base font-bold">{val.title}</h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection />
    </div>
  );
};
