import React from 'react';

export type StickmanPose = 'wave' | 'run' | 'panic' | 'crown';

interface ContestantStickmanProps {
  beltId: 'belt-1' | 'belt-2';
  contestantName: string;
  pose: StickmanPose;
  caption?: string;
}

export const ContestantStickman: React.FC<ContestantStickmanProps> = ({
  beltId,
  contestantName,
  pose,
  caption,
}) => {
  const headSrc = `${import.meta.env.BASE_URL}${
    beltId === 'belt-1' ? 'contestant1-head.png?v=2' : 'contestant2-head.png?v=2'
  }`;
  const strokeColor = beltId === 'belt-1' ? '#fbbf24' : '#f472b6';
  const hiVisColor = beltId === 'belt-1' ? '#bef264' : '#38bdf8';

  return (
    <div className="relative flex flex-col items-center select-none pointer-events-none">
      {/* Funny Speech Bubble */}
      {caption && (
        <div className="mb-1 px-3 py-1 rounded-2xl bg-white text-slate-950 font-black text-xs shadow-lg border-2 border-slate-900 whitespace-nowrap animate-bounce">
          {caption}
        </div>
      )}

      {/* Stickman Container */}
      <div className="relative w-32 h-44 flex flex-col items-center">
        {/* Optional Golden Crown or HSE Hard Hat on top of Head */}
        {pose === 'crown' ? (
          <svg
            viewBox="0 0 60 30"
            className="w-12 h-7 -mb-2 z-20 drop-shadow-[0_2px_6px_rgba(251,191,36,0.9)]"
          >
            <polygon
              points="6,26 2,8 18,18 30,3 42,18 58,8 54,26"
              fill="#facc15"
              stroke="#b45309"
              strokeWidth="2.5"
            />
            <circle cx="30" cy="19" r="3" fill="#ef4444" />
            <circle cx="16" cy="21" r="2.5" fill="#3b82f6" />
            <circle cx="44" cy="21" r="2.5" fill="#10b981" />
          </svg>
        ) : (
          <svg viewBox="0 0 60 26" className="w-12 h-6 -mb-2 z-20 drop-shadow">
            {/* Yellow HSE Safety Hard Hat */}
            <path
              d="M12 22 C12 6, 48 6, 48 22 Z"
              fill="#facc15"
              stroke="#a16207"
              strokeWidth="2.5"
            />
            <rect x="6" y="20" width="48" height="4" rx="2" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
          </svg>
        )}

        {/* Contestant's Actual Photo Head */}
        <div
          className={`w-16 h-16 rounded-full overflow-hidden border-3 shadow-xl z-10 bg-white ${
            beltId === 'belt-1' ? 'border-amber-400' : 'border-pink-400'
          } ${pose === 'run' || pose === 'panic' ? 'animate-wiggle' : ''}`}
        >
          <img
            src={headSrc}
            alt={contestantName}
            className="w-full h-full object-cover scale-110"
          />
        </div>

        {/* Stickman SVG Body Below Head */}
        <svg
          viewBox="0 0 100 110"
          className="w-28 h-28 -mt-2 z-0 overflow-visible"
          fill="none"
        >
          {pose === 'wave' && (
            <>
              {/* Spine */}
              <line x1="50" y1="4" x2="50" y2="58" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              {/* Mini High-Vis Vest on Stickman */}
              <path
                d="M40 16 L60 16 L63 48 L37 48 Z"
                fill={hiVisColor}
                stroke="#1e293b"
                strokeWidth="2"
              />
              <line x1="38" y1="34" x2="62" y2="34" stroke="#ffffff" strokeWidth="3" />
              {/* Left Arm on Hip */}
              <path d="M44 20 L26 36 L38 46" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Right Arm Waving High */}
              <path d="M56 20 L78 6 L86 20" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-12 56 20; 14 56 20; -12 56 20"
                  dur="0.45s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Legs Standing Proudly */}
              <path d="M50 58 L34 98 L24 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M50 58 L66 98 L76 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}

          {pose === 'run' && (
            <>
              {/* Leaning Forward Spine */}
              <line x1="52" y1="4" x2="44" y2="56" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              {/* Mini High-Vis Vest */}
              <path
                d="M42 16 L60 18 L56 48 L36 46 Z"
                fill={hiVisColor}
                stroke="#1e293b"
                strokeWidth="2"
              />
              {/* Pumping Arms */}
              <path d="M48 20 L74 30 L84 16" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-20 48 20; 25 48 20; -20 48 20"
                  dur="0.32s"
                  repeatCount="indefinite"
                />
              </path>
              <path d="M48 20 L24 28 L18 42" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="25 48 20; -20 48 20; 25 48 20"
                  dur="0.32s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Running Legs */}
              <path d="M44 56 L72 76 L60 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-25 44 56; 25 44 56; -25 44 56"
                  dur="0.32s"
                  repeatCount="indefinite"
                />
              </path>
              <path d="M44 56 L22 78 L10 68" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="25 44 56; -25 44 56; 25 44 56"
                  dur="0.32s"
                  repeatCount="indefinite"
                />
              </path>
            </>
          )}

          {pose === 'panic' && (
            <>
              {/* Spine */}
              <line x1="50" y1="4" x2="50" y2="56" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              {/* Both Arms Thrown Up in Panic */}
              <path d="M50 22 L22 6 L16 -8" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-10 50 22; 12 50 22; -10 50 22"
                  dur="0.25s"
                  repeatCount="indefinite"
                />
              </path>
              <path d="M50 22 L78 6 L84 -8" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="10 50 22; -12 50 22; 10 50 22"
                  dur="0.25s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Jumping Split Legs */}
              <path d="M50 56 L22 82 L30 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M50 56 L78 82 L70 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Sweat drops */}
              <circle cx="14" cy="14" r="3" fill="#38bdf8" />
              <circle cx="86" cy="14" r="3" fill="#38bdf8" />
            </>
          )}

          {pose === 'crown' && (
            <>
              {/* Victory Pose Spine */}
              <line x1="50" y1="4" x2="50" y2="58" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              {/* Royal Velvet Cape on Stickman */}
              <path d="M42 14 L20 76 L46 64 Z" fill="#dc2626" opacity="0.85" />
              <path d="M58 14 L80 76 L54 64 Z" fill="#dc2626" opacity="0.85" />
              {/* Victory V Arms */}
              <path d="M50 22 L20 2" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              <path d="M50 22 L80 2" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              {/* Legs */}
              <path d="M50 58 L34 98 L24 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
              <path d="M50 58 L66 98 L76 98" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
};
