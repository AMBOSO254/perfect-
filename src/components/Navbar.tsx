import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  Menu,
  MessageCircle,
  Settings2,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  OpportunitySectionId,
  ProductCategory,
  ViewType,
} from '../types/wellness';
import { buildWhatsAppUrl } from '../data/programsAndContent';
import { OPPORTUNITY_SUB_NAV } from '../data/businessOpportunity';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentView: ViewType;
  selectedCategory: ProductCategory;
  cartCount: number;
  onNavigate: (view: ViewType, category?: ProductCategory) => void;
  onOpenOpportunity: (section?: OpportunitySectionId) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  selectedCategory,
  cartCount,
  onNavigate,
  onOpenOpportunity,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<
    'weight' | 'performance' | 'opportunity' | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (view: ViewType, category: ProductCategory = 'All') => {
    onNavigate(view, category);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const handleOpportunityClick = (section: OpportunitySectionId = 'explore') => {
    onOpenOpportunity(section);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello Perfect Health Solutions! I am visiting your website and would love to speak with a wellness consultant.'
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-0 px-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? 'max-w-6xl rounded-full bg-[#FCF8EE]/90 backdrop-blur-xl shadow-lg shadow-[#0D4F2C]/10 border border-[#0D4F2C]/12 px-4 sm:px-6 py-2'
              : 'max-w-[1440px] bg-[#FCF8EE]/85 backdrop-blur-md border-b border-[#0D4F2C]/10 px-4 sm:px-8 py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* 1. Brand Trigger */}
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 text-left group shrink-0 cursor-pointer"
            >
              <BrandMark size={scrolled ? 40 : 48} variant="light" />
              <div className="leading-tight">
                <span className="block text-sm sm:text-base font-extrabold tracking-tight text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors whitespace-nowrap">
                  Perfect Health Solutions
                </span>
                {!scrolled && (
                  <span className="hidden sm:block font-mono text-[10px] font-medium text-[#0D4F2C]/75 tracking-wide whitespace-nowrap">
                    Natural Solutions · 0722 353 225
                  </span>
                )}
              </div>
            </button>

            {/* 2–5. Desktop Navigation Bar */}
            <nav
              className="hidden xl:flex items-center gap-0.5 text-[12px] font-semibold text-[#0D4F2C]"
              aria-label="Primary Navigation"
            >
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className={`px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'home'
                    ? 'bg-[#0D4F2C] text-white'
                    : 'hover:bg-[#0D4F2C]/8 text-[#0D4F2C]'
                }`}
              >
                Home
              </button>

              {/* Weight & Vitality Megamenu */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('weight')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) => (prev === 'weight' ? null : 'weight'))
                  }
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    openMenu === 'weight' ||
                    (currentView === 'products' &&
                      (selectedCategory === 'Weight & Metabolism' ||
                        selectedCategory === 'Vitality & Longevity'))
                      ? 'text-[#E3007B] bg-[#E3007B]/8'
                      : 'hover:bg-[#0D4F2C]/8'
                  }`}
                >
                  <span>Weight &amp; Vitality</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {openMenu === 'weight' && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="rounded-2xl bg-white shadow-2xl border border-[#0D4F2C]/12 overflow-hidden">
                      <div className="p-2 space-y-1">
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick('products', 'Weight & Metabolism')
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Trimtone System &amp; Weight Management
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Thermogenic botanicals &amp; lymphatic detox brews
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick('products', 'Vitality & Longevity')
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Vitality &amp; Cellular Rejuvenation
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Superfood adaptogens, CoQ10 &amp; resveratrol blends
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick('products', 'Targeted Organ Care')
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Targeted Organ Care &amp; Detox
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Hepatic liver protection &amp; colon fiber clearance
                          </p>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('nutrition')}
                        className="w-full flex items-center justify-between px-4 py-3 bg-[#0D4F2C] text-white text-xs font-semibold hover:bg-[#093a20] transition-colors cursor-pointer"
                      >
                        <span>Personalized Meal Blueprints</span>
                        <span className="text-[#A2D824]">Explore Diet →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Performance & Health Megamenu */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('performance')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === 'performance' ? null : 'performance'
                    )
                  }
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    openMenu === 'performance' ||
                    (currentView === 'products' &&
                      (selectedCategory === 'Joint & Cognitive Performance' ||
                        selectedCategory === 'Men’s & Women’s Health' ||
                        selectedCategory === 'Pediatric Wellness'))
                      ? 'text-[#E3007B] bg-[#E3007B]/8'
                      : 'hover:bg-[#0D4F2C]/8'
                  }`}
                >
                  <span>Performance &amp; Health</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {openMenu === 'performance' && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="rounded-2xl bg-white shadow-2xl border border-[#0D4F2C]/12 overflow-hidden">
                      <div className="p-2 space-y-1">
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick(
                              'products',
                              'Joint & Cognitive Performance'
                            )
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Cognitive &amp; Joint Focus Care
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Nootropics, curcumin mobility &amp; mineral density
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick('products', 'Men’s & Women’s Health')
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Targeted Male &amp; Female Wellness
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Hormonal rhythm, stamina &amp; reproductive herbs
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleLinkClick('products', 'Pediatric Wellness')
                          }
                          className="w-full text-left p-3 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#0D4F2C]">
                            Pediatric Immunity &amp; Growth Essentials
                          </p>
                          <p className="text-xs text-[#0D4F2C]/70 mt-0.5">
                            Clean elderberry &amp; zinc fruit-pectin gummies
                          </p>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('meditation')}
                        className="w-full flex items-center justify-between px-4 py-3 bg-[#0D4F2C] text-white text-xs font-semibold hover:bg-[#093a20] transition-colors cursor-pointer"
                      >
                        <span>Vagus Nerve &amp; Cortisol Breathwork</span>
                        <span className="text-[#A2D824]">Meditation Lab →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('products', 'Targeted Organ Care')}
                className={`px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'products' &&
                  selectedCategory === 'Targeted Organ Care'
                    ? 'bg-[#E3007B] text-white'
                    : 'hover:bg-[#0D4F2C]/8'
                }`}
              >
                Organ Care
              </button>

              <button
                type="button"
                onClick={() =>
                  handleLinkClick('products', 'Joint & Cognitive Performance')
                }
                className={`px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'products' &&
                  selectedCategory === 'Joint & Cognitive Performance'
                    ? 'bg-[#E3007B] text-white'
                    : 'hover:bg-[#0D4F2C]/8'
                }`}
              >
                Cognitive Care
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('recipes')}
                className={`px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'recipes'
                    ? 'bg-[#0D4F2C] text-white'
                    : 'hover:bg-[#0D4F2C]/8'
                }`}
              >
                Tips &amp; Recipes
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('about')}
                className={`px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'about'
                    ? 'bg-[#0D4F2C] text-white'
                    : 'hover:bg-[#0D4F2C]/8'
                }`}
              >
                About Us
              </button>

              {/* Business Opportunity Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('opportunity')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === 'opportunity' ? null : 'opportunity'
                    )
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    openMenu === 'opportunity' ||
                    currentView === 'opportunity' ||
                    currentView === 'story-admin'
                      ? 'bg-[#0D4F2C] text-white'
                      : 'bg-[#A2D824]/20 text-[#0D4F2C] hover:bg-[#A2D824]/35'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Business Opportunity</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {openMenu === 'opportunity' && (
                  <div className="absolute right-0 top-full pt-2 w-80 z-50">
                    <div className="rounded-2xl bg-white shadow-2xl border border-[#0D4F2C]/12 overflow-hidden">
                      <div className="p-2 space-y-0.5">
                        {OPPORTUNITY_SUB_NAV.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => handleOpportunityClick(sub.id)}
                            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#FCF8EE] transition-colors cursor-pointer"
                          >
                            <p className="text-sm font-bold text-[#0D4F2C]">
                              {sub.label}
                            </p>
                            <p className="text-[11px] text-[#0D4F2C]/65 mt-0.5">
                              {sub.description}
                            </p>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('story-admin')}
                        className="w-full flex items-center justify-between px-4 py-3 bg-[#0D4F2C] text-white text-xs font-semibold hover:bg-[#093a20] transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Settings2 className="w-3.5 h-3.5 text-[#A2D824]" />
                          <span>Manage Success Stories</span>
                        </span>
                        <span className="text-[#A2D824]">Admin →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('business')}
                className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'business'
                    ? 'bg-[#E3007B] text-white'
                    : 'bg-[#E3007B]/10 text-[#E3007B] hover:bg-[#E3007B]/18'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Organ Detox</span>
              </button>
            </nav>

            {/* 6. Right Actions */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCart}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#0D4F2C]/15 text-[#0D4F2C] hover:border-[#E3007B] hover:text-[#E3007B] transition-colors cursor-pointer"
                aria-label={`Open shopping bag (${cartCount} items)`}
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#E3007B] text-white font-mono text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-4 py-2 text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 breathing-glow"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0D4F2C] text-white cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden bg-slate-950/50 backdrop-blur-sm">
          <div className="ml-auto h-full w-full max-w-sm bg-[#FCF8EE] shadow-2xl flex flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#0D4F2C]/12">
                <div className="flex items-center gap-2.5">
                  <BrandMark size={42} variant="light" />
                  <div>
                    <p className="text-sm font-extrabold text-[#0D4F2C]">
                      Perfect Health Solutions
                    </p>
                    <p className="font-mono text-[10px] text-[#0D4F2C]/65">
                      Natural Solutions · 0722 353 225
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full bg-[#0D4F2C]/10 text-[#0D4F2C] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleLinkClick('home')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('products', 'All')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  Full Supplement Store (15 Formulas)
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('business')}
                  className="w-full text-left px-4 py-3 rounded-xl font-bold text-[#E3007B] bg-[#E3007B]/10 cursor-pointer"
                >
                  21-Day Organ Detox Program
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('nutrition')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  Personalized Meal Plans
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('meditation')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  Guided Meditation Lab
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('recipes')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  Healthy Tips &amp; Recipes
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('about')}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-[#0D4F2C] hover:bg-white transition-colors cursor-pointer"
                >
                  About Perfect Health Solutions
                </button>
              </div>

              <div className="pt-2 border-t border-[#0D4F2C]/10">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#E3007B] font-bold mb-2 px-1">
                  Business Opportunity (IBO)
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {OPPORTUNITY_SUB_NAV.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleOpportunityClick(sub.id)}
                      className="text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#0D4F2C] hover:bg-white cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('story-admin')}
                    className="text-left px-3 py-2 rounded-lg text-xs font-bold text-[#0D4F2C] bg-[#A2D824]/20 hover:bg-[#A2D824]/30 cursor-pointer mt-1"
                  >
                    Manage Success Stories (Admin)
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-[#0D4F2C]/10">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#0D4F2C]/60 mb-2 px-1">
                  Quick Store Categories
                </p>
                <div className="grid grid-cols-1 gap-1.5">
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
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleLinkClick('products', cat)}
                      className="text-left px-3 py-2 rounded-lg text-xs font-medium text-[#0D4F2C]/85 hover:bg-white cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3.5 text-sm font-bold shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp · 0722 353 225</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
