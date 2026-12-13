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

export const quizQuestions: QuizQuestion[] = [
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
    text: 'Which colors do you reach for?',
    options: [
      { label: 'Warm cream, wood and sage', score: { farmhouse: 2, boho: 1 } },
      { label: 'Terracotta, mustard and rust', score: { boho: 2, farmhouse: 1 } },
      { label: 'White, black and grey', score: { minimal: 2 } },
      { label: 'Navy, gold and deep green', score: { classic: 2 } },
      { label: 'Bright red, green and a bit of sparkle', score: { festive: 2 } },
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
    id: 'material',
    text: 'Pick a material you love.',
    options: [
      { label: 'Reclaimed wood', score: { farmhouse: 2 } },
      { label: 'Rattan and jute', score: { boho: 2 } },
      { label: 'Glass and metal', score: { minimal: 2, classic: 1 } },
      { label: 'Marble and brass', score: { classic: 2 } },
      { label: 'Anything shiny or seasonal', score: { festive: 2 } },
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
