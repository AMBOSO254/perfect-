import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  FileCode2,
  HeartPulse,
  ShoppingBag,
} from 'lucide-react';
import {
  OpportunitySectionId,
  ProductCategory,
  ViewType,
} from '../types/wellness';
import { OPPORTUNITY_SUB_NAV } from '../data/businessOpportunity';
import { ACTIVE_COUNTRIES } from '../data/programsAndContent';

interface SitemapViewProps {
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
  onOpenOpportunity: (section?: OpportunitySectionId) => void;
}

const STORE_CATEGORIES: ProductCategory[] = [
  'All',
  'Weight & Metabolism',
  'Vitality & Longevity',
  'Targeted Organ Care',
  'Joint & Cognitive Performance',
  'Men’s & Women’s Health',
  'Pediatric Wellness',
];

export const SitemapView: React.FC<SitemapViewProps> = ({
  onNavigate,
  onOpenOpportunity,
}) => {
  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="rounded-3xl bg-[#0D4F2C] text-white p-7 sm:p-10 shadow-xl flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#A2D824]">
            <Compass className="w-3.5 h-3.5" />
            <span>Perfect Health Solutions</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Site Map
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Quickly jump to every page, supplement category, wellness program, and Business Opportunity section across the website.
          </p>
        </div>

        <a
          href="/sitemap.xml"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white text-[#0D4F2C] hover:bg-[#FCF8EE] px-4 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
        >
          <FileCode2 className="w-4 h-4 text-[#E3007B]" />
          <span>View XML Sitemap</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Pages */}
        <section className="rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-7 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0D4F2C]/8 text-[#0D4F2C] flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0D4F2C]">Main Pages</h2>
          </div>
          <ul className="space-y-2">
            {(
              [
                ['home', 'Home'],
                ['products', 'Full Supplement Store (15 Formulas)'],
                ['recipes', 'Healthy Tips & Recipes Hub'],
                ['about', 'About Perfect Health Solutions'],
              ] as const
            ).map(([view, label]) => (
              <li key={view}>
                <button
                  type="button"
                  onClick={() => onNavigate(view, 'All')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FCF8EE] hover:bg-[#A2D824]/18 text-sm font-semibold text-[#0D4F2C] transition-colors cursor-pointer"
                >
                  <span>{label}</span>
                  <ArrowRight className="w-4 h-4 text-[#E3007B]" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Wellness Programs */}
        <section className="rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-7 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E3007B]/10 text-[#E3007B] flex items-center justify-center">
              <HeartPulse className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0D4F2C]">
              Wellness Programs
            </h2>
          </div>
          <ul className="space-y-2">
            {(
              [
                ['business', '21-Day Organ Detox Cycle'],
                ['nutrition', 'Personalized Meal Plans'],
                ['meditation', 'Custom Guided Meditation Lab'],
              ] as const
            ).map(([view, label]) => (
              <li key={view}>
                <button
                  type="button"
                  onClick={() => onNavigate(view)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FCF8EE] hover:bg-[#A2D824]/18 text-sm font-semibold text-[#0D4F2C] transition-colors cursor-pointer"
                >
                  <span>{label}</span>
                  <ArrowRight className="w-4 h-4 text-[#E3007B]" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Store Categories */}
        <section className="rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-7 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#CBB049]/20 text-[#0D4F2C] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0D4F2C]">
              Supplement Categories
            </h2>
          </div>
          <ul className="space-y-2">
            {STORE_CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onNavigate('products', category)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FCF8EE] hover:bg-[#A2D824]/18 text-sm font-semibold text-[#0D4F2C] transition-colors cursor-pointer"
                >
                  <span>
                    {category === 'All' ? 'All Supplement Categories' : category}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#E3007B]" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Business Opportunity */}
        <section className="rounded-3xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-7 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#A2D824]/25 text-[#0D4F2C] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0D4F2C]">
              Business Opportunity (IBO)
            </h2>
          </div>
          <ul className="space-y-2">
            {OPPORTUNITY_SUB_NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onOpenOpportunity(item.id)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FCF8EE] hover:bg-[#A2D824]/18 text-left transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0D4F2C]">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#0D4F2C]/65">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E3007B] shrink-0 ml-2" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Active Delivery Regions */}
      <div className="rounded-3xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-extrabold text-[#0D4F2C]">
            Active Delivery Regions
          </h3>
          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
            Serving natural wellness customers and IBO teams across seven African markets.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {ACTIVE_COUNTRIES.map((country) => (
            <span
              key={country}
              className="rounded-full bg-white border border-[#0D4F2C]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#0D4F2C]"
            >
              {country}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
