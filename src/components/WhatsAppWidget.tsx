import React, { useEffect, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/programsAndContent';
import { LOGO_IMAGE_PATH } from './BrandMark';

const SUPPORT_TOPICS = [
  'H. pylori',
  'Gastritis or ulcers',
  'Acid reflux',
  'Bloating or constipation',
  'Digestive health',
  'General wellness',
  'Natural health support',
];

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('Digestive health');
  const [hasUnread, setHasUnread] = useState(true);

  useEffect(() => {
    const alreadyOpened = sessionStorage.getItem('phs_wa_auto_opened');
    if (alreadyOpened) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem('phs_wa_auto_opened', '1');
    }, 3500);

    return () => window.clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
    setHasUnread(false);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello Perfect Health Solutions! I need natural wellness guidance regarding: ${selectedTopic}.`
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Realistic WhatsApp-styled Chat Card */}
      {isOpen && (
        <div
          className="w-[310px] sm:w-[340px] rounded-2xl bg-white shadow-2xl border border-[#0D4F2C]/15 overflow-hidden"
          role="dialog"
          aria-label="WhatsApp Support with Perfect Health Solutions"
        >
          {/* WhatsApp Header */}
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                <img
                  src={LOGO_IMAGE_PATH}
                  alt="Perfect Health Solutions"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-full"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#A2D824] border-2 border-[#075E54]" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Perfect Health Solutions
                </p>
                <p className="text-[11px] text-white/80">
                  0722 353 225 · Natural Wellness Desk
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/15 text-white/85 cursor-pointer"
              aria-label="Close WhatsApp support card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Canvas */}
          <div className="bg-[#efeae2] p-4 space-y-3">
            <div className="rounded-xl rounded-tl-none bg-white p-3 shadow-sm text-xs text-slate-800 space-y-1.5">
              <p className="font-semibold text-[#075E54]">
                Karibu! How can we support your overall wellness naturally today?
              </p>
              <p className="text-slate-600 leading-relaxed">
                Tap a health focus below to prefill your private WhatsApp message:
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SUPPORT_TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#075E54] text-white shadow-sm'
                        : 'bg-white text-[#0D4F2C] border border-[#0D4F2C]/15 hover:border-[#25D366]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start Chat Action */}
          <div className="p-3 bg-white border-t border-slate-100">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Start Chat · {selectedTopic}</span>
            </a>
          </div>
        </div>
      )}

      {/* Circular Green Launcher */}
      <button
        type="button"
        onClick={handleToggle}
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        aria-label="Open WhatsApp chat with Perfect Health Solutions"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}

        {!isOpen && hasUnread && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E3007B] text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-md tabular-nums">
            1
          </span>
        )}
      </button>
    </div>
  );
};
