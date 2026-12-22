import React, { useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem } from '../types/wellness';
import { buildWhatsAppUrl } from '../data/programsAndContent';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onGoToStore: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onGoToStore,
}) => {
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const buildOrderMessage = () => {
    const lines = [
      'Hello Perfect Health Solutions! I would like to place an order:',
      '',
      '*Selected Organic Formulas:*',
      ...items.map(
        (item, index) =>
          `${index + 1}. ${item.product.name} (${item.product.category}) × ${item.quantity}`
      ),
      '',
      `Total Items: ${totalUnits}`,
    ];

    if (fullName.trim() || city.trim() || notes.trim()) {
      lines.push('', '*Delivery Details:*');
      if (fullName.trim()) lines.push(`Name: ${fullName.trim()}`);
      if (city.trim()) lines.push(`City / Location: ${city.trim()}`);
      if (notes.trim()) lines.push(`Phone / Notes: ${notes.trim()}`);
    }

    lines.push('', 'Please confirm availability and delivery timeline. Thank you!');
    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FCF8EE] shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#0D4F2C]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#0D4F2C] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#0D4F2C]">
                Your Wellness Bag
              </h2>
              <p className="font-mono text-[11px] text-[#0D4F2C]/65 tabular-nums">
                {totalUnits} {totalUnits === 1 ? 'formula' : 'formulas'} selected · Confirmed on WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-semibold text-[#E3007B] hover:underline px-2 py-1 cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-[#0D4F2C]/8 text-[#0D4F2C] hover:text-[#E3007B] cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#0D4F2C]/10 p-8 text-center space-y-4 my-8">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#0D4F2C]/8 text-[#0D4F2C] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-[#0D4F2C]">
                  Your wellness bag is empty
                </p>
                <p className="text-xs text-[#0D4F2C]/70">
                  Browse our 15 organic formulas to build your personalized wellness kit.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToStore();
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#E3007B] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
              >
                Browse Supplement Store
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="rounded-2xl bg-white border border-[#0D4F2C]/10 p-3.5 flex items-center gap-3.5 shadow-sm"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#FCF8EE]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#0D4F2C] truncate">
                        {product.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#E3007B] truncate">
                        {product.category}
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="w-7 h-7 rounded-full border border-[#0D4F2C]/15 flex items-center justify-center text-[#0D4F2C] hover:bg-[#FCF8EE] cursor-pointer"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold text-[#0D4F2C] w-5 text-center tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="w-7 h-7 rounded-full border border-[#0D4F2C]/15 flex items-center justify-center text-[#0D4F2C] hover:bg-[#FCF8EE] cursor-pointer"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      className="p-2 text-[#0D4F2C]/45 hover:text-[#E3007B] transition-colors cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Optional Delivery Form */}
              <div className="rounded-2xl bg-white border border-[#0D4F2C]/10 p-4 space-y-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]">
                  Optional Delivery Information
                </p>
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#0D4F2C]/15 bg-[#FCF8EE]/60 px-3.5 py-2.5 text-xs text-[#0D4F2C] placeholder:text-[#0D4F2C]/50 focus:outline-none focus:ring-2 focus:ring-[#E3007B]"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Delivery Location (e.g. Nairobi, Lagos, Accra)"
                    className="w-full rounded-xl border border-[#0D4F2C]/15 bg-[#FCF8EE]/60 px-3.5 py-2.5 text-xs text-[#0D4F2C] placeholder:text-[#0D4F2C]/50 focus:outline-none focus:ring-2 focus:ring-[#E3007B]"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Phone / Special Instructions"
                    className="w-full rounded-xl border border-[#0D4F2C]/15 bg-[#FCF8EE]/60 px-3.5 py-2.5 text-xs text-[#0D4F2C] placeholder:text-[#0D4F2C]/50 focus:outline-none focus:ring-2 focus:ring-[#E3007B] resize-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#0D4F2C]/10 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#0D4F2C]/75">
              <span>Order Total &amp; Courier Dispatch</span>
              <span className="font-mono font-bold text-[#0D4F2C]">
                Confirmed on WhatsApp
              </span>
            </div>
            <a
              href={buildOrderMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-5 py-3.5 text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
