import React, { useState } from 'react';
import wellnessEntrepreneurImg from '../assets/images/avatar_wellness_entrepreneur_1797795341044.jpg';
import iboOwnerImg from '../assets/images/avatar_ibo_owner_1797795340050.jpg';
import incomeGrowthImg from '../assets/images/avatar_income_growth_1797795343302.jpg';
import digitalMarketingImg from '../assets/images/avatar_digital_marketing_1797795342314.jpg';
import leadershipSkillsImg from '../assets/images/avatar_leadership_skills_1797795342593.jpg';
import becomeIboGroupImg from '../assets/images/avatar_become_ibo_hero_1797795342644.jpg';
import { OpportunityPillar } from '../data/businessOpportunity';

export const BECOME_IBO_GROUP_AVATAR = becomeIboGroupImg;

const PILLAR_IMAGE_MAP: Partial<Record<OpportunityPillar['iconKey'], string>> = {
  heart: wellnessEntrepreneurImg,
  briefcase: iboOwnerImg,
  trending: incomeGrowthImg,
  megaphone: digitalMarketingImg,
  award: leadershipSkillsImg,
};

const MentorshipAvatar3D: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    className="w-full h-full"
    role="img"
    aria-label="3D avatar representing mentorship and structured training"
  >
    <defs>
      <radialGradient id="bg-mentor" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#F5ECD7" />
      </radialGradient>
      <radialGradient id="skin-a" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#9C6543" />
        <stop offset="70%" stopColor="#6D4127" />
        <stop offset="100%" stopColor="#4F2E1A" />
      </radialGradient>
      <radialGradient id="skin-b" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#B87E57" />
        <stop offset="70%" stopColor="#855233" />
        <stop offset="100%" stopColor="#5C3620" />
      </radialGradient>
      <linearGradient id="coat-green" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1B7A47" />
        <stop offset="55%" stopColor="#0D4F2C" />
        <stop offset="100%" stopColor="#07311B" />
      </linearGradient>
      <linearGradient id="coat-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E6CE6C" />
        <stop offset="60%" stopColor="#CBB049" />
        <stop offset="100%" stopColor="#9B812B" />
      </linearGradient>
      <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C8F060" />
        <stop offset="50%" stopColor="#A2D824" />
        <stop offset="100%" stopColor="#6E9E0E" />
      </linearGradient>
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0D4F2C" floodOpacity="0.16" />
      </filter>
    </defs>
    <rect width="240" height="240" fill="url(#bg-mentor)" />
    {/* Floor Contact Shadows */}
    <ellipse cx="120" cy="208" rx="76" ry="11" fill="#0D4F2C" opacity="0.12" />
    {/* Pedestal */}
    <rect x="44" y="194" width="152" height="14" rx="7" fill="#EFE4CC" />

    {/* Learner Avatar (Right) */}
    <g filter="url(#soft-shadow)">
      <path d="M126 196 C126 154 142 138 164 138 C186 138 200 154 200 196 Z" fill="url(#coat-gold)" />
      <ellipse cx="163" cy="144" rx="12" ry="9" fill="#FFFDF7" />
      <circle cx="163" cy="108" r="26" fill="url(#skin-b)" />
      <path d="M137 104 C138 78 188 76 189 104 C182 90 144 90 137 104 Z" fill="#231712" />
      <circle cx="155" cy="109" r="2.4" fill="#1F1612" />
      <circle cx="171" cy="109" r="2.4" fill="#1F1612" />
      <path d="M156 120 Q163 126 170 120" stroke="#422111" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* Notebook */}
      <rect x="134" y="158" width="34" height="28" rx="5" fill="#FFFDF7" stroke="#0D4F2C" strokeWidth="2.5" />
      <line x1="141" y1="167" x2="161" y2="167" stroke="#0D4F2C" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="141" y1="175" x2="156" y2="175" stroke="#A2D824" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Mentor Avatar (Left) */}
    <g filter="url(#soft-shadow)">
      <path d="M40 196 C40 146 60 128 88 128 C116 128 136 146 136 196 Z" fill="url(#coat-green)" />
      <path d="M77 128 L88 152 L99 128 Z" fill="#FCF8EE" />
      <circle cx="88" cy="96" r="29" fill="url(#skin-a)" />
      {/* Hair */}
      <circle cx="88" cy="70" r="14" fill="#1E1410" />
      <path d="M60 92 C60 66 116 66 116 92 C108 77 68 77 60 92 Z" fill="#1E1410" />
      <circle cx="79" cy="96" r="2.6" fill="#1A120E" />
      <circle cx="97" cy="96" r="2.6" fill="#1A120E" />
      <path d="M80 109 Q88 116 96 109" stroke="#FFF8EF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="100" r="3" fill="#CBB049" />
      <circle cx="116" cy="100" r="3" fill="#CBB049" />
      {/* Guiding hand */}
      <circle cx="127" cy="154" r="8" fill="url(#skin-a)" />
    </g>

    {/* Sculpted 3D Guidance Shield Floating Above */}
    <g transform="translate(116, 26)" filter="url(#soft-shadow)">
      <path d="M26 2 L50 11 L47 32 C45 45 36 53 26 58 C16 53 7 45 5 32 L2 11 Z" fill="url(#shield-grad)" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M16 29 L23 36 L37 21" stroke="#0D4F2C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </svg>
);

const CustomerNetworkAvatar3D: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    className="w-full h-full"
    role="img"
    aria-label="3D avatar representing building a customer network"
  >
    <defs>
      <radialGradient id="bg-net" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#F5ECD7" />
      </radialGradient>
      <radialGradient id="net-skin-1" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#A66D48" />
        <stop offset="72%" stopColor="#75452A" />
        <stop offset="100%" stopColor="#4F2C18" />
      </radialGradient>
      <radialGradient id="net-skin-2" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#C48960" />
        <stop offset="72%" stopColor="#8D5636" />
        <stop offset="100%" stopColor="#613720" />
      </radialGradient>
      <radialGradient id="net-skin-3" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#875234" />
        <stop offset="72%" stopColor="#5C341F" />
        <stop offset="100%" stopColor="#3B1E11" />
      </radialGradient>
      <linearGradient id="net-magenta" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F243A0" />
        <stop offset="60%" stopColor="#C70B70" />
        <stop offset="100%" stopColor="#8A054D" />
      </linearGradient>
      <linearGradient id="net-green" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#208550" />
        <stop offset="60%" stopColor="#0D4F2C" />
        <stop offset="100%" stopColor="#07311B" />
      </linearGradient>
      <linearGradient id="net-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EBDA85" />
        <stop offset="60%" stopColor="#CBB049" />
        <stop offset="100%" stopColor="#947B24" />
      </linearGradient>
      <filter id="net-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#0D4F2C" floodOpacity="0.16" />
      </filter>
    </defs>
    <rect width="240" height="240" fill="url(#bg-net)" />

    {/* Connecting Arcs */}
    <path d="M58 92 Q120 34 182 92" fill="none" stroke="#A2D824" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
    <ellipse cx="120" cy="208" rx="84" ry="11" fill="#0D4F2C" opacity="0.12" />
    <rect x="34" y="194" width="172" height="14" rx="7" fill="#EFE4CC" />

    {/* Left Client */}
    <g filter="url(#net-shadow)">
      <path d="M26 196 C26 158 39 144 58 144 C77 144 90 158 90 196 Z" fill="url(#net-gold)" />
      <circle cx="58" cy="118" r="22" fill="url(#net-skin-2)" />
      <path d="M36 114 C36 92 80 92 80 114 C72 103 44 103 36 114 Z" fill="#1F1410" />
      <circle cx="51" cy="119" r="2.1" fill="#1A120E" />
      <circle cx="65" cy="119" r="2.1" fill="#1A120E" />
      <path d="M52 128 Q58 133 64 128" stroke="#422111" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </g>

    {/* Right Client */}
    <g filter="url(#net-shadow)">
      <path d="M150 196 C150 158 163 144 182 144 C201 144 214 158 214 196 Z" fill="url(#net-magenta)" />
      <circle cx="182" cy="118" r="22" fill="url(#net-skin-3)" />
      <circle cx="182" cy="96" r="10" fill="#1B120E" />
      <path d="M160 114 C160 92 204 92 204 114 C196 103 168 103 160 114 Z" fill="#1B120E" />
      <circle cx="175" cy="119" r="2.1" fill="#140D0A" />
      <circle cx="189" cy="119" r="2.1" fill="#140D0A" />
      <path d="M176 128 Q182 133 188 128" stroke="#FFF4EA" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </g>

    {/* Center Hub Avatar */}
    <g filter="url(#net-shadow)">
      <path d="M78 196 C78 144 96 126 120 126 C144 126 162 144 162 196 Z" fill="url(#net-green)" />
      <path d="M108 126 L120 148 L132 126 Z" fill="#FCF8EE" />
      <circle cx="120" cy="94" r="28" fill="url(#net-skin-1)" />
      <path d="M92 89 C92 60 148 60 148 89 C139 74 101 74 92 89 Z" fill="#211612" />
      <circle cx="111" cy="94" r="2.5" fill="#1A120E" />
      <circle cx="129" cy="94" r="2.5" fill="#1A120E" />
      <path d="M111 106 Q120 114 129 106" stroke="#FFF8EF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </g>

    {/* Floating Heart/Trust Node */}
    <g transform="translate(103, 28)" filter="url(#net-shadow)">
      <circle cx="17" cy="17" r="17" fill="#FFFFFF" />
      <path d="M17 25 C17 25 8 19.5 8 13.5 C8 10.5 10.5 8.5 13 8.5 C14.8 8.5 16.2 9.5 17 10.8 C17.8 9.5 19.2 8.5 21 8.5 C23.5 8.5 26 10.5 26 13.5 C26 19.5 17 25 17 25 Z" fill="#E3007B" />
    </g>
  </svg>
);

const FinancialIndependenceAvatar3D: React.FC = () => (
  <svg
    viewBox="0 0 240 240"
    className="w-full h-full"
    role="img"
    aria-label="3D avatar representing working toward financial independence"
  >
    <defs>
      <radialGradient id="bg-ind" cx="50%" cy="35%" r="68%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#F5ECD7" />
      </radialGradient>
      <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F6DF78" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#CBB049" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ind-skin" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#AE744D" />
        <stop offset="72%" stopColor="#7A492C" />
        <stop offset="100%" stopColor="#522F1B" />
      </radialGradient>
      <linearGradient id="ind-suit" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1D804B" />
        <stop offset="55%" stopColor="#0D4F2C" />
        <stop offset="100%" stopColor="#07311B" />
      </linearGradient>
      <linearGradient id="compass-rim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F2DF86" />
        <stop offset="50%" stopColor="#CBB049" />
        <stop offset="100%" stopColor="#8F7520" />
      </linearGradient>
      <filter id="ind-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0D4F2C" floodOpacity="0.16" />
      </filter>
    </defs>
    <rect width="240" height="240" fill="url(#bg-ind)" />
    {/* Horizon Sun Glow */}
    <circle cx="164" cy="70" r="56" fill="url(#sun-glow)" />
    {/* Contact Shadow & Pedestal */}
    <ellipse cx="120" cy="208" rx="80" ry="11" fill="#0D4F2C" opacity="0.12" />
    <rect x="40" y="194" width="160" height="14" rx="7" fill="#EFE4CC" />

    {/* 3D Sculpted Compass Object */}
    <g transform="translate(128, 86)" filter="url(#ind-shadow)">
      <circle cx="44" cy="48" r="38" fill="url(#compass-rim)" />
      <circle cx="44" cy="48" r="30" fill="#FCF8EE" />
      <circle cx="44" cy="48" r="26" fill="none" stroke="#0D4F2C" strokeWidth="1.5" opacity="0.2" />
      {/* Cardinal Ticks */}
      <line x1="44" y1="22" x2="44" y2="28" stroke="#0D4F2C" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="44" y1="68" x2="44" y2="74" stroke="#0D4F2C" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="18" y1="48" x2="24" y2="48" stroke="#0D4F2C" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="64" y1="48" x2="70" y2="48" stroke="#0D4F2C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Needle pointing Northeast (growth) */}
      <polygon points="58,31 48,52 40,44" fill="#E3007B" />
      <polygon points="30,65 40,44 48,52" fill="#0D4F2C" />
      <circle cx="44" cy="48" r="4.5" fill="url(#compass-rim)" stroke="#FFFFFF" strokeWidth="1.5" />
    </g>

    {/* Stepping Character Avatar */}
    <g filter="url(#ind-shadow)">
      <path d="M40 196 C40 144 58 124 88 124 C118 124 134 144 134 196 Z" fill="url(#ind-suit)" />
      <path d="M77 124 L88 152 L99 124 Z" fill="#FFFDF7" />
      {/* Gold Scarf Accent */}
      <path d="M68 126 Q88 139 108 126" stroke="#CBB049" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="88" cy="91" r="29" fill="url(#ind-skin)" />
      <path d="M59 86 C59 56 117 56 117 86 C108 71 68 71 59 86 Z" fill="#1F1510" />
      <circle cx="79" cy="91" r="2.6" fill="#1A120E" />
      <circle cx="97" cy="91" r="2.6" fill="#1A120E" />
      <path d="M80 104 Q88 112 96 104" stroke="#FFF8EF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* Botanical Leaf Accent */}
      <path d="M126 150 Q144 134 150 154 Q134 162 126 150 Z" fill="#A2D824" />
    </g>
  </svg>
);

interface OpportunityPillarAvatarProps {
  iconKey: OpportunityPillar['iconKey'];
  title: string;
}

export const OpportunityPillarAvatar: React.FC<OpportunityPillarAvatarProps> = ({
  iconKey,
  title,
}) => {
  const [errored, setErrored] = useState(false);
  const imgSrc = PILLAR_IMAGE_MAP[iconKey];

  if (imgSrc && !errored) {
    return (
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#FCF8EE]">
        <img
          src={imgSrc}
          alt={`3D avatar illustrating ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#FCF8EE]">
      {iconKey === 'shield' && <MentorshipAvatar3D />}
      {iconKey === 'users' && <CustomerNetworkAvatar3D />}
      {iconKey === 'compass' && <FinancialIndependenceAvatar3D />}
      {(iconKey === 'heart' ||
        iconKey === 'briefcase' ||
        iconKey === 'trending' ||
        iconKey === 'megaphone' ||
        iconKey === 'award') && <CustomerNetworkAvatar3D />}
    </div>
  );
};
