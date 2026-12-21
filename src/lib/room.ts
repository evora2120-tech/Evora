// Room Studio data and layout rules. All lengths are in inches.
// No imports, so the same file runs in the browser and in tests.

export type FurnitureType = 'sofa' | 'bed' | 'table' | 'chair' | 'wardrobe' | 'desk';
export type DecorType = 'rug' | 'cushion' | 'lamp' | 'curtains' | 'plant' | 'wall-art' | 'throw' | 'bedding' | 'table-decor';
export type Range = [number, number];

export interface Preset { id: string; type: FurnitureType; label: string; w: number; d: number; h: number; est: Range }

// Common sizes, and Evora's own rough planning budgets (USD). These are not Amazon prices.
export const presets: Preset[] = [
  { id: 'sofa', type: 'sofa', label: 'Sofa (3 seat)', w: 84, d: 36, h: 34, est: [300, 1200] },
  { id: 'loveseat', type: 'sofa', label: 'Loveseat', w: 60, d: 35, h: 34, est: [200, 800] },
  { id: 'bed-twin', type: 'bed', label: 'Twin bed', w: 42, d: 80, h: 36, est: [100, 350] },
  { id: 'bed-full', type: 'bed', label: 'Full bed', w: 58, d: 80, h: 36, est: [120, 450] },
  { id: 'bed-queen', type: 'bed', label: 'Queen bed', w: 64, d: 85, h: 36, est: [150, 600] },
  { id: 'bed-king', type: 'bed', label: 'King bed', w: 80, d: 85, h: 36, est: [200, 800] },
  { id: 'table-coffee', type: 'table', label: 'Coffee table', w: 44, d: 24, h: 18, est: [50, 250] },
  { id: 'table-dining', type: 'table', label: 'Dining table', w: 60, d: 36, h: 30, est: [150, 700] },
  { id: 'table-side', type: 'table', label: 'Side table', w: 20, d: 20, h: 24, est: [30, 120] },
  { id: 'chair', type: 'chair', label: 'Dining chair', w: 19, d: 21, h: 36, est: [40, 150] },
  { id: 'chair-office', type: 'chair', label: 'Office chair', w: 26, d: 26, h: 40, est: [80, 350] },
  { id: 'armchair', type: 'chair', label: 'Armchair', w: 32, d: 34, h: 34, est: [120, 500] },
  { id: 'wardrobe', type: 'wardrobe', label: 'Wardrobe', w: 40, d: 22, h: 72, est: [150, 700] },
  { id: 'desk', type: 'desk', label: 'Desk', w: 48, d: 24, h: 30, est: [60, 350] },
];
export const typeInfo: Record<FurnitureType, { label: string; icon: string; first: string; fill: string }> = {
  sofa: { label: 'Sofa', icon: '🛋️', first: 'sofa', fill: '#cfdcf0' },
  bed: { label: 'Bed', icon: '🛏️', first: 'bed-queen', fill: '#e6d4ee' },
  table: { label: 'Table', icon: '🪑', first: 'table-coffee', fill: '#efe0c6' },
  chair: { label: 'Chair', icon: '💺', first: 'chair', fill: '#d4ead2' },
  wardrobe: { label: 'Wardrobe', icon: '🚪', first: 'wardrobe', fill: '#f0d5d5' },
  desk: { label: 'Desk', icon: '🖥️', first: 'desk', fill: '#d2e6ec' },
};
export const preset = (id: string) => presets.find((p) => p.id === id);

export const decorInfo: Record<DecorType, { label: string; est: Range }> = {
  rug: { label: 'Rugs', est: [40, 250] },
  cushion: { label: 'Cushions', est: [15, 50] },
  lamp: { label: 'Lamps and shades', est: [20, 100] },
  curtains: { label: 'Curtains', est: [20, 70] },
  plant: { label: 'Plants', est: [15, 60] },
  'wall-art': { label: 'Wall art', est: [20, 100] },
  throw: { label: 'Throws and blankets', est: [15, 50] },
  bedding: { label: 'Bedding', est: [30, 120] },
  'table-decor': { label: 'Table and shelf decor', est: [10, 40] },
};

export interface Situation { id: string; icon: string; label: string; hint: string; tip: string; starter: string[]; decor: DecorType[] }

export const situations: Situation[] = [
  { id: 'new', icon: '📦', label: 'Moving into a new apartment', hint: 'Start with the big pieces', tip: 'Place the largest pieces first, and leave about 30 in of walkway. Check that large items fit through your door and stairwell.', starter: ['sofa', 'table-coffee', 'bed-queen'], decor: ['rug', 'curtains', 'lamp', 'cushion', 'wall-art', 'plant', 'bedding', 'throw', 'table-decor'] },
  { id: 'rental', icon: '🔑', label: 'Furnishing a rental', hint: 'Easy to move, gentle on walls', tip: 'Pick freestanding pieces and check your lease before drilling. Tension rods and removable hooks avoid wall holes.', starter: ['bed-full', 'wardrobe', 'table-side'], decor: ['rug', 'lamp', 'curtains', 'cushion', 'plant', 'bedding', 'throw', 'table-decor', 'wall-art'] },
  { id: 'refresh', icon: '🎨', label: 'Refreshing a room', hint: 'Keep what you own, add decor', tip: 'Add your current furniture and mark it "I already own this" so it stays out of your budget.', starter: [], decor: ['cushion', 'throw', 'lamp', 'rug', 'wall-art', 'curtains', 'plant', 'table-decor', 'bedding'] },
  { id: 'office', icon: '💻', label: 'Creating a home office', hint: 'Desk, chair and good light', tip: 'Put the desk side-on to a window to cut glare, and leave about 30 in behind the chair.', starter: ['desk', 'chair-office'], decor: ['lamp', 'rug', 'plant', 'wall-art', 'curtains', 'table-decor'] },
];

export interface Box { x: number; y: number; w: number; d: number }
export interface Room { w: number; l: number; h?: number }

export const inside = (r: Room, b: Box) => b.x >= 0 && b.y >= 0 && b.x + b.w <= r.w && b.y + b.d <= r.l;
export const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.d && b.y < a.y + a.d;
export const fits = (r: Room, b: Box, others: Box[]) => inside(r, b) && !others.some((o) => overlaps(b, o));
export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));

// Finds a free position, or null if there is none. Any layout that fits can be slid
// left and up until it touches a wall or another item, so checking those edges is enough.
// With `near`, returns the free position closest to it.
export function findSpot(r: Room, w: number, d: number, others: Box[], near?: { x: number; y: number }) {
  const xs = [0, r.w - w, ...others.flatMap((o) => [o.x + o.w, o.x - w])];
  const ys = [0, r.l - d, ...others.flatMap((o) => [o.y + o.d, o.y - d])];
  if (near) { xs.push(clamp(near.x, 0, r.w - w)); ys.push(clamp(near.y, 0, r.l - d)); }
  let best: { x: number; y: number } | null = null;
  let score = Infinity;
  for (const y of ys) for (const x of xs) {
    if (!fits(r, { x, y, w, d }, others)) continue;
    const s = near ? (x - near.x) ** 2 + (y - near.y) ** 2 : y * 10000 + x;
    if (s < score) { score = s; best = { x, y }; }
  }
  return best;
}

export interface Placement extends Box { turned: boolean; moved: boolean }

// Where could an item of this size go, starting from where `current` is?
// Tries the same way round first, then a quarter turn.
export function placeSize(r: Room, size: { w: number; d: number; h?: number }, others: Box[], current: Box & { turned: boolean }): Placement | null {
  if (r.h && size.h && size.h > r.h) return null;
  const cx = current.x + current.w / 2, cy = current.y + current.d / 2;
  const options = [current.turned, !current.turned].map((turned) => {
    const w = turned ? size.d : size.w, d = turned ? size.w : size.d;
    const near = { x: clamp(Math.round(cx - w / 2), 0, r.w - w), y: clamp(Math.round(cy - d / 2), 0, r.l - d) };
    return { turned, w, d, near };
  });
  for (const o of options) {
    const b = { ...o.near, w: o.w, d: o.d };
    if (fits(r, b, others)) return { ...b, turned: o.turned, moved: false };
  }
  for (const o of options) {
    const spot = findSpot(r, o.w, o.d, others, o.near);
    if (spot) return { ...spot, w: o.w, d: o.d, turned: o.turned, moved: true };
  }
  return null;
}

export type BudgetState = 'none' | 'within' | 'maybe' | 'over';
export function budgetState(total: Range, budget: number): BudgetState {
  if (!budget) return 'none';
  if (total[1] <= budget) return 'within';
  return total[0] <= budget ? 'maybe' : 'over';
}
export const sum = (ranges: Range[]): Range => ranges.reduce<Range>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);

export const colorNames = ['white', 'beige', 'grey', 'black', 'brown', 'green', 'blue', 'red', 'pink', 'yellow', 'orange', 'purple'] as const;
export const colorHex: Record<string, string> = { white: '#f4f2ee', beige: '#d9c7a7', grey: '#8e9196', black: '#26282c', brown: '#7a5335', green: '#4f7a5a', blue: '#3d6491', red: '#b23a3a', pink: '#d98ca0', yellow: '#d9ae3c', orange: '#cc7436', purple: '#73548c' };

export function nameColor(r: number, g: number, b: number): string {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 510, c = max - min;
  if (l < 0.18) return 'black';
  if (c < 22) return l > 0.82 ? 'white' : 'grey';
  let h = max === r ? ((g - b) / c) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4;
  h = (h * 60 + 360) % 360;
  if (h >= 15 && h < 50) return l > 0.62 ? 'beige' : c > 110 ? 'orange' : 'brown';
  if (h >= 50 && h < 70) return l > 0.65 && c < 90 ? 'beige' : 'yellow';
  if (h >= 70 && h < 170) return 'green';
  if (h >= 170 && h < 255) return 'blue';
  if (h >= 255 && h < 315) return 'purple';
  return l > 0.65 ? 'pink' : 'red';
}

export function decorTypeOf(title: string): DecorType | null {
  const t = title.toLowerCase();
  const rules: [RegExp, DecorType | null][] = [
    [/cookie|trowel|torch|cutter|\bbook\b|tool set|lego/, null],
    [/curtain|drape/, 'curtains'],
    [/comforter|bedding|duvet|quilt|sheet set/, 'bedding'],
    [/blanket|\bthrow\b/, 'throw'],
    [/cushion|pillow/, 'cushion'],
    [/\brugs?\b/, 'rug'],
    [/\blamps?\b|lampshade/, 'lamp'],
    [/\b(plant|succulent|faux tree|artificial tree)s?\b/, 'plant'],
    [/wall art|wall decor|poster|canvas|tin sign|neon sign|led sign/, 'wall-art'],
    [/runner|doil|figurine|bowl|vase|tray|garland|ornament|table block/, 'table-decor'],
  ];
  return rules.find(([re]) => re.test(t))?.[1] ?? null;
}
