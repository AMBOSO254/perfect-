import React from 'react';

interface IndustryApprovalItem {
  name: string;
  subtitle: string;
  badgeImage: string;
}

const INDUSTRY_APPROVALS: IndustryApprovalItem[] = [
  {
    name: 'FDA Approved',
    subtitle: 'Food & Drug Administration',
    badgeImage: '/assets/aistudio/image_6a13430e.png',
  },
  {
    name: 'GMP Certified',
    subtitle: 'Good Manufacturing Practice',
    badgeImage: '/assets/aistudio/image_0264f159.png',
  },
  {
    name: 'NSF Certified',
    subtitle: 'Independently Tested & Verified',
    badgeImage: '/assets/aistudio/image_057c64b8.png',
  },
  {
    name: 'ISO 9001 Certified',
    subtitle: 'International Quality Management',
    badgeImage: '/assets/aistudio/image_81c994a8.png',
  },
  {
    name: 'HACCP Certified',
    subtitle: 'Food Safety Critical Control',
    badgeImage: '/assets/aistudio/image_4fa8ccb6.png',
  },
  {
    name: 'Halal Certified',
    subtitle: 'Certified Pure Botanical Sourcing',
    badgeImage: '/assets/aistudio/image_60ed11d7.png',
  },
  {
    name: 'Kosher Certified',
    subtitle: 'Strict Purity & Ethical Standards',
    badgeImage: '/assets/aistudio/image_2119e76c.png',
  },
];

export const TechPartnersMarquee: React.FC = () => {
  const repeated = [...INDUSTRY_APPROVALS, ...INDUSTRY_APPROVALS];

  return (
    <section className="py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E3007B]">
            Global Quality &amp; Regulatory Assurance
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#0D4F2C] mt-0.5">
            Industry Approvals &amp; International Safety Standards
          </h2>
        </div>
        <span className="font-mono text-xs text-[#0D4F2C]/70">
          7 Certified Standards · Batch Verified
        </span>
      </div>

      <div className="relative marquee-wrapper overflow-hidden py-2">
        {/* Gradient Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
          style={{
            background: 'linear-gradient(to right, #FCF8EE 0%, rgba(252,248,238,0) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
          style={{
            background: 'linear-gradient(to left, #FCF8EE 0%, rgba(252,248,238,0) 100%)',
          }}
        />

        <div className="marquee-track gap-5">
          {repeated.map((approval, index) => (
            <div
              key={`${approval.name}-${index}`}
              className="flex items-center gap-4 rounded-2xl bg-white border border-[#0D4F2C]/10 px-5 py-3 shadow-sm shrink-0"
            >
              <div className="w-14 h-14 rounded-xl bg-white p-1 border border-[#0D4F2C]/8 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={approval.badgeImage}
                  alt={approval.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#0D4F2C] whitespace-nowrap">
                    {approval.name}
                  </span>
                  <span className="rounded-full bg-[#A2D824]/25 text-[#0D4F2C] font-mono text-[10px] font-bold px-2 py-0.5 whitespace-nowrap">
                    Approved
                  </span>
                </div>
                <p className="text-xs text-[#0D4F2C]/65 whitespace-nowrap mt-0.5">
                  {approval.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
