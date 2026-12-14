// Content for the home decor style quiz.
// Edit the copy here. Each answer adds points to one or more styles,
// and the style with the most points is the visitor's result.

export interface QuizStyle {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  // Hex colors shown as the style's palette.
  palette: string[];
  tips: string[];
  // Words in a product's title, summary or bestFor that suggest it suits this style.
  // A product can also be tagged directly with `styles: ["boho"]` in its front matter.
  keywords: string[];
}

export interface QuizOption {
  label: string;
  score: Record<string, number>;
  // Optional picture (inline SVG, drawn in this file). Options with a picture are shown as image tiles.
  svg?: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: QuizOption[];
}

export const quizStyles: QuizStyle[] = [
  {
    slug: 'farmhouse',
    title: 'Cozy Farmhouse',
    tagline: 'Warm, lived-in and welcoming.',
    description:
      'You like rooms that feel like a hug: natural wood, soft textiles and handmade touches. Nothing has to be perfect, as long as it feels like home.',
    palette: ['#F3EBDD', '#C9B79C', '#8A9A7B', '#5B4636', '#FFFFFF'],
    tips: [
      'Mix wood tones with cream and a soft green or grey.',
      'Layer a knit or cotton throw over the sofa or bed.',
      'Group small decor on a tray or table runner so it looks styled, not scattered.',
    ],
    keywords: ['wood', 'rustic', 'linen', 'lace', 'cotton', 'crochet', 'blanket', 'runner', 'farmhouse', 'tray', 'cozy', 'fleece'],
  },
  {
    slug: 'boho',
    title: 'Boho Natural',
    tagline: 'Relaxed, layered and full of texture.',
    description:
      'You like a collected look: woven textures, warm earthy colors and plenty of plants. Your rooms feel personal and a little free-spirited.',
    palette: ['#E9D8C4', '#C26A4A', '#D9A441', '#7A8B5C', '#5A3E2B'],
    tips: [
      'Mix two or three natural textures, such as rattan, jute and crochet.',
      'Pick one or two warm accents like terracotta or mustard and repeat them around the room.',
      'Add plants or dried stems at different heights.',
    ],
    keywords: ['boho', 'crochet', 'woven', 'rattan', 'macrame', 'jute', 'natural', 'fringe', 'lace', 'beige'],
  },
  {
    slug: 'minimal',
    title: 'Modern Minimal',
    tagline: 'Clean, calm and uncluttered.',
    description:
      'You like space to breathe: simple shapes, a restrained palette and a few well-chosen pieces instead of many small ones.',
    palette: ['#F5F5F3', '#D6D6D2', '#8E9196', '#2B2D31', '#B08D57'],
    tips: [
      'Stick to two or three colors and one accent.',
      'Keep surfaces mostly clear and group items in odd numbers.',
      'Choose fewer, better pieces and give each one room to stand out.',
    ],
    keywords: ['modern', 'minimal', 'simple', 'sleek', 'metal', 'geometric', 'black', 'white', 'clean'],
  },
  {
    slug: 'classic',
    title: 'Classic Elegant',
    tagline: 'Polished, rich and timeless.',
    description:
      'You like a put-together room: deep colors, soft luxe fabrics and a little metallic shine that never feels dated.',
    palette: ['#F6F1E7', '#1F3A5F', '#B8913F', '#2F5D50', '#6B1F2A'],
    tips: [
      'Pair a deep color such as navy or green with warm gold or brass accents.',
      'Choose full-length curtains and a coordinated bedding set for a tailored look.',
      'Use symmetry, such as a pair of lamps or two matching frames.',
    ],
    keywords: ['elegant', 'velvet', 'gold', 'brass', 'luxury', 'ruffle', 'curtain', 'comforter', 'ceramic', 'figurine'],
  },
  {
    slug: 'festive',
    title: 'Playful & Festive',
    tagline: 'Cheerful, bold and ready for every season.',
    description:
      'You decorate for fun. Seasonal pieces, bright colors and playful details make your home feel like a celebration all year.',
    palette: ['#C8102E', '#1F6F43', '#F4C430', '#FFFFFF', '#14202B'],
    tips: [
      'Pick one color scheme per season so it feels planned, not random.',
      'Group small seasonal pieces on a tray or shelf for a tidy display.',
      'Keep a neutral base so swapping decor is quick and easy.',
    ],
    keywords: ['christmas', 'halloween', 'holiday', 'festive', 'seasonal', 'snowman', 'gnome', 'ghost', 'sign', 'door', 'neon'],
  },
];

// ---------------------------------------------------------------------------
// Illustrations for the picture questions. Drawn here as simple SVG, so there
// are no photo rights to worry about and nothing extra to download.
// ---------------------------------------------------------------------------
const art = (inner: string) =>
  `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;

const scenes: Record<string, string> = {
  farmhouse: art(`
    <rect width="200" height="150" fill="#F3EBDD"/>
    <path d="M0 22H200M0 44H200M0 66H200M0 88H200" stroke="#E2D5BD" stroke-width="1"/>
    <rect y="104" width="200" height="46" fill="#B98F62"/>
    <path d="M0 118H200M0 132H200M50 104V118M120 104V118M30 118V132M90 118V132M160 118V132M60 132V150M130 132V150" stroke="#9C7549" stroke-width="1"/>
    <rect x="146" y="42" width="44" height="5" rx="1" fill="#5B4636"/>
    <rect x="160" y="22" width="16" height="20" rx="2" fill="#FFF6DF" stroke="#5B4636" stroke-width="2"/>
    <path d="M164 22q4-9 8 0" fill="none" stroke="#5B4636" stroke-width="2"/>
    <rect x="28" y="58" width="102" height="28" rx="8" fill="#E8DCC6"/>
    <rect x="20" y="74" width="118" height="32" rx="8" fill="#EFE6D6"/>
    <rect x="14" y="68" width="18" height="38" rx="7" fill="#E8DCC6"/>
    <rect x="126" y="68" width="18" height="38" rx="7" fill="#E8DCC6"/>
    <rect x="36" y="62" width="30" height="24" rx="5" fill="#8A9A7B"/>
    <path d="M96 76h30v28H96z" fill="#C9B79C"/>
    <path d="M96 84h30M96 92h30M104 76v28M114 76v28" stroke="#B5A284" stroke-width="1.5"/>
    <rect x="26" y="106" width="6" height="8" fill="#5B4636"/><rect x="120" y="106" width="6" height="8" fill="#5B4636"/>
    <rect x="164" y="112" width="18" height="16" rx="2" fill="#8A6A47"/>
    <path d="M173 112c-8-6-10-14-6-20c6 2 8 8 6 12c2-6 6-10 10-10c2 8-2 14-10 18z" fill="#8A9A7B"/>`),
  boho: art(`
    <rect width="200" height="150" fill="#E9D8C4"/>
    <rect y="108" width="200" height="42" fill="#D8BE9B"/>
    <ellipse cx="100" cy="130" rx="86" ry="13" fill="#F4E7D3"/>
    <path d="M32 130h136M44 124h112M44 136h112" stroke="#C26A4A" stroke-width="3"/>
    <path d="M150 98V50a18 18 0 0 1 36 0v48z" fill="#FFF3E0" stroke="#5A3E2B" stroke-width="3"/>
    <path d="M118 0v32" stroke="#5A3E2B" stroke-width="2"/>
    <rect x="109" y="32" width="18" height="14" rx="3" fill="#C26A4A"/>
    <path d="M118 46c-18 2-22 18-24 26M118 46c0 14-2 22 0 30M118 46c18 2 22 18 24 26" fill="none" stroke="#7A8B5C" stroke-width="3" stroke-linecap="round"/>
    <circle cx="62" cy="84" r="30" fill="#D9A441"/>
    <circle cx="62" cy="84" r="24" fill="#E9C37A" stroke="#B8832A" stroke-width="2" stroke-dasharray="3 3"/>
    <ellipse cx="62" cy="98" rx="20" ry="9" fill="#C26A4A"/>
    <path d="M44 112l-6 16M80 112l6 16" stroke="#5A3E2B" stroke-width="3" stroke-linecap="round"/>
    <rect x="142" y="112" width="20" height="18" rx="3" fill="#C26A4A"/>
    <path d="M152 112c-10-6-12-16-8-24c6 4 8 10 8 16c0-8 4-14 12-16c2 10-2 20-12 24z" fill="#7A8B5C"/>`),
  minimal: art(`
    <rect width="200" height="150" fill="#F5F5F3"/>
    <rect y="110" width="200" height="40" fill="#D6D6D2"/>
    <rect x="58" y="18" width="84" height="44" fill="#FFFFFF" stroke="#2B2D31" stroke-width="2"/>
    <rect x="78" y="32" width="44" height="16" fill="#2B2D31"/>
    <rect x="36" y="70" width="112" height="16" rx="3" fill="#A6A9AE"/>
    <rect x="36" y="84" width="112" height="24" rx="3" fill="#8E9196"/>
    <rect x="44" y="108" width="3" height="8" fill="#2B2D31"/><rect x="137" y="108" width="3" height="8" fill="#2B2D31"/>
    <circle cx="170" cy="96" r="12" fill="#B08D57"/>
    <rect x="169" y="108" width="2" height="12" fill="#2B2D31"/>
    <path d="M16 124V50q12-10 28 0" fill="none" stroke="#2B2D31" stroke-width="2"/>
    <circle cx="46" cy="52" r="5" fill="#2B2D31"/>`),
  classic: art(`
    <rect width="200" height="150" fill="#F6F1E7"/>
    <rect y="110" width="200" height="40" fill="#8C6B4A"/>
    <rect y="6" width="200" height="3" fill="#B8913F"/>
    <rect x="0" y="9" width="32" height="100" rx="3" fill="#2F5D50"/>
    <rect x="168" y="9" width="32" height="100" rx="3" fill="#2F5D50"/>
    <path d="M8 9v100M16 9v100M24 9v100M176 9v100M184 9v100M192 9v100" stroke="#244A40" stroke-width="1.5"/>
    <rect x="62" y="24" width="30" height="38" fill="#FFFFFF" stroke="#B8913F" stroke-width="3"/>
    <rect x="108" y="24" width="30" height="38" fill="#FFFFFF" stroke="#B8913F" stroke-width="3"/>
    <rect x="68" y="32" width="18" height="22" fill="#E9DFC9"/><rect x="114" y="32" width="18" height="22" fill="#E9DFC9"/>
    <rect x="44" y="62" width="112" height="24" rx="9" fill="#2A4A75"/>
    <rect x="38" y="76" width="124" height="32" rx="7" fill="#1F3A5F"/>
    <g fill="#B8913F"><circle cx="64" cy="72" r="1.8"/><circle cx="84" cy="72" r="1.8"/><circle cx="104" cy="72" r="1.8"/><circle cx="124" cy="72" r="1.8"/><circle cx="144" cy="72" r="1.8"/></g>
    <rect x="46" y="108" width="4" height="9" fill="#B8913F"/><rect x="150" y="108" width="4" height="9" fill="#B8913F"/>
    <path d="M96 118h8l-2 6h-4z" fill="#B8913F"/>`),
  festive: art(`
    <rect width="200" height="150" fill="#F8F1E7"/>
    <rect y="112" width="200" height="38" fill="#6B3A2A"/>
    <path d="M0 18Q50 50 100 18T200 18" fill="none" stroke="#1F6F43" stroke-width="6"/>
    <g fill="#C8102E"><circle cx="25" cy="32" r="3.5"/><circle cx="75" cy="34" r="3.5"/><circle cx="125" cy="34" r="3.5"/><circle cx="175" cy="32" r="3.5"/></g>
    <polygon points="100,26 103,34 112,34 105,39 108,47 100,42 92,47 95,39 88,34 97,34" fill="#F4C430"/>
    <path d="M100 38L80 66H120Z" fill="#1F6F43"/>
    <path d="M100 54L74 90H126Z" fill="#23804F"/>
    <path d="M100 74L66 114H134Z" fill="#1F6F43"/>
    <rect x="96" y="112" width="8" height="8" fill="#5B4636"/>
    <g><circle cx="92" cy="64" r="3.2" fill="#C8102E"/><circle cx="108" cy="82" r="3.2" fill="#F4C430"/><circle cx="86" cy="98" r="3.2" fill="#F4C430"/><circle cx="112" cy="104" r="3.2" fill="#C8102E"/></g>
    <rect x="144" y="98" width="26" height="22" fill="#C8102E"/><rect x="155" y="98" width="4" height="22" fill="#F4C430"/>
    <rect x="30" y="104" width="22" height="16" fill="#F4C430"/><rect x="39" y="104" width="4" height="16" fill="#C8102E"/>`),
};

const swatches = (slug: string) => {
  const colors = quizStyles.find((s) => s.slug === slug)?.palette ?? [];
  return art(
    colors.map((c, i) => `<rect x="${i * 40}" width="40" height="150" fill="${c}"/>`).join('') +
      `<rect width="200" height="150" fill="none" stroke="#00000014" stroke-width="2"/>`,
  );
};

const textures: Record<string, string> = {
  farmhouse: art(`
    <defs><pattern id="tx-knit" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M3 2l4 6 4-6M3 9l4 6 4-6" fill="none" stroke="#C9B79C" stroke-width="2.4" stroke-linecap="round"/></pattern></defs>
    <rect width="200" height="150" fill="#F3EBDD"/><rect width="200" height="112" fill="url(#tx-knit)"/>
    <rect y="112" width="200" height="38" fill="#B98F62"/>
    <path d="M0 124H200M0 138H200M40 112V124M120 112V124M80 124V138M160 124V138" stroke="#9C7549" stroke-width="1.2"/>`),
  boho: art(`
    <rect width="200" height="150" fill="#D9A441"/>
    <defs><pattern id="tx-weave" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#E9C37A"/><rect x="12" y="12" width="12" height="12" fill="#E9C37A"/><rect x="12" width="12" height="12" fill="#B8832A"/><rect y="12" width="12" height="12" fill="#B8832A"/><path d="M0 6H24M0 18H24M6 0V24M18 0V24" stroke="#8F6420" stroke-width="1" opacity=".5"/></pattern></defs>
    <rect width="200" height="150" fill="url(#tx-weave)"/>
    <path d="M0 140h200" stroke="#C26A4A" stroke-width="10"/><g stroke="#E9D8C4" stroke-width="3"><path d="M20 135v14M44 135v14M68 135v14M92 135v14M116 135v14M140 135v14M164 135v14M188 135v14"/></g>`),
  minimal: art(`
    <rect width="200" height="150" fill="#E6E6E3"/>
    <rect y="96" width="200" height="54" fill="#D6D6D2"/>
    <circle cx="100" cy="52" r="30" fill="#F5F5F3" stroke="#8E9196" stroke-width="2"/>
    <path d="M30 108H170" stroke="#2B2D31" stroke-width="2"/>
    <rect x="30" y="118" width="60" height="6" fill="#8E9196"/>`),
  classic: art(`
    <rect width="200" height="150" fill="#F6F1E7"/>
    <path d="M0 40C40 64 70 18 110 48S170 74 200 38" fill="none" stroke="#B8913F" stroke-width="1.8"/>
    <path d="M0 98C30 84 64 116 104 96S168 78 200 104" fill="none" stroke="#9A9A98" stroke-width="1.4"/>
    <path d="M60 0C70 30 52 54 70 84S96 120 88 150" fill="none" stroke="#C9C2B2" stroke-width="1.4"/>
    <path d="M140 0C128 28 150 60 132 90S150 126 146 150" fill="none" stroke="#B8913F" stroke-width="1" opacity=".7"/>
    <rect y="132" width="200" height="12" fill="#B8913F"/>`),
  festive: art(`
    <defs><pattern id="tx-plaid" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#C8102E"/><rect y="12" width="40" height="14" fill="#1F6F43" opacity=".85"/><rect x="12" width="14" height="40" fill="#1F6F43" opacity=".85"/><path d="M0 19H40M19 0V40" stroke="#FFFFFF" stroke-width="1.5"/></pattern></defs>
    <rect width="200" height="150" fill="url(#tx-plaid)"/>
    <g fill="#F4C430"><polygon points="40,30 42,36 48,36 43,40 45,46 40,42 35,46 37,40 32,36 38,36"/><polygon points="150,100 152,106 158,106 153,110 155,116 150,112 145,116 147,110 142,106 148,106"/><polygon points="160,26 161.5,30 166,30 162.5,33 164,37 160,34.5 156,37 157.5,33 154,30 158.5,30"/></g>`),
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'room',
    text: 'Which room would you love to walk into?',
    options: [
      { label: 'Warm and rustic', svg: scenes.farmhouse, score: { farmhouse: 3 } },
      { label: 'Layered and earthy', svg: scenes.boho, score: { boho: 3 } },
      { label: 'Clean and calm', svg: scenes.minimal, score: { minimal: 3 } },
      { label: 'Rich and elegant', svg: scenes.classic, score: { classic: 3 } },
      { label: 'Bright and festive', svg: scenes.festive, score: { festive: 3 } },
    ],
  },
  {
    id: 'morning',
    text: 'Pick your perfect Saturday morning.',
    options: [
      { label: 'Fresh bread and coffee in a sunny kitchen', score: { farmhouse: 2, classic: 1 } },
      { label: 'A slow start with plants, music and a good book', score: { boho: 2, minimal: 1 } },
      { label: 'Clean counters and one really good espresso', score: { minimal: 2, classic: 1 } },
      { label: 'Brunch with friends and a loud playlist', score: { festive: 2, boho: 1 } },
    ],
  },
  {
    id: 'colors',
    text: 'Which color palette feels like home?',
    options: [
      { label: 'Cream, wood and sage', svg: swatches('farmhouse'), score: { farmhouse: 2, boho: 1 } },
      { label: 'Terracotta, mustard and olive', svg: swatches('boho'), score: { boho: 2, farmhouse: 1 } },
      { label: 'White, grey and black', svg: swatches('minimal'), score: { minimal: 2 } },
      { label: 'Navy, gold and deep green', svg: swatches('classic'), score: { classic: 2 } },
      { label: 'Red, green and gold', svg: swatches('festive'), score: { festive: 2 } },
    ],
  },
  {
    id: 'blanket',
    text: 'Your ideal sofa blanket is...',
    options: [
      { label: 'A chunky knit in cream', score: { farmhouse: 2, minimal: 1 } },
      { label: 'A woven throw with fringe', score: { boho: 2 } },
      { label: 'Smooth, neutral and folded neatly', score: { minimal: 2, classic: 1 } },
      { label: 'Soft velvet in a rich shade', score: { classic: 2, festive: 1 } },
      { label: 'Plaid and cheerful', score: { festive: 2, farmhouse: 1 } },
    ],
  },
  {
    id: 'texture',
    text: 'Which texture would you touch first?',
    options: [
      { label: 'Chunky knit and wood', svg: textures.farmhouse, score: { farmhouse: 2 } },
      { label: 'Woven rattan and jute', svg: textures.boho, score: { boho: 2 } },
      { label: 'Smooth and matte', svg: textures.minimal, score: { minimal: 2 } },
      { label: 'Marble and brass', svg: textures.classic, score: { classic: 2 } },
      { label: 'Plaid and sparkle', svg: textures.festive, score: { festive: 2 } },
    ],
  },
  {
    id: 'shelf',
    text: 'How full should a shelf look?',
    options: [
      { label: 'Nearly bare: two things and room to breathe', score: { minimal: 3 } },
      { label: 'A few favorites and a plant', score: { farmhouse: 1, classic: 1, boho: 1 } },
      { label: 'Layered and collected over time', score: { boho: 2, festive: 1 } },
      { label: 'Packed with things that make me smile', score: { festive: 2, boho: 1 } },
    ],
  },
  {
    id: 'seasons',
    text: 'How do you feel about decorating for the seasons?',
    options: [
      { label: 'I love it. I have boxes of it.', score: { festive: 3 } },
      { label: 'A few touches each season', score: { farmhouse: 1, boho: 1, classic: 1 } },
      { label: 'Rarely. I like things to stay consistent.', score: { minimal: 2, classic: 1 } },
      { label: 'I swap things whenever I feel like it', score: { boho: 2 } },
    ],
  },
];
