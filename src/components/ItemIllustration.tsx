import React from 'react';

interface ItemIllustrationProps {
  itemId: string;
  className?: string;
}

export const ItemIllustration: React.FC<ItemIllustrationProps> = ({ itemId, className = 'w-28 h-28' }) => {
  switch (itemId) {
    case 'unisex-dressing-gown':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Hanger */}
          <path d="M58 18 C58 12, 66 12, 63 18 L60 22" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 30 L60 20 L84 30" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
          {/* White fluffy terrycloth gown */}
          <path
            d="M36 28 L20 55 L30 62 L38 46 L36 104 L84 104 L82 46 L90 62 L100 55 L84 28 L68 28 L60 44 L52 28 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="2.5"
          />
          {/* Shawl collar */}
          <path d="M52 28 L60 52 L68 28" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <path d="M46 28 L60 58 L74 28" stroke="#cbd5e1" strokeWidth="2" fill="none" />
          {/* Belt & tie */}
          <rect x="37" y="64" width="46" height="7" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M56 67 L51 86 M62 67 L67 85" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          {/* Pockets */}
          <rect x="42" y="75" width="11" height="12" rx="2" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="67" y="75" width="11" height="12" rx="2" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );

    case 'teasmade':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Base tray */}
          <rect x="16" y="88" width="88" height="14" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
          {/* Main clock unit */}
          <rect x="22" y="42" width="46" height="46" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          {/* Lamp on top */}
          <path d="M35 22 L55 22 L60 38 L30 38 Z" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
          <rect x="42" y="38" width="6" height="4" fill="#94a3b8" />
          {/* Clock face */}
          <circle cx="45" cy="64" r="15" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
          <path d="M45 64 L45 54 M45 64 L53 64" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          {/* Steam pipe */}
          <path d="M68 50 L84 50 L84 58" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Ceramic teapot */}
          <ellipse cx="85" cy="73" rx="15" ry="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
          <path d="M100 68 C107 68, 107 79, 100 79" stroke="#64748b" strokeWidth="2.5" fill="none" />
          <path d="M71 70 L64 63" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="85" cy="59" rx="9" ry="3" fill="#94a3b8" />
        </svg>
      );

    case 'aed-machine':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Handle */}
          <path d="M42 26 L42 16 L78 16 L78 26" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          {/* Case body */}
          <rect x="22" y="26" width="76" height="76" rx="14" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
          <rect x="28" y="32" width="64" height="64" rx="10" fill="#dc2626" />
          {/* White Heart */}
          <path
            d="M60 82 C60 82, 38 67, 38 52 C38 44, 45 39, 52 39 C56 39, 59 42, 60 45 C61 42, 64 39, 68 39 C75 39, 82 44, 82 52 C82 67, 60 82, 60 82 Z"
            fill="#ffffff"
          />
          {/* Lightning bolt */}
          <path d="M62 45 L53 59 L61 59 L57 74 L69 56 L61 56 Z" fill="#dc2626" />
          {/* AED label */}
          <rect x="43" y="84" width="34" height="11" rx="3" fill="#1e293b" />
          <text x="60" y="92.5" textAnchor="middle" fill="#facc15" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
            AED
          </text>
        </svg>
      );

    case 'cuddly-toy':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Ears */}
          <circle cx="38" cy="26" r="12" fill="#92400e" />
          <circle cx="38" cy="26" r="6" fill="#fde68a" />
          <circle cx="82" cy="26" r="12" fill="#92400e" />
          <circle cx="82" cy="26" r="6" fill="#fde68a" />
          {/* Arms & Legs */}
          <ellipse cx="28" cy="68" rx="12" ry="8" transform="rotate(-25 28 68)" fill="#92400e" />
          <ellipse cx="92" cy="68" rx="12" ry="8" transform="rotate(25 92 68)" fill="#92400e" />
          <circle cx="42" cy="98" r="12" fill="#92400e" />
          <circle cx="42" cy="98" r="6" fill="#fde68a" />
          <circle cx="78" cy="98" r="12" fill="#92400e" />
          <circle cx="78" cy="98" r="6" fill="#fde68a" />
          {/* Body */}
          <ellipse cx="60" cy="76" rx="24" ry="25" fill="#b45309" />
          <ellipse cx="60" cy="78" rx="14" ry="15" fill="#fde68a" />
          {/* Head */}
          <circle cx="60" cy="42" r="22" fill="#b45309" />
          {/* Snout */}
          <ellipse cx="60" cy="47" rx="10" ry="8" fill="#fde68a" />
          <ellipse cx="60" cy="44" rx="4.5" ry="3" fill="#1e293b" />
          <path d="M60 47 L60 51 M55 51 Q60 55 65 51" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="51" cy="36" r="3" fill="#1e293b" />
          <circle cx="69" cy="36" r="3" fill="#1e293b" />
          {/* Festive Red Bow */}
          <path d="M48 56 L60 61 L48 66 Z" fill="#ef4444" />
          <path d="M72 56 L60 61 L72 66 Z" fill="#ef4444" />
          <circle cx="60" cy="61" r="3.5" fill="#b91c1c" />
        </svg>
      );

    case 'plastic-gloves':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Gloves peeking out */}
          <path
            d="M44 52 L38 26 C37 22, 43 20, 45 25 L48 38 L50 20 C51 15, 57 16, 56 22 L56 38 L61 21 C62 17, 68 18, 66 24 L64 40 L71 28 C73 24, 78 27, 75 32 L68 52 Z"
            fill="#bae6fd"
            fillOpacity="0.85"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          {/* Dispenser Box */}
          <rect x="20" y="50" width="80" height="50" rx="6" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <rect x="20" y="50" width="80" height="14" rx="4" fill="#0ea5e9" />
          <ellipse cx="60" cy="56" rx="18" ry="4" fill="#0369a1" />
          <text x="60" y="78" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
            PLASTIC
          </text>
          <text x="60" y="91" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
            GLOVES (100)
          </text>
        </svg>
      );

    case 'assorted-plasters':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Plaster 1 - Tan strip */}
          <g transform="rotate(-22 45 45)">
            <rect x="18" y="35" width="56" height="20" rx="10" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
            <rect x="38" y="38" width="16" height="14" rx="2" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
          </g>
          {/* Plaster 2 - Blue catering strip */}
          <g transform="rotate(18 75 48)">
            <rect x="46" y="38" width="56" height="20" rx="10" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
            <rect x="66" y="41" width="16" height="14" rx="2" fill="#bae6fd" />
          </g>
          {/* Plaster 3 - Pink kids strip */}
          <g transform="rotate(-8 52 82)">
            <rect x="22" y="72" width="58" height="20" rx="10" fill="#f472b6" stroke="#be185d" strokeWidth="2" />
            <rect x="43" y="75" width="16" height="14" rx="2" fill="#fbcfe8" />
          </g>
          {/* Round spot plaster */}
          <circle cx="88" cy="84" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="88" cy="84" r="6" fill="#fef9c3" />
        </svg>
      );

    case 'eye-protection-sign':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Mandatory Blue Safety Circle */}
          <circle cx="60" cy="54" r="40" fill="#1d4ed8" stroke="#ffffff" strokeWidth="4" />
          <circle cx="60" cy="54" r="42" stroke="#1d4ed8" strokeWidth="2" />
          {/* White Safety Glasses Icon */}
          <rect x="34" y="42" width="22" height="16" rx="5" stroke="#ffffff" strokeWidth="3.5" fill="#1e40af" />
          <rect x="64" y="42" width="22" height="16" rx="5" stroke="#ffffff" strokeWidth="3.5" fill="#1e40af" />
          <path d="M56 48 L64 48" stroke="#ffffff" strokeWidth="3.5" />
          <path d="M34 47 L26 42 M86 47 L94 42" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          {/* Bottom Sign Plate */}
          <rect x="18" y="92" width="84" height="18" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
          <text x="60" y="104" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">
            EYE PROTECTION
          </text>
        </svg>
      );

    case 'assorted-biscuits-1':
    case 'assorted-biscuits-2':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Decorative Tin */}
          <ellipse cx="60" cy="70" rx="44" ry="30" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />
          <ellipse cx="60" cy="66" rx="38" ry="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          {/* Digestive Round */}
          <circle cx="42" cy="62" r="13" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <circle cx="39" cy="59" r="1.5" fill="#78350f" />
          <circle cx="45" cy="59" r="1.5" fill="#78350f" />
          <circle cx="42" cy="65" r="1.5" fill="#78350f" />
          {/* Jammy Dodger */}
          <circle cx="64" cy="56" r="12" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <circle cx="64" cy="56" r="5" fill="#dc2626" />
          {/* Chocolate Bourbon */}
          <rect x="66" y="64" width="22" height="12" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          {/* Custard Cream */}
          <rect x="42" y="70" width="20" height="13" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
        </svg>
      );

    case 'lock-tag-try-kit':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Red LOTO Toolbox */}
          <rect x="16" y="48" width="62" height="48" rx="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <path d="M34 48 L34 38 L60 38 L60 48" stroke="#7f1d1d" strokeWidth="4" />
          <text x="47" y="75" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
            LOCK•TAG•TRY
          </text>
          {/* Padlock */}
          <path d="M80 42 V30 C80 23, 94 23, 94 30 V42" stroke="#94a3b8" strokeWidth="4" />
          <rect x="76" y="42" width="22" height="26" rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          {/* Danger Tag */}
          <rect x="74" y="72" width="30" height="34" rx="3" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
          <line x1="76" y1="80" x2="102" y2="80" stroke="#dc2626" strokeWidth="3" />
          <line x1="76" y1="90" x2="102" y2="90" stroke="#1e293b" strokeWidth="2" />
          <line x1="76" y1="97" x2="96" y2="97" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case '5-boxes-chocolates':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Stack of 5 distinct boxes */}
          {[
            { y: 86, w: 84, fill: '#9333ea', ribbon: '#facc15', num: '5' },
            { y: 70, w: 78, fill: '#dc2626', ribbon: '#fde047', num: '4' },
            { y: 54, w: 72, fill: '#db2777', ribbon: '#ffffff', num: '3' },
            { y: 38, w: 66, fill: '#2563eb', ribbon: '#facc15', num: '2' },
            { y: 22, w: 60, fill: '#d97706', ribbon: '#fef08a', num: '1' },
          ].map((box, idx) => {
            const x = 60 - box.w / 2;
            return (
              <g key={idx}>
                <rect x={x} y={box.y} width={box.w} height="14" rx="3" fill={box.fill} stroke="#1e293b" strokeWidth="1.5" />
                <rect x="57" y={box.y} width="6" height="14" fill={box.ribbon} />
              </g>
            );
          })}
          {/* Top bow */}
          <path d="M50 22 C44 12, 58 12, 60 22 C62 12, 76 12, 70 22" fill="#facc15" stroke="#b45309" strokeWidth="2" />
          {/* Count badge */}
          <circle cx="96" cy="28" r="14" fill="#facc15" stroke="#1e293b" strokeWidth="2.5" />
          <text x="96" y="33" textAnchor="middle" fill="#1e293b" fontSize="15" fontWeight="900" fontFamily="sans-serif">
            ×5
          </text>
        </svg>
      );

    case 'steel-toe-boots':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Back Boot */}
          <path d="M22 30 L46 30 L48 68 L74 74 C82 76, 84 88, 82 92 L20 92 Z" fill="#451a03" stroke="#1e293b" strokeWidth="2.5" />
          {/* Front Boot */}
          <path d="M36 38 L62 38 L64 74 L92 80 C102 82, 104 94, 102 98 L34 98 Z" fill="#78350f" stroke="#1e293b" strokeWidth="2.5" />
          {/* Exposed Steel Toe Cap highlight */}
          <path d="M82 78 L92 80 C101 82, 103 92, 101 96 L82 96 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          {/* Yellow Heavy Tread Sole */}
          <rect x="32" y="96" width="72" height="8" rx="3" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          {/* Laces */}
          <line x1="58" y1="48" x2="66" y2="48" stroke="#facc15" strokeWidth="2.5" />
          <line x1="59" y1="56" x2="67" y2="56" stroke="#facc15" strokeWidth="2.5" />
          <line x1="60" y1="64" x2="68" y2="64" stroke="#facc15" strokeWidth="2.5" />
        </svg>
      );

    case 'high-vis-vest':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Neon Vest Body */}
          <path
            d="M32 22 L48 22 L60 48 L72 22 L88 22 L96 48 L92 100 L28 100 L24 48 Z"
            fill="#bef264"
            stroke="#65a30d"
            strokeWidth="3"
          />
          {/* Silver Reflective Strips */}
          <rect x="34" y="22" width="10" height="78" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <rect x="76" y="22" width="10" height="78" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <rect x="27" y="64" width="66" height="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
          <rect x="28" y="82" width="64" height="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
          {/* Center zip */}
          <line x1="60" y1="48" x2="60" y2="100" stroke="#3f6212" strokeWidth="2.5" />
        </svg>
      );

    case 'blue-nitrile-gloves':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Left Nitrile Glove */}
          <path
            d="M28 96 L24 62 L15 50 C12 46, 17 41, 21 45 L27 52 L26 28 C26 22, 33 22, 33 28 L35 46 L38 24 C39 18, 46 19, 45 25 L44 46 L49 27 C50 22, 56 23, 55 29 L52 49 L57 36 C59 31, 64 33, 62 39 L52 68 L50 96 Z"
            fill="#2563eb"
            stroke="#1e3a8a"
            strokeWidth="2.5"
          />
          {/* Right Nitrile Glove */}
          <path
            d="M68 98 L66 68 L58 42 C56 36, 62 34, 64 39 L69 51 L67 31 C66 25, 72 24, 73 29 L77 48 L77 27 C76 21, 83 20, 84 26 L86 48 L89 30 C89 24, 96 24, 96 30 L94 54 L100 47 C104 43, 109 48, 106 52 L96 64 L92 98 Z"
            fill="#1d4ed8"
            stroke="#1e3a8a"
            strokeWidth="2.5"
          />
        </svg>
      );

    case '3-boxes-chocolates':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {[
            { y: 76, w: 82, fill: '#7e22ce', ribbon: '#facc15' },
            { y: 54, w: 72, fill: '#b91c1c', ribbon: '#fde047' },
            { y: 32, w: 62, fill: '#ca8a04', ribbon: '#ffffff' },
          ].map((box, idx) => {
            const x = 60 - box.w / 2;
            return (
              <g key={idx}>
                <rect x={x} y={box.y} width={box.w} height="18" rx="4" fill={box.fill} stroke="#1e293b" strokeWidth="2" />
                <rect x="56" y={box.y} width="8" height="18" fill={box.ribbon} />
              </g>
            );
          })}
          <path d="M48 32 C42 20, 58 20, 60 32 C62 20, 78 20, 72 32" fill="#facc15" stroke="#92400e" strokeWidth="2" />
          <circle cx="96" cy="30" r="14" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.5" />
          <text x="96" y="35" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900" fontFamily="sans-serif">
            ×3
          </text>
        </svg>
      );

    case 'ear-defenders':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Padded Headband */}
          <path d="M28 66 C28 24, 92 24, 92 66" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M42 32 C52 24, 68 24, 78 32" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" fill="none" />
          {/* Ear Cups */}
          <rect x="18" y="54" width="20" height="36" rx="10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="32" y="56" width="8" height="32" rx="4" fill="#1e293b" />
          <rect x="82" y="54" width="20" height="36" rx="10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <rect x="80" y="56" width="8" height="32" rx="4" fill="#1e293b" />
        </svg>
      );

    case 'fondue-set':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Fondue Forks */}
          <line x1="36" y1="18" x2="54" y2="48" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="35" cy="17" r="4" fill="#ef4444" />
          <line x1="84" y1="18" x2="66" y2="48" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="85" cy="17" r="4" fill="#22c55e" />
          <line x1="52" y1="14" x2="58" y2="48" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="52" cy="13" r="4" fill="#3b82f6" />
          {/* Orange Enamel Pot */}
          <path d="M28 46 L92 46 L84 76 C82 82, 38 82, 36 76 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
          {/* Melted Cheese Top */}
          <ellipse cx="60" cy="46" rx="32" ry="6" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          {/* Handle */}
          <rect x="88" y="54" width="20" height="7" rx="3" fill="#1e293b" />
          {/* Stand & Spirit Flame */}
          <path d="M38 78 L32 100 M82 78 L88 100 M26 100 L94 100" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60 82 C54 90, 56 96, 60 96 C64 96, 66 90, 60 82 Z" fill="#38bdf8" />
        </svg>
      );

    case 'first-aid-kit':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Handle */}
          <path d="M44 30 L44 20 L76 20 L76 30" stroke="#14532d" strokeWidth="5" strokeLinecap="round" />
          {/* Green Box */}
          <rect x="18" y="30" width="84" height="68" rx="10" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          {/* White Cross */}
          <rect x="52" y="42" width="16" height="44" rx="2" fill="#ffffff" />
          <rect x="38" y="56" width="44" height="16" rx="2" fill="#ffffff" />
        </svg>
      );

    case 'hostess-trolley':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Top Serving Dishes */}
          <rect x="26" y="20" width="20" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <rect x="50" y="20" width="20" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <rect x="74" y="20" width="20" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          {/* Woodgrain & Brass Trolley Cabinet */}
          <rect x="20" y="28" width="80" height="60" rx="3" fill="#92400e" stroke="#f59e0b" strokeWidth="3" />
          {/* Sliding Glass Doors */}
          <rect x="25" y="34" width="34" height="24" fill="#bae6fd" fillOpacity="0.6" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="61" y="34" width="34" height="24" fill="#bae6fd" fillOpacity="0.6" stroke="#fbbf24" strokeWidth="1.5" />
          {/* Lower Shelf */}
          <rect x="25" y="64" width="70" height="18" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
          {/* Caster Wheels */}
          <line x1="26" y1="88" x2="26" y2="98" stroke="#f59e0b" strokeWidth="3" />
          <line x1="94" y1="88" x2="94" y2="98" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="26" cy="102" r="5" fill="#1e293b" />
          <circle cx="94" cy="102" r="5" fill="#1e293b" />
        </svg>
      );

    case 'fire-extinguisher':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Valve & Handle */}
          <rect x="52" y="20" width="12" height="12" fill="#ca8a04" />
          <path d="M52 22 L76 16 M64 26 L78 26" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Pressure Gauge */}
          <circle cx="58" cy="26" r="4" fill="#22c55e" stroke="#ffffff" strokeWidth="1" />
          {/* Cylinder */}
          <rect x="40" y="32" width="36" height="74" rx="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          {/* Cream Label Band */}
          <rect x="40" y="50" width="36" height="18" fill="#fef3c7" />
          <text x="58" y="62" textAnchor="middle" fill="#991b1b" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">
            FIRE
          </text>
          {/* Hose & Horn */}
          <path d="M48 26 C26 26, 26 65, 30 82" stroke="#1e293b" strokeWidth="4" fill="none" />
          <path d="M26 80 L34 80 L38 96 L22 96 Z" fill="#1e293b" />
        </svg>
      );

    case 'velvet-dressing-gown':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <path d="M58 18 C58 12, 66 12, 63 18 L60 22" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 30 L60 20 L84 30" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
          {/* Royal Blue Velvet Gown */}
          <path
            d="M36 28 L20 55 L30 62 L38 46 L36 104 L84 104 L82 46 L90 62 L100 55 L84 28 L68 28 L60 44 L52 28 Z"
            fill="#1e3a8a"
            stroke="#facc15"
            strokeWidth="2.5"
          />
          {/* Gold Quilted Lapels */}
          <path d="M48 28 L60 56 L72 28" fill="#172554" stroke="#facc15" strokeWidth="2.5" />
          {/* Gold Rope Belt & Tassels */}
          <rect x="37" y="64" width="46" height="6" rx="3" fill="#facc15" />
          <path d="M56 68 L52 88 M64 68 L68 88" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'electric-kettle':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Base */}
          <rect x="28" y="94" width="60" height="8" rx="4" fill="#1e293b" />
          {/* Spout */}
          <path d="M34 38 L22 34 L32 52 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          {/* Handle */}
          <path d="M80 40 C98 40, 98 82, 80 82" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Chrome Body */}
          <path d="M34 34 L80 34 L86 94 L28 94 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          {/*Lid */}
          <ellipse cx="57" cy="34" rx="23" ry="5" fill="#334155" />
          {/* Blue Water Gauge Window */}
          <rect x="53" y="48" width="8" height="34" rx="4" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
        </svg>
      );

    case 'safety-goggles':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Elastic Head Strap */}
          <path d="M18 56 C10 34, 110 34, 102 56" stroke="#334155" strokeWidth="5" fill="none" />
          {/* Wrap-around Goggle Frame */}
          <rect x="16" y="46" width="88" height="36" rx="16" fill="#bae6fd" fillOpacity="0.8" stroke="#0284c7" strokeWidth="4" />
          {/* Nose Bridge */}
          <path d="M52 82 C54 70, 66 70, 68 82" fill="#0f172a" />
          {/* Glare Lines */}
          <line x1="30" y1="54" x2="42" y2="72" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="54" x2="86" y2="72" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'assorted-chocolates':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Purple Octagonal Tin */}
          <circle cx="46" cy="58" r="26" fill="#7e22ce" stroke="#facc15" strokeWidth="3" />
          <circle cx="46" cy="58" r="18" fill="#a855f7" />
          {/* Red Heart Box */}
          <path
            d="M78 92 C78 92, 54 76, 54 60 C54 51, 61 46, 68 46 C73 46, 76 49, 78 53 C80 49, 83 46, 88 46 C95 46, 102 51, 102 60 C102 76, 78 92, 78 92 Z"
            fill="#e11d48"
            stroke="#fecdd3"
            strokeWidth="2.5"
          />
          {/* Gold Wrapped Sweet */}
          <circle cx="34" cy="88" r="8" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );

    case 'wet-floor-sign':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Back A-frame leg */}
          <path d="M62 18 L96 98 L82 98 L60 32" fill="#ca8a04" />
          {/* Front Yellow Cone Board */}
          <path d="M56 16 L24 102 L88 102 L64 16 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
          {/* Warning Triangle */}
          <polygon points="56,36 38,70 74,70" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          {/* Slipping Figure */}
          <circle cx="58" cy="48" r="3" fill="#1e293b" />
          <path d="M56 52 L50 61 L44 58 M52 56 L62 59 L66 65" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          <text x="56" y="84" textAnchor="middle" fill="#1e293b" fontSize="8" fontWeight="900" fontFamily="sans-serif">
            CAUTION
          </text>
          <text x="56" y="94" textAnchor="middle" fill="#dc2626" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
            WET FLOOR
          </text>
        </svg>
      );

    case '4-slice-toaster':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* 4 Toast Slices popping up */}
          {[28, 46, 64, 82].map((x, i) => (
            <rect key={i} x={x} y="26" width="12" height="22" rx="4" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          ))}
          {/* Chrome 4-slice Body */}
          <rect x="16" y="44" width="88" height="52" rx="10" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
          {/* Dual Lever Controls */}
          <line x1="38" y1="56" x2="38" y2="82" stroke="#334155" strokeWidth="3" />
          <rect x="32" y="62" width="12" height="6" rx="2" fill="#1e293b" />
          <line x1="82" y1="56" x2="82" y2="82" stroke="#334155" strokeWidth="3" />
          <rect x="76" y="62" width="12" height="6" rx="2" fill="#1e293b" />
          {/* Dial */}
          <circle cx="48" cy="84" r="4" fill="#ef4444" />
          <circle cx="92" cy="84" r="4" fill="#ef4444" />
        </svg>
      );

    case '4-pairs-nitrile-gloves':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* 4 Distinct Pairs of Blue Nitrile Gloves */}
          {[14, 38, 62, 86].map((x, idx) => (
            <g key={idx}>
              <rect x={x} y="34" width="9" height="46" rx="4" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
              <rect x={x + 8} y="38" width="9" height="46" rx="4" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
              <text x={x + 8.5} y="98" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">
                #{idx + 1}
              </text>
            </g>
          ))}
          <rect x="24" y="12" width="72" height="16" rx="8" fill="#1d4ed8" />
          <text x="60" y="23" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
            4 PAIRS (8)
          </text>
        </svg>
      );

    case 'lockout-padlock':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Tall Steel Shackle */}
          <path d="M36 52 V24 C36 14, 58 14, 58 24 V52" stroke="#cbd5e1" strokeWidth="5" />
          {/* Red Safety Padlock */}
          <rect x="28" y="48" width="38" height="46" rx="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="47" cy="68" r="4" fill="#1e293b" />
          <rect x="45" y="68" width="4" height="12" fill="#1e293b" />
          {/* Danger Tag */}
          <g transform="rotate(10 82 66)">
            <rect x="66" y="40" width="34" height="54" rx="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="69" y="46" width="28" height="10" fill="#dc2626" />
            <text x="83" y="53.5" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="bold">
              DANGER
            </text>
            <line x1="71" y1="66" x2="95" y2="66" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="71" y1="75" x2="95" y2="75" stroke="#1e293b" strokeWidth="2.5" />
          </g>
        </svg>
      );

    case 'sandwich-maker':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Open Lid */}
          <rect x="24" y="18" width="72" height="36" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
          {/* Indicator lights */}
          <circle cx="52" cy="26" r="3.5" fill="#ef4444" />
          <circle cx="68" cy="26" r="3.5" fill="#22c55e" />
          {/* Base Grill with Golden Diagonal Toasties */}
          <rect x="20" y="56" width="80" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          <polygon points="28,62 56,62 28,88" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
          <polygon points="58,64 58,90 30,90" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
          <polygon points="64,62 92,62 64,88" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
          <polygon points="94,64 94,90 66,90" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );

    case 'bump-cap':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Navy Blue Baseball-Style Bump Cap Dome */}
          <path d="M22 68 C22 32, 82 28, 88 68 Z" fill="#1e3a8a" stroke="#172554" strokeWidth="3" />
          {/* Visor Peak */}
          <path d="M78 60 L110 70 C104 78, 82 76, 68 68 Z" fill="#1d4ed8" stroke="#172554" strokeWidth="2.5" />
          {/* Reflective Safety Stripe */}
          <path d="M26 62 C44 52, 68 52, 84 62" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
          {/* Top Button & Vents */}
          <circle cx="55" cy="34" r="3.5" fill="#3b82f6" />
          <circle cx="44" cy="48" r="2" fill="#93c5fd" />
          <circle cx="66" cy="48" r="2" fill="#93c5fd" />
        </svg>
      );

    case 'yellow-hazard-tape':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Unspooling Tape Tail */}
          <path d="M56 76 L108 92 L108 72 L56 56 Z" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
          <line x1="72" y1="61" x2="66" y2="79" stroke="#1e293b" strokeWidth="6" />
          <line x1="88" y1="66" x2="82" y2="84" stroke="#1e293b" strokeWidth="6" />
          <line x1="102" y1="71" x2="96" y2="89" stroke="#1e293b" strokeWidth="6" />
          {/* Roll */}
          <circle cx="50" cy="54" r="32" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          <path d="M26 36 L40 24 M64 26 L78 40 M24 68 L38 82 M64 82 L78 68" stroke="#1e293b" strokeWidth="6" />
          <circle cx="50" cy="54" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
        </svg>
      );

    case '2-cuddly-toys':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Twin Bear 1 (Left) */}
          <g transform="translate(-20, 4) scale(0.82)">
            <circle cx="44" cy="30" r="9" fill="#92400e" />
            <circle cx="76" cy="30" r="9" fill="#92400e" />
            <ellipse cx="60" cy="76" rx="20" ry="22" fill="#b45309" />
            <circle cx="60" cy="44" r="18" fill="#b45309" />
            <ellipse cx="60" cy="48" rx="8" ry="6" fill="#fde68a" />
            <circle cx="53" cy="40" r="2.5" fill="#1e293b" />
            <circle cx="67" cy="40" r="2.5" fill="#1e293b" />
            <path d="M50 58 L60 62 L50 66 Z M70 58 L60 62 L70 66 Z" fill="#ef4444" />
          </g>
          {/* Twin Bear 2 (Right) */}
          <g transform="translate(26, 4) scale(0.82)">
            <circle cx="44" cy="30" r="9" fill="#78350f" />
            <circle cx="76" cy="30" r="9" fill="#78350f" />
            <ellipse cx="60" cy="76" rx="20" ry="22" fill="#92400e" />
            <circle cx="60" cy="44" r="18" fill="#92400e" />
            <ellipse cx="60" cy="48" rx="8" ry="6" fill="#fde68a" />
            <circle cx="53" cy="40" r="2.5" fill="#1e293b" />
            <circle cx="67" cy="40" r="2.5" fill="#1e293b" />
            <path d="M50 58 L60 62 L50 66 Z M70 58 L60 62 L70 66 Z" fill="#3b82f6" />
          </g>
          {/* ×2 Badge */}
          <circle cx="60" cy="22" r="13" fill="#facc15" stroke="#1e293b" strokeWidth="2.5" />
          <text x="60" y="27" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="900" fontFamily="sans-serif">
            ×2
          </text>
        </svg>
      );

    case 'chemical-splash-apron':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Neck Strap */}
          <path d="M46 32 C46 14, 74 14, 74 32" stroke="#064e3b" strokeWidth="3.5" fill="none" />
          {/* Waist Ties */}
          <path d="M32 58 L14 64 M88 58 L106 64" stroke="#064e3b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Emerald Green PVC Apron */}
          <path d="M44 30 L76 30 L88 56 L86 104 L34 104 L32 56 Z" fill="#059669" stroke="#064e3b" strokeWidth="3" />
          {/* Chemical Drop Warning Emblem */}
          <polygon points="60,52 46,78 74,78" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
          <path d="M60 60 C56 66, 56 72, 60 72 C64 72, 64 66, 60 60 Z" fill="#1e293b" />
        </svg>
      );

    case 'soda-stream':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Carbonator Stand */}
          <path d="M32 22 L76 22 L76 42 L54 42 L54 90 L86 90 L86 102 L32 102 Z" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          {/* Fizz Button on Top */}
          <rect x="46" y="16" width="18" height="6" rx="2" fill="#38bdf8" />
          {/* Clear Fizzing Bottle */}
          <rect x="58" y="42" width="24" height="46" rx="10" fill="#bae6fd" fillOpacity="0.85" stroke="#0284c7" strokeWidth="2" />
          {/* Bubbles */}
          <circle cx="66" cy="76" r="2.5" fill="#ffffff" />
          <circle cx="74" cy="68" r="3" fill="#ffffff" />
          <circle cx="68" cy="58" r="2" fill="#ffffff" />
          <circle cx="72" cy="50" r="2.5" fill="#ffffff" />
        </svg>
      );

    case 'hearing-protection':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* Mandatory Blue Sign Background */}
          <circle cx="60" cy="54" r="34" fill="#1d4ed8" stroke="#ffffff" strokeWidth="3" />
          {/* Corded Hi-Vis Foam Earplugs */}
          <path d="M36 74 C36 104, 84 104, 84 74" stroke="#38bdf8" strokeWidth="3.5" fill="none" />
          <rect x="28" y="44" width="16" height="30" rx="8" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
          <rect x="76" y="44" width="16" height="30" rx="8" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
          {/* Sound Wave Bars Blocked */}
          <path d="M52 44 V64 M60 38 V70 M68 44 V64" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <rect x="20" y="20" width="80" height="80" rx="14" fill="#6366f1" />
        </svg>
      );
  }
};
