import React from 'react';
import {
  CheckCircle2,
  Leaf,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { SupplementProduct } from '../types/wellness';
import { CERTIFICATIONS, buildWhatsAppUrl } from '../data/programsAndContent';

interface ProductDetailModalProps {
  product: SupplementProduct | null;
  onClose: () => void;
  onAddToCartAndOpenDrawer: (product: SupplementProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCartAndOpenDrawer,
}) => {
  if (!product) return null;

  const instantWhatsAppUrl = buildWhatsAppUrl(
    `Hello Perfect Health Solutions! I would like to order *${product.name}* (${product.category}) and confirm delivery in my city.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FCF8EE] shadow-2xl border border-[#0D4F2C]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-[#0D4F2C]/12 text-[#0D4F2C] hover:text-[#E3007B] cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Image & Safety Standards */}
          <div className="lg:col-span-5 bg-white p-6 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#0D4F2C]/10">
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#FCF8EE]">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#E3007B] font-bold">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0D4F2C] text-[#A2D824] px-3 py-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{product.badgeText}</span>
                </span>
              </div>
            </div>

            {/* All 6 Safety Standard Badges */}
            <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0D4F2C]">
                <ShieldCheck className="w-4 h-4 text-[#0D4F2C]" />
                <span>Verified Quality &amp; Safety Standards</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert.id}
                    className="rounded-md bg-white border border-[#0D4F2C]/12 px-2 py-1 font-mono text-[10px] font-bold text-[#0D4F2C]"
                  >
                    {cert.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Clinical Info & Actions */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3007B]">
                {product.subcategory}
              </p>
              <h2
                id="modal-product-title"
                className="text-2xl sm:text-3xl font-extrabold text-[#0D4F2C] mt-1"
              >
                {product.name}
              </h2>
              <p className="text-sm font-semibold text-[#0D4F2C]/80 mt-1">
                {product.tagline}
              </p>
              <p className="text-sm text-[#0D4F2C]/75 mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Somatic Benefits */}
            <div className="space-y-2.5">
              <h3 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D4F2C]">
                <Sparkles className="w-3.5 h-3.5 text-[#E3007B]" />
                <span>Somatic &amp; Cellular Benefits</span>
              </h3>
              <ul className="space-y-2">
                {product.somaticBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D4F2C]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0D4F2C] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Active Bio-Ingredients */}
            <div className="space-y-2.5">
              <h3 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0D4F2C]">
                <Leaf className="w-3.5 h-3.5 text-[#0D4F2C]" />
                <span>Active Bio-Ingredients</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.bioIngredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full bg-white border border-[#0D4F2C]/15 px-3 py-1 text-xs font-medium text-[#0D4F2C]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Usage Strategy */}
            <div className="rounded-2xl bg-[#0D4F2C] text-white p-4 space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A2D824]">
                Recommended Usage Strategy
              </p>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {product.usageStrategy}
              </p>
            </div>

            {/* Modal Purchase Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddToCartAndOpenDrawer(product)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-5 py-3.5 text-xs sm:text-sm font-bold transition-colors shadow-lg cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <a
                href={instantWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-5 py-3.5 text-xs sm:text-sm font-bold transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Order</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
