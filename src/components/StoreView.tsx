import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { ProductCategory, SupplementProduct } from '../types/wellness';
import { PRODUCT_CATEGORIES, SUPPLEMENT_PRODUCTS } from '../data/products';

interface StoreViewProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  onViewProduct: (product: SupplementProduct) => void;
  onAddToCart: (product: SupplementProduct) => void;
}

export const StoreView: React.FC<StoreViewProps> = ({
  selectedCategory,
  onSelectCategory,
  onViewProduct,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return SUPPLEMENT_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.bioIngredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header Banner */}
      <div className="rounded-3xl bg-[#0D4F2C] text-white p-7 sm:p-10 mb-8 shadow-xl flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#A2D824]">
            <ShieldCheck className="w-4 h-4" />
            <span>Certified Botanical Dispensary · 15 Targeted Formulas</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight [text-wrap:balance]">
            Clinical Organic Supplement Store
          </h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            Every formula is third-party lab verified and dispatched directly across Kenya, Nigeria, Cameroon, Ghana, Zimbabwe, Zambia, and Uganda. Add items to your bag to confirm availability and delivery directly with Perfect Health Solutions on WhatsApp.
          </p>
        </div>

        {/* Live Store Search */}
        <div className="w-full lg:w-80 shrink-0">
          <label htmlFor="store-search" className="sr-only">
            Search supplements or ingredients
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="store-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formula or ingredient..."
              className="w-full rounded-full bg-white/12 border border-white/20 pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#A2D824]"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {PRODUCT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#E3007B] text-white shadow-md'
                  : 'bg-white border border-[#0D4F2C]/12 text-[#0D4F2C] hover:border-[#E3007B]/50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Result Count */}
      <div className="flex items-center justify-between mb-6 text-xs font-mono text-[#0D4F2C]/70">
        <span>
          Showing <strong className="text-[#0D4F2C] tabular-nums">{filteredProducts.length}</strong> of{' '}
          <span className="tabular-nums">{SUPPLEMENT_PRODUCTS.length}</span> organic formulas
        </span>
        <span>Delivery &amp; Order Confirmation via WhatsApp</span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#0D4F2C]/10 p-12 text-center space-y-3">
          <p className="text-lg font-bold text-[#0D4F2C]">
            No formulas matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-[#0D4F2C]/70">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('All');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0D4F2C] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bunny-card rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              {/* Clickable Card Top */}
              <div
                onClick={() => onViewProduct(product)}
                className="cursor-pointer flex-1 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#FCF8EE] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 font-mono text-[10px] font-bold text-[#0D4F2C] shadow-sm">
                    {product.category}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#0D4F2C]/90 text-[#A2D824] px-2.5 py-1 font-mono text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{product.badgeText}</span>
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0D4F2C] group-hover:text-[#E3007B] transition-colors">
                      {product.name}
                    </h2>
                    <p className="font-mono text-[11px] font-semibold text-[#E3007B] mt-1">
                      {product.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-2.5 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <p className="font-mono text-[11px] text-[#0D4F2C]/60 pt-2">
                    Confirmed on WhatsApp · Lab Verified
                  </p>
                </div>
              </div>

              {/* Card Action Bar */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onViewProduct(product)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0D4F2C]/20 hover:border-[#0D4F2C] text-[#0D4F2C] px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-4 py-2.5 text-xs font-bold transition-colors shadow-sm cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
