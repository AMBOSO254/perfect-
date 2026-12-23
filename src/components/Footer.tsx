import React from 'react';
import { Globe2, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  OpportunitySectionId,
  ProductCategory,
  ViewType,
} from '../types/wellness';
import { ACTIVE_COUNTRIES, buildWhatsAppUrl } from '../data/programsAndContent';
import { OPPORTUNITY_SUB_NAV } from '../data/businessOpportunity';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
  onOpenOpportunity: (section?: OpportunitySectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenOpportunity,
}) => {
  return (
    <footer className="relative z-10 bg-[#0D4F2C] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark size={52} variant="dark" />
              <div>
                <p className="text-lg font-extrabold tracking-tight">
                  Perfect Health Solutions
                </p>
                <p className="font-mono text-[11px] text-[#A2D824]">
                  Providing Natural Solutions For Overall Wellness
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
              Education-first holistic health coaching, clinical organic supplementation, and guided cellular detox across seven African markets.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Perfect Health Solutions! I would like to ask a question about your wellness programs and supplements.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-5 py-2.5 text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp 0722 353 225</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#A2D824]">
              Store &amp; Programs
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'All')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  All 15 Organic Supplements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('business')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  21-Day Organ Detox Cycle
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('nutrition')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  Personalized Meal Plans
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('meditation')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  Custom Guided Meditation Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('recipes')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  Healthy Tips &amp; Recipes Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#A2D824] transition-colors cursor-pointer"
                >
                  About Perfect Health Solutions
                </button>
              </li>
            </ul>
          </div>

          {/* Store Categories */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#A2D824]">
              Categories
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/80">
              {(
                [
                  'Weight & Metabolism',
                  'Vitality & Longevity',
                  'Targeted Organ Care',
                  'Joint & Cognitive Performance',
                  'Men’s & Women’s Health',
                  'Pediatric Wellness',
                ] as ProductCategory[]
              ).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat)}
                    className="hover:text-[#A2D824] transition-colors text-left cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Opportunity Links */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#A2D824]">
              Business Opportunity
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/80">
              {OPPORTUNITY_SUB_NAV.map((sub) => (
                <li key={sub.id}>
                  <button
                    type="button"
                    onClick={() => onOpenOpportunity(sub.id)}
                    className="hover:text-[#A2D824] transition-colors text-left cursor-pointer"
                  >
                    {sub.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Pan-African Footprint */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#A2D824]">
              <Globe2 className="w-4 h-4" />
              <span>Active Delivery Regions</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ACTIVE_COUNTRIES.map((country) => (
                <span
                  key={country}
                  className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-[11px]"
                >
                  {country}
                </span>
              ))}
            </div>
            <div className="flex items-start gap-2 pt-2 text-[11px] text-white/70 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#A2D824] shrink-0 mt-0.5" />
              <span>
                Manufactured in FDA-registered, ISO 22000, GMP, HACCP, NSF &amp; Halal/Kosher certified facilities.
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>
            &copy; {new Date().getFullYear()} Perfect Health Solutions. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('sitemap')}
              className="hover:text-[#A2D824] font-semibold text-white/85 transition-colors cursor-pointer"
            >
              Sitemap
            </button>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A2D824] font-mono text-[11px] text-white/75 transition-colors"
            >
              sitemap.xml
            </a>
            <span className="hidden md:inline text-white/50">
              Educational holistic wellness platform. Consult your physician for diagnosed medical conditions.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
