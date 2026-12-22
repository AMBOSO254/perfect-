import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  HeartPulse,
  Leaf,
  MessageCircle,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { HealthProtocol, SupplementProduct } from '../types/wellness';
import { HEALTH_PROTOCOLS, buildWhatsAppUrl } from '../data/programsAndContent';
import { SUPPLEMENT_PRODUCTS } from '../data/products';

interface RecipesViewProps {
  onViewProduct: (product: SupplementProduct) => void;
  onAddToCart: (product: SupplementProduct) => void;
}

const PROTOCOL_CATEGORIES = [
  'All',
  'Weight & Metabolism',
  'Fatigue & Adrenals',
  'Gut & Liver Detox',
  'Cognitive & Stress',
  'Joint & Anti-Inflammatory',
  'Hormonal & Vitality',
] as const;

type ProtocolTab = (typeof PROTOCOL_CATEGORIES)[number];

export const RecipesView: React.FC<RecipesViewProps> = ({
  onViewProduct,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<ProtocolTab>('All');
  const [expandedId, setExpandedId] = useState<string>('weight-metabolism');

  const filteredProtocols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HEALTH_PROTOCOLS.filter((protocol) => {
      const matchesTab =
        activeTab === 'All' || protocol.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;

      return (
        protocol.category.toLowerCase().includes(q) ||
        protocol.issueTitle.toLowerCase().includes(q) ||
        protocol.subtitle.toLowerCase().includes(q) ||
        protocol.rootCause.toLowerCase().includes(q) ||
        protocol.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        protocol.recommendedFoods.some(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.whyItHelps.toLowerCase().includes(q)
        ) ||
        protocol.recipe.name.toLowerCase().includes(q) ||
        protocol.recipe.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [activeTab, searchQuery]);

  const getProductById = (id: string) =>
    SUPPLEMENT_PRODUCTS.find((p) => p.id === id);

  const toggleProtocol = (protocol: HealthProtocol) => {
    setExpandedId((prev) => (prev === protocol.id ? '' : protocol.id));
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header Banner */}
      <div className="rounded-3xl bg-[#0D4F2C] text-white p-7 sm:p-10 mb-8 shadow-xl flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#A2D824]">
            <Utensils className="w-4 h-4" />
            <span>Clinical Food-As-Medicine Hub</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight [text-wrap:balance]">
            Healthy Tips, Condition Protocols &amp; Botanical Recipes
          </h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            Search any symptom, whole food, or health concern below to uncover root-cause insights, therapeutic smoothie elixirs, daily habits, and paired organic supplements.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full lg:w-96 shrink-0">
          <label htmlFor="recipes-search" className="sr-only">
            Search symptoms, foods, or recipes
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="recipes-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bloating, fatigue, ginger, recipe..."
              className="w-full rounded-full bg-white/12 border border-white/20 pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#A2D824]"
            />
          </div>
        </div>
      </div>

      {/* 6 Condition Category Tabs (+ All) */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {PROTOCOL_CATEGORIES.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                if (tab !== 'All') {
                  const found = HEALTH_PROTOCOLS.find((p) => p.category === tab);
                  if (found) setExpandedId(found.id);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#E3007B] text-white shadow-md'
                  : 'bg-white border border-[#0D4F2C]/12 text-[#0D4F2C] hover:border-[#E3007B]/50'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Expandable Accordion Protocol Cards */}
      {filteredProtocols.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#0D4F2C]/10 p-12 text-center space-y-3">
          <p className="text-lg font-bold text-[#0D4F2C]">
            No health protocols matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-[#0D4F2C]/70">
            Try another keyword or ask our wellness team directly on WhatsApp for tailored guidance.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveTab('All');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0D4F2C] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            Show All 6 Protocols
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredProtocols.map((protocol) => {
            const isOpen = expandedId === protocol.id;
            const pairedProducts = protocol.recommendedProductIds
              .map(getProductById)
              .filter((p): p is SupplementProduct => Boolean(p));

            return (
              <div
                key={protocol.id}
                className="rounded-3xl bg-white border border-[#0D4F2C]/12 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleProtocol(protocol)}
                  aria-expanded={isOpen}
                  className="w-full p-6 sm:p-8 flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FCF8EE]/60 transition-colors"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                      {protocol.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0D4F2C]">
                      {protocol.issueTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#0D4F2C]/70">
                      {protocol.subtitle}
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/15 text-[#0D4F2C] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {/* Expanded Protocol Content */}
                {isOpen && (
                  <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[#0D4F2C]/10 space-y-8">
                    {/* 1. Common Symptoms + Root Cause */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
                      <div className="lg:col-span-6 space-y-2.5">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D4F2C]">
                          Common Warning Signals
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {protocol.symptoms.map((sym) => (
                            <span
                              key={sym}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/12 px-3 py-1.5 text-xs font-medium text-[#0D4F2C]"
                            >
                              <HeartPulse className="w-3.5 h-3.5 text-[#E3007B] shrink-0" />
                              <span>{sym}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6 rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-5 space-y-1.5">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                          Biological Root Cause
                        </p>
                        <p className="text-xs sm:text-sm text-[#0D4F2C]/85 leading-relaxed">
                          {protocol.rootCause}
                        </p>
                      </div>
                    </div>

                    {/* 2. 4 Recommended Foods / Fruits / Herbs */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-[#0D4F2C]" />
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0D4F2C]">
                          4 Therapeutic Foods, Fruits &amp; Herbs
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {protocol.recommendedFoods.map((food) => (
                          <div
                            key={food.name}
                            className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4 space-y-1.5"
                          >
                            <span className="font-mono text-[10px] font-bold uppercase text-[#E3007B]">
                              {food.category}
                            </span>
                            <p className="text-sm font-bold text-[#0D4F2C]">
                              {food.name}
                            </p>
                            <p className="text-xs text-[#0D4F2C]/75 leading-relaxed">
                              {food.whyItHelps}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. Clinical Smoothie / Elixir Recipe + 3 Daily Habits */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-7 rounded-2xl bg-[#0D4F2C] text-white p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A2D824]">
                              Clinical Elixir Recipe
                            </span>
                            <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                              {protocol.recipe.name}
                            </h3>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 font-mono text-xs">
                            <Clock className="w-3.5 h-3.5 text-[#A2D824]" />
                            <span>{protocol.recipe.prepTime}</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-bold uppercase text-[#A2D824]">
                              Ingredients
                            </p>
                            <ul className="space-y-1.5 text-xs text-white/90">
                              {protocol.recipe.ingredients.map((ing) => (
                                <li key={ing} className="flex items-start gap-2">
                                  <span className="text-[#A2D824]">•</span>
                                  <span>{ing}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-bold uppercase text-[#A2D824]">
                              Preparation Steps
                            </p>
                            <ol className="space-y-1.5 text-xs text-white/90">
                              {protocol.recipe.steps.map((step, i) => (
                                <li key={step} className="flex items-start gap-2">
                                  <span className="font-mono font-bold text-[#A2D824] tabular-nums">
                                    {i + 1}.
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>

                        <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 text-xs text-white/90">
                          <strong className="text-[#A2D824]">Clinical Benefit: </strong>
                          {protocol.recipe.clinicalBenefit}
                        </div>
                      </div>

                      {/* 3 Daily Lifestyle Habits */}
                      <div className="lg:col-span-5 rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-6 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-[#E3007B]" />
                            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0D4F2C]">
                              3 Daily Lifestyle Habits
                            </h3>
                          </div>
                          <ul className="space-y-3">
                            {protocol.lifestyleHabits.map((habit) => (
                              <li
                                key={habit}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D4F2C]/85 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#0D4F2C] shrink-0 mt-0.5" />
                                <span>{habit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href={buildWhatsAppUrl(
                            `Hello Perfect Health Solutions! I am reading your "${protocol.category}" protocol (${protocol.issueTitle}) and would like personalized recommendations.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-4 py-3 text-xs font-bold transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Ask a Specialist About This Protocol</span>
                        </a>
                      </div>
                    </div>

                    {/* 4. Recommended Organic Supplements */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0D4F2C]">
                        Recommended Organic Supplements for This Protocol
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {pairedProducts.map((product) => (
                          <div
                            key={product.id}
                            className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-4 flex flex-col justify-between gap-4"
                          >
                            <div className="flex items-center gap-3.5">
                              <img
                                src={product.image}
                                alt={product.name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-16 rounded-xl object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-mono text-[10px] font-bold text-[#E3007B] truncate">
                                  {product.category}
                                </p>
                                <h4 className="text-sm font-extrabold text-[#0D4F2C] truncate">
                                  {product.name}
                                </h4>
                                <p className="text-xs text-[#0D4F2C]/70 line-clamp-2 mt-0.5">
                                  {product.tagline}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onAddToCart(product)}
                                className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-3 py-2 text-[11px] font-bold transition-colors cursor-pointer"
                              >
                                <ShoppingBag className="w-3 h-3" />
                                <span>Add to Cart</span>
                                <Plus className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onViewProduct(product)}
                                className="inline-flex items-center justify-center gap-1 rounded-full border border-[#0D4F2C]/20 hover:border-[#0D4F2C] text-[#0D4F2C] px-3 py-2 text-[11px] font-bold transition-colors cursor-pointer"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Details</span>
                              </button>
                              <a
                                href={buildWhatsAppUrl(
                                  `Hello Perfect Health Solutions! I saw ${product.name} recommended for "${protocol.category}" and would like to order or ask a question.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1 rounded-full bg-[#075E54] hover:bg-[#064c44] text-white px-3 py-2 text-[11px] font-bold transition-colors"
                              >
                                <MessageCircle className="w-3 h-3" />
                                <span>Ask Us</span>
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
