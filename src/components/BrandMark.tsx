import { useState } from 'react';

export const FLAMINGO_ICON_URL = '/src/assets/images/flamingo_app_icon_1798758192520.jpg';
export const FLAMINGO_HERO_URL = '/src/assets/images/flamingo_study_hero_1798758193126.jpg';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className = '' }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-xl bg-[#0B1120] border border-violet-500/30 flex items-center justify-center shrink-0 ${className}`}
        aria-label="فلامینگو"
      >
        <svg viewBox="0 0 32 32" className="w-[65%] h-[65%]" fill="none" aria-hidden="true">
          <path
            d="M19.5 7.5c2.2 0 3.6 1.5 3.6 3.5 0 1.4-.7 2.6-1.9 3.2l2.1 1.6-1.5 1.1-2-1.1c-1.8 1-2.8 2.8-2.8 4.8v4.9M17 20.6l-4.5 3.1M17 17.6c-4.2 1.2-7.7-.4-9.5-4.1 3.8-2.6 8.3-1.8 10.7 1.3"
            stroke="url(#flamingoGrad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="flamingoGrad" x1="7" y1="24" x2="24" y2="7" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7C3AED" />
              <stop offset="1" stopColor="#F472B6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={FLAMINGO_ICON_URL}
      alt="نشان فلامینگو"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`rounded-xl object-cover shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
