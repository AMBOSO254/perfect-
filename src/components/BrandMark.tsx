import React from 'react';

interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
  className?: string;
}

export const LOGO_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-17_at_1.42.22_PM_58620958.jpeg';

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 48,
  variant = 'light',
  className = '',
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-xl bg-white p-0.5 overflow-hidden flex items-center justify-center shrink-0 shadow-sm ${
        variant === 'dark'
          ? 'border border-white/25'
          : 'border border-[#0D4F2C]/15'
      } ${className}`}
    >
      <img
        src={LOGO_IMAGE_PATH}
        alt="Perfect Health Solutions Logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
