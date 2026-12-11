export type ItemCategory = 'HSE' | 'Prize';

export type TierNumber = 1 | 2 | 3 | 4;

export interface TierMeta {
  tier: TierNumber;
  name: string;
  paceLabel: string;
  secondsPerItem: number; // default ~2.0s -> 1.5s -> 1.1s -> 0.8s
  badgeColor: string;
  glowColor: string;
  whyDifficultyRises: string;
}

export interface BeltItem {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  category: ItemCategory;
  tier: TierNumber;
  description: string;
  memoryTrap?: string;
  quantityTrap?: string;
}

export interface ConveyorBeltConfig {
  id: 'belt-1' | 'belt-2';
  title: string;
  defaultContestantName: string;
  suggestedNames: string[];
  subtitle: string;
  tiers: Record<TierNumber, TierMeta>;
  items: BeltItem[];
}

export const TIER_DEFAULTS: Record<TierNumber, Omit<TierMeta, 'whyDifficultyRises'>> = {
  1: {
    tier: 1,
    name: 'Tier 1 — Warm-Up',
    paceLabel: 'Slow Pace',
    secondsPerItem: 4.4,
    badgeColor: 'from-emerald-500 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.5)',
  },
  2: {
    tier: 2,
    name: 'Tier 2 — Pick Up the Pace',
    paceLabel: 'Medium Pace',
    secondsPerItem: 3.5,
    badgeColor: 'from-amber-500 to-orange-600',
    glowColor: 'rgba(245, 158, 11, 0.55)',
  },
  3: {
    tier: 3,
    name: 'Tier 3 — Fast Lane',
    paceLabel: 'Brisk Pace',
    secondsPerItem: 2.8,
    badgeColor: 'from-orange-500 to-red-600',
    glowColor: 'rgba(239, 68, 68, 0.6)',
  },
  4: {
    tier: 4,
    name: 'Tier 4 — Lightning Round',
    paceLabel: 'Top Speed',
    secondsPerItem: 2.1,
    badgeColor: 'from-fuchsia-600 via-pink-600 to-rose-600',
    glowColor: 'rgba(236, 72, 153, 0.75)',
  },
};

export const CONVEYOR_BELTS: ConveyorBeltConfig[] = [
  {
    id: 'belt-1',
    title: 'Conveyor Belt 1',
    defaultContestantName: 'Contestant 1',
    suggestedNames: ['Contestant 1', 'Phil', 'Nick', 'Richard'],
    subtitle: "HSE & Classic Generation Game Mix — Dressings, LOTO, Chocolates & Fondue",
    tiers: {
      1: {
        ...TIER_DEFAULTS[1],
        whyDifficultyRises: 'Distinct, bulky shapes that are easy to spot and name at a slow crawl.',
      },
      2: {
        ...TIER_DEFAULTS[2],
        whyDifficultyRises: 'Smaller items and everyday visual clutter; players must catch "assorted" vs. single items.',
      },
      3: {
        ...TIER_DEFAULTS[3],
        whyDifficultyRises: 'Multi-piece LOTO kit, a specific quantity (5), and classic PPE/Generation Game staples moving faster.',
      },
      4: {
        ...TIER_DEFAULTS[4],
        whyDifficultyRises: 'Count shifts (3 vs. 5) and glove type shifts (blue nitrile vs. plastic) mixed with retro prizes at top speed.',
      },
    },
    items: [
      // TIER 1: Warm-Up (Slow)
      {
        id: 'unisex-dressing-gown',
        order: 1,
        name: 'Unisex Dressing Gown',
        shortLabel: 'UNISEX DRESSING GOWN',
        category: 'Prize',
        tier: 1,
        description: 'A soft, plush white fluffy terrycloth unisex dressing gown on a wooden hanger.',
        memoryTrap: 'Must specify "Unisex" (or dressing gown) — don\'t confuse with Belt 2\'s velvet gown!',
      },
      {
        id: 'teasmade',
        order: 2,
        name: 'Teasmade (Teas Maker)',
        shortLabel: 'TEAS MAKER (TEASMADE)',
        category: 'Prize',
        tier: 1,
        description: 'A classic vintage bedside automatic tea maker with analogue alarm clock, lamp, and ceramic teapot.',
        memoryTrap: 'Classic 1970s Generation Game staple prize.',
      },
      {
        id: 'aed-machine',
        order: 3,
        name: 'AED Machine',
        shortLabel: 'AED MACHINE',
        category: 'HSE',
        tier: 1,
        description: 'A bright yellow and red Automated External Defibrillator in its carry case with heart lightning symbol.',
        memoryTrap: 'Distinct from the green First Aid Kit in Tier 4.',
      },
      {
        id: 'cuddly-toy',
        order: 4,
        name: 'Cuddly Toy',
        shortLabel: 'CUDDLY TOY',
        category: 'Prize',
        tier: 1,
        description: 'A large fluffy brown teddy bear wearing a festive red bow tie ("Didn\'t they do well!").',
        memoryTrap: 'Single cuddly toy on Belt 1 (vs. 2 cuddly toys on Belt 2).',
        quantityTrap: '1 Cuddly Toy',
      },

      // TIER 2: Pick Up the Pace (Medium)
      {
        id: 'plastic-gloves',
        order: 5,
        name: 'Plastic Gloves',
        shortLabel: 'PLASTIC GLOVES',
        category: 'HSE',
        tier: 2,
        description: 'A cardboard dispenser box of disposable plastic gloves with gloves peeking out the top.',
        memoryTrap: 'Trap! Tier 2 has "Plastic Gloves" while Tier 4 has "Blue Nitrile Gloves".',
      },
      {
        id: 'assorted-plasters',
        order: 6,
        name: 'Assorted Plasters',
        shortLabel: 'ASSORTED PLASTERS',
        category: 'HSE',
        tier: 2,
        description: 'A box and spread of multicolored medical sticking plasters in assorted shapes and sizes.',
        memoryTrap: 'First of two "Assorted" items in Tier 2.',
      },
      {
        id: 'eye-protection-sign',
        order: 7,
        name: 'Eye Protection Sign',
        shortLabel: 'EYE PROTECTION SIGN',
        category: 'HSE',
        tier: 2,
        description: 'A blue circular mandatory industrial safety sign reading "WEAR EYE PROTECTION" with white goggles icon.',
        memoryTrap: 'It\'s a mandatory SIGN, not a pair of goggles itself!',
      },
      {
        id: 'assorted-biscuits-1',
        order: 8,
        name: 'Assorted Biscuits',
        shortLabel: 'ASSORTED BISCUITS',
        category: 'Prize',
        tier: 2,
        description: 'An open tin and packs displaying digestive, custard cream, bourbon, and jam ring biscuits.',
        memoryTrap: 'Second "Assorted" item in Tier 2 — easy to blend with chocolates.',
      },

      // TIER 3: Fast Lane (Brisk)
      {
        id: 'lock-tag-try-kit',
        order: 9,
        name: 'Lock, Tag, Try Kit',
        shortLabel: 'LOCK, TAG, TRY KIT',
        category: 'HSE',
        tier: 3,
        description: 'A red LOTO safety kit box complete with padlock, steel multi-hasp, and "DO NOT OPERATE" tag.',
        memoryTrap: 'Full 3-part name: "Lock, Tag, Try Kit".',
      },
      {
        id: '5-boxes-chocolates',
        order: 10,
        name: '5 Boxes of Chocolates',
        shortLabel: '5 BOXES OF CHOCOLATES',
        category: 'Prize',
        tier: 3,
        description: 'A neat stack of five colorful ribbon-tied luxury chocolate gift boxes.',
        memoryTrap: 'Exact count trap! 5 boxes here in Tier 3, followed by 3 boxes in Tier 4.',
        quantityTrap: 'Exact count: 5 Boxes',
      },
      {
        id: 'steel-toe-boots',
        order: 11,
        name: 'Steel Toe Cap Boots',
        shortLabel: 'STEEL TOE CAP BOOTS',
        category: 'HSE',
        tier: 3,
        description: 'A rugged pair of dark leather industrial safety boots with exposed steel toe cap cutaway highlight.',
        memoryTrap: 'Classic PPE footwear moving at brisk speed.',
      },
      {
        id: 'high-vis-vest',
        order: 12,
        name: 'High-Vis Vest',
        shortLabel: 'HIGH-VIS VEST',
        category: 'HSE',
        tier: 3,
        description: 'A fluorescent neon yellow-green safety waistcoat with twin silver retroreflective bands.',
        memoryTrap: 'High-visibility yellow vest at the end of Tier 3.',
      },

      // TIER 4: Lightning Round (Top Speed)
      {
        id: 'blue-nitrile-gloves',
        order: 13,
        name: 'Blue Nitrile Gloves',
        shortLabel: 'BLUE NITRILE GLOVES',
        category: 'HSE',
        tier: 4,
        description: 'A pair of heavy-duty cobalt blue chemical-resistant nitrile gloves.',
        memoryTrap: 'Specific colour & material shift from Tier 2\'s "Plastic Gloves"!',
      },
      {
        id: '3-boxes-chocolates',
        order: 14,
        name: '3 Boxes of Chocolates',
        shortLabel: '3 BOXES OF CHOCOLATES',
        category: 'Prize',
        tier: 4,
        description: 'Three gold-and-purple luxury chocolate boxes stacked together.',
        memoryTrap: 'Exact count shift! 3 boxes here vs. 5 boxes in Tier 3.',
        quantityTrap: 'Exact count: 3 Boxes',
      },
      {
        id: 'ear-defenders',
        order: 15,
        name: 'Ear Defenders',
        shortLabel: 'EAR DEFENDERS',
        category: 'HSE',
        tier: 4,
        description: 'Padded red-and-black industrial over-ear noise-cancelling ear defenders.',
        memoryTrap: 'Flashes past right before the Fondue Set.',
      },
      {
        id: 'fondue-set',
        order: 16,
        name: 'Fondue Set',
        shortLabel: 'FONDUE SET',
        category: 'Prize',
        tier: 4,
        description: 'A retro 1970s orange enamel cheese/chocolate fondue pot over a spirit burner with 4 forks.',
        memoryTrap: 'Iconic Generation Game retro kitchen prize.',
      },
      {
        id: 'first-aid-kit',
        order: 17,
        name: 'First Aid Kit',
        shortLabel: 'FIRST AID KIT',
        category: 'HSE',
        tier: 4,
        description: 'A green workplace first aid case with a bold white cross and medical supplies.',
        memoryTrap: 'Final item on Belt 1 — don\'t conflate with the AED Machine or Assorted Plasters!',
      },
    ],
  },
  {
    id: 'belt-2',
    title: 'Conveyor Belt 2',
    defaultContestantName: 'Contestant 2',
    suggestedNames: ['Contestant 2', 'Nick', 'Richard', 'Phil'],
    subtitle: "HSE & Classic Generation Game Mix — Hostess Trolley, Goggles, Nitrile Pairs & SodaStream",
    tiers: {
      1: {
        ...TIER_DEFAULTS[1],
        whyDifficultyRises: 'Familiar large objects with clear HSE vs. classic 70s prize contrast.',
      },
      2: {
        ...TIER_DEFAULTS[2],
        whyDifficultyRises: 'Mixes floor hazard signage and eyewear with kitchen prizes as belt speed increases.',
      },
      3: {
        ...TIER_DEFAULTS[3],
        whyDifficultyRises: 'Specific pair count (4 pairs) and similar-looking items ("safety goggles" vs. "bump cap", "biscuits" vs. "chocolates").',
      },
      4: {
        ...TIER_DEFAULTS[4],
        whyDifficultyRises: 'Rapid-fire counts (2 cuddly toys) and closely related HSE gear that tests recall under pressure.',
      },
    },
    items: [
      // TIER 1: Warm-Up (Slow)
      {
        id: 'hostess-trolley',
        order: 1,
        name: 'Hostess Trolley',
        shortLabel: 'HOSTESS TROLLEY',
        category: 'Prize',
        tier: 1,
        description: 'A traditional three-tier heated woodgrain and brass food trolley on casters with glass doors.',
        memoryTrap: 'The ultimate Generation Game grand prize opener.',
      },
      {
        id: 'fire-extinguisher',
        order: 2,
        name: 'Fire Extinguisher',
        shortLabel: 'FIRE EXTINGUISHER',
        category: 'HSE',
        tier: 1,
        description: 'A bright red industrial fire extinguisher cylinder with discharge hose, horn, and pressure gauge.',
        memoryTrap: 'Core fire safety equipment in Tier 1.',
      },
      {
        id: 'velvet-dressing-gown',
        order: 3,
        name: 'Velvet Dressing Gown',
        shortLabel: 'VELVET DRESSING GOWN',
        category: 'Prize',
        tier: 1,
        description: 'A luxurious royal blue velvet dressing gown with gold braided trim and belt on a hanger.',
        memoryTrap: 'Must specify "Velvet" (vs. Belt 1\'s Unisex white terrycloth gown).',
      },
      {
        id: 'electric-kettle',
        order: 4,
        name: 'Electric Kettle',
        shortLabel: 'ELECTRIC KETTLE',
        category: 'Prize',
        tier: 1,
        description: 'A polished stainless steel cordless electric jug kettle with illuminated water window.',
        memoryTrap: 'First of three kitchen appliances on Belt 2 (Kettle, Toaster, Sandwich Maker).',
      },

      // TIER 2: Pick Up the Pace (Medium)
      {
        id: 'safety-goggles',
        order: 5,
        name: 'Safety Goggles',
        shortLabel: 'SAFETY GOGGLES',
        category: 'HSE',
        tier: 2,
        description: 'Clear wrap-around polycarbonate industrial safety goggles with adjustable elastic strap.',
        memoryTrap: 'Actual physical goggles (unlike Belt 1\'s Eye Protection Sign).',
      },
      {
        id: 'assorted-chocolates',
        order: 6,
        name: 'Assorted Chocolates',
        shortLabel: 'ASSORTED CHOCOLATES',
        category: 'Prize',
        tier: 2,
        description: 'Several colorful fancy chocolate selection boxes and festive ribboned tins.',
        memoryTrap: '"Assorted Chocolates" in Tier 2 vs. "Assorted Biscuits" in Tier 3!',
      },
      {
        id: 'wet-floor-sign',
        order: 7,
        name: 'Wet Floor Sign',
        shortLabel: 'WET FLOOR SIGN',
        category: 'HSE',
        tier: 2,
        description: 'A bright yellow folding A-frame floor cone reading "CAUTION WET FLOOR" with slipping figure.',
        memoryTrap: 'Classic workplace slip-hazard sign.',
      },
      {
        id: '4-slice-toaster',
        order: 8,
        name: '4-Slice Toaster',
        shortLabel: '4-SLICE TOASTER',
        category: 'Prize',
        tier: 2,
        description: 'A gleaming chrome four-slice electric toaster with toast popping up.',
        memoryTrap: 'Second kitchen appliance — don\'t confuse with the Sandwich Maker in Tier 3!',
      },

      // TIER 3: Fast Lane (Brisk)
      {
        id: '4-pairs-nitrile-gloves',
        order: 9,
        name: '4 Pairs of Nitrile Gloves',
        shortLabel: '4 PAIRS OF NITRILE GLOVES',
        category: 'HSE',
        tier: 3,
        description: 'Four neat pairs of bright blue disposable nitrile work gloves arranged side by side.',
        memoryTrap: 'Exact pair count: 4 PAIRS of nitrile gloves!',
        quantityTrap: 'Exact count: 4 Pairs',
      },
      {
        id: 'lockout-padlock',
        order: 10,
        name: 'Lockout Padlock & Tag',
        shortLabel: 'LOCKOUT PADLOCK & TAG',
        category: 'HSE',
        tier: 3,
        description: 'A red insulated safety lockout padlock attached to a striped "DANGER LOCKED OUT" tag.',
        memoryTrap: 'Single lockout padlock & tag (vs. Belt 1\'s full Lock, Tag, Try Kit box).',
      },
      {
        id: 'sandwich-maker',
        order: 11,
        name: 'Sandwich Maker',
        shortLabel: 'SANDWICH MAKER',
        category: 'Prize',
        tier: 3,
        description: 'A compact electric toasted sandwich maker with red/green indicator lights and hot toasties.',
        memoryTrap: 'Third heated kitchen appliance after Kettle and Toaster.',
      },
      {
        id: 'bump-cap',
        order: 12,
        name: 'Bump Cap',
        shortLabel: 'BUMP CAP',
        category: 'HSE',
        tier: 3,
        description: 'A navy blue industrial protective baseball-style ABS bump cap with reflective trim.',
        memoryTrap: 'It\'s a "Bump Cap" (baseball style), not a full construction hard hat!',
      },
      {
        id: 'assorted-biscuits-2',
        order: 13,
        name: 'Assorted Biscuits',
        shortLabel: 'ASSORTED BISCUITS',
        category: 'Prize',
        tier: 3,
        description: 'An open decorative biscuit tin filled with golden shortbreads and chocolate digestives.',
        memoryTrap: 'Watch out: Tier 2 had Assorted Chocolates; Tier 3 has Assorted Biscuits.',
      },

      // TIER 4: Lightning Round (Top Speed)
      {
        id: 'yellow-hazard-tape',
        order: 14,
        name: 'Yellow Hazard Tape',
        shortLabel: 'YELLOW HAZARD TAPE',
        category: 'HSE',
        tier: 4,
        description: 'A thick roll of black-and-yellow diagonal striped hazard warning barrier tape.',
        memoryTrap: 'Opens the top-speed Lightning Round.',
      },
      {
        id: '2-cuddly-toys',
        order: 15,
        name: '2 Cuddly Toys',
        shortLabel: '2 CUDDLY TOYS',
        category: 'Prize',
        tier: 4,
        description: 'Two cute fluffy teddy bears sitting side by side wearing red and blue bows.',
        memoryTrap: 'Exact count trap: TWO cuddly toys on Belt 2 (vs. 1 on Belt 1)!',
        quantityTrap: 'Exact count: 2 Cuddly Toys',
      },
      {
        id: 'chemical-splash-apron',
        order: 16,
        name: 'Chemical Splash Apron',
        shortLabel: 'CHEMICAL SPLASH APRON',
        category: 'HSE',
        tier: 4,
        description: 'A dark emerald-green heavy-duty waterproof PVC chemical splash apron with hazard badge.',
        memoryTrap: 'Easy to misremember as a dressing gown or high-vis vest at top speed.',
      },
      {
        id: 'soda-stream',
        order: 17,
        name: 'SodaStream Machine',
        shortLabel: 'SODA STREAM MACHINE',
        category: 'Prize',
        tier: 4,
        description: 'A countertop sparkling water carbonator machine with fizzing reusable bottle.',
        memoryTrap: 'Classic retro-modern fizzy drinks maker.',
      },
      {
        id: 'hearing-protection',
        order: 18,
        name: 'Hearing Protection',
        shortLabel: 'HEARING PROTECTION',
        category: 'HSE',
        tier: 4,
        description: 'Hi-vis corded foam ear plugs with a mandatory blue "WEAR HEARING PROTECTION" emblem.',
        memoryTrap: 'Final item on Belt 2 — flashes past right after the SodaStream!',
      },
    ],
  },
];
