import React from 'react';
import { FileCheck2, MessageCircle } from 'lucide-react';
import { SafetyStandardId } from '../types/wellness';
import { CERTIFICATIONS, buildWhatsAppUrl } from '../data/programsAndContent';

const CERTIFICATION_LOGOS: Record<SafetyStandardId, string[]> = {
  FDA: ['/assets/aistudio/image_6a13430e.png'],
  ISO22000: ['/assets/aistudio/image_81c994a8.png'],
  GMP: ['/assets/aistudio/image_0264f159.png'],
  HACCP: ['/assets/aistudio/image_4fa8ccb6.png'],
  NSF: ['/assets/aistudio/image_057c64b8.png'],
  HALAL_KOSHER: [
    '/assets/aistudio/image_60ed11d7.png',
    '/assets/aistudio/image_2119e76c.png',
  ],
};

export const CertificationsSection: React.FC = () => {
  const coaUrl = buildWhatsAppUrl(
    'Hello Perfect Health Solutions! Could you please share the laboratory Certificates of Analysis (COA) for your organic botanical formulas?'
  );

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
            Clinical Safety &amp; Pure Sourcing
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D4F2C] mt-2 [text-wrap:balance]">
            Clinical Certifications &amp; Manufacturing Standards
          </h2>
          <p className="text-sm sm:text-base text-[#0D4F2C]/75 mt-3 leading-relaxed">
            Every batch distributed across our pan-African hubs undergoes independent purity, heavy-metal, and potency verification before reaching your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => {
            const logos = CERTIFICATION_LOGOS[cert.id];
            const isDual = logos.length > 1;

            return (
              <div
                key={cert.id}
                className="bunny-card rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {/* Official Certification Seal Logo(s) */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {logos.map((logoSrc, idx) => (
                      <div
                        key={logoSrc}
                        className={`${
                          isDual ? 'w-12 h-12' : 'w-16 h-16'
                        } rounded-xl bg-white p-1 border border-[#0D4F2C]/10 flex items-center justify-center shadow-xs overflow-hidden`}
                      >
                        <img
                          src={logoSrc}
                          alt={`${cert.title} seal ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0D4F2C]">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-[#E3007B] mt-0.5">
                      {cert.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 leading-relaxed">
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom COA Verification Banner */}
        <div className="mt-8 rounded-2xl bg-white border border-[#0D4F2C]/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0D4F2C]/8 text-[#0D4F2C] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0D4F2C]">
                Verify Batch Lab Certificates of Analysis (COA)
              </h3>
              <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-1 max-w-2xl">
                Need independent safety verification for a healthcare practitioner or personal peace of mind? Request any current batch COA directly from the Perfect Health Solutions wellness desk.
              </p>
            </div>
          </div>
          <a
            href={coaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-6 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#A2D824]" />
            <span>Request COA on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
