import React from 'react';

export const FloatingShapes: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Top-Right Soft Botanical Watercolor Blob */}
      <div
        className="absolute -top-32 -right-24 w-[440px] h-[440px] rounded-full opacity-25 blur-3xl animate-botanical-float"
        style={{
          background:
            'radial-gradient(circle, rgba(162,216,36,0.38) 0%, rgba(203,176,73,0.16) 55%, rgba(252,248,238,0) 75%)',
        }}
      />

      {/* Mid-Left Subtle Rose-Botanical Watercolor Wash */}
      <div
        className="absolute top-[38%] -left-28 w-[380px] h-[380px] rounded-full opacity-20 blur-3xl animate-botanical-float"
        style={{
          animationDelay: '2.5s',
          background:
            'radial-gradient(circle, rgba(227,0,123,0.18) 0%, rgba(13,79,44,0.12) 60%, rgba(252,248,238,0) 78%)',
        }}
      />

      {/* Bottom-Right Warm Cream & Gold Wash */}
      <div
        className="absolute -bottom-28 right-[12%] w-[420px] h-[420px] rounded-full opacity-25 blur-3xl animate-botanical-float"
        style={{
          animationDelay: '4s',
          background:
            'radial-gradient(circle, rgba(203,176,73,0.28) 0%, rgba(13,79,44,0.1) 60%, rgba(252,248,238,0) 80%)',
        }}
      />

      {/* Left Botanical Leaf Branch Silhouette */}
      <svg
        className="hidden lg:block absolute top-28 left-3 w-28 h-48 text-[#0D4F2C]/[0.06] animate-botanical-sway"
        viewBox="0 0 120 220"
        fill="none"
      >
        <path
          d="M20 210 C32 145, 45 85, 78 15"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M36 145 C14 135, 6 115, 10 95 C26 105, 36 123, 36 145 Z"
          fill="currentColor"
        />
        <path
          d="M46 115 C68 110, 86 92, 92 74 C72 78, 54 94, 46 115 Z"
          fill="currentColor"
        />
        <path
          d="M58 78 C36 68, 28 50, 32 30 C48 40, 56 58, 58 78 Z"
          fill="currentColor"
        />
      </svg>

      {/* Right Botanical Leaf Branch Silhouette */}
      <svg
        className="hidden lg:block absolute bottom-24 right-4 w-32 h-52 text-[#0D4F2C]/[0.06] animate-botanical-sway"
        style={{ animationDelay: '1.8s' }}
        viewBox="0 0 120 220"
        fill="none"
      >
        <path
          d="M100 210 C86 145, 75 85, 42 15"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M84 145 C106 135, 114 115, 110 95 C94 105, 84 123, 84 145 Z"
          fill="currentColor"
        />
        <path
          d="M74 115 C52 110, 34 92, 28 74 C48 78, 66 94, 74 115 Z"
          fill="currentColor"
        />
        <path
          d="M62 78 C84 68, 92 50, 88 30 C72 40, 64 58, 62 78 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};
