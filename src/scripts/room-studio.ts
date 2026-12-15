// Room Studio in the browser. Loaded only on /room-studio/.
import {
  presets, preset, typeInfo, decorInfo, situations, nameColor,
  fits, findSpot, placeSize, clamp, sum, budgetState,
  type Room, type DecorType, type Range, type FurnitureType,
} from '../lib/room';

interface Product {
  id: string; title: string; img: string; page: string; amazon: string;
  furniture: { type: FurnitureType; width: number; depth: number; height?: number } | null;
  decor: DecorType | null; seasonal: boolean; styles: string[]; colors: string[];
}
interface Item { uid: number; preset: string; x: number; y: number; w: number; d: number; turned: boolean; locked: boolean; owned: boolean; product?: string }
interface State { situation: string; unit: 'ft' | 'cm'; room: Room | null; budget: number; style: string; colors: string[]; items: Item[]; decor: string[]; next: number }

const data = JSON.parse(document.getElementById('rs-data')!.textContent!) as {
  catalog: Product[]; styles: { slug: string; title: string; palette: string[] }[];
};
const byId = new Map(data.catalog.map((p) => [p.id, p]));
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const SVG = 'http://www.w3.org/2000/svg';
const FURNITURE_PAGE = document.getElementById('rs')!.dataset.furniture || '#';
const KEY = 'evora-room-studio-v1';

const fresh = (): State => ({ situation: 'new', unit: 'ft', room: null, budget: 0, style: data.styles[0].slug, colors: [], items: [], decor: [], next: 1 });
let state = fresh();
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved && Array.isArray(saved.items)) state = { ...state, ...saved };
} catch { /* storage blocked or damaged: start fresh */ }
// Forget products that have since been removed from the site.
state.items = state.items.filter((i) => preset(i.preset));
state.items.forEach((i) => { if (i.product && !byId.has(i.product)) delete i.product; });
state.decor = state.decor.filter((id) => byId.has(id));
let selected = 0;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* fine */ } };
const track = (name: string, params: Record<string, unknown> = {}) => (window as any).gtag?.('event', name, params);
const say = (text: string) => { $('rs-msg').textContent = text; };

type Child = Node | string | false | null | undefined;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...(children.filter(Boolean) as (Node | string)[]));
  return node;
}
const svg = (tag: string, attrs: Record<string, string | number>) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
};
const button = (label: string, onclick: () => void, extra: Record<string, unknown> = {}) => el('button', { type: 'button', textContent: label, onclick, ...extra });
const buy = (p: Product, text = 'Check price on Amazon') => el('a', { className: 'btn', href: p.amazon, target: '_blank', rel: 'sponsored nofollow noopener', textContent: text, onclick: () => track('room_studio_amazon', { item: p.id }) });

const money = (r: Range) => `$${r[0].toLocaleString('en-US')}–$${r[1].toLocaleString('en-US')}`;
function length(inches: number) {
  if (state.unit === 'cm') return `${Math.round(inches * 2.54)} cm`;
  const n = Math.round(inches), ft = Math.floor(n / 12), rest = n % 12;
  return ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`;
}
const sizeText = (w: number, d: number) => `${length(w)} × ${length(d)}`;
const nameOf = (i: Item) => preset(i.preset)!.label;
const estimate = (i: Item) => preset(i.preset)!.est;
const others = (item: Item) => state.items.filter((o) => o !== item);
const heightOf = (i: Item) => (i.product ? byId.get(i.product)?.furniture?.height : preset(i.preset)!.h);

// ---------- Steps ----------
const stepNames = ['Space', 'Furniture', 'Decor', 'List'];
let step = 1;
let maxStep = 1;
const stepsEl = $('rs-steps');
function renderSteps() {
  stepsEl.replaceChildren(...stepNames.map((name, i) => {
    const n = i + 1;
    const b = el('button', { type: 'button', disabled: n > maxStep, onclick: () => go(n) }, el('b', { textContent: `Step ${n}` }), name);
    if (n === step) b.setAttribute('aria-current', 'step');
    return el('li', { className: n === step ? 'now' : n < step ? 'done' : '' }, b);
  }));
  document.querySelectorAll<HTMLElement>('.rs-step').forEach((s) => { s.hidden = Number(s.dataset.step) !== step; });
  $('rs-back').hidden = step === 1;
  $('rs-next').textContent = step === 1 ? 'Create my room' : step === 4 ? 'Back to my room' : step === 2 ? 'Next: style & decor' : 'Next: my list';
  $('rs-bar').hidden = step === 1 || !state.room;
}
function go(n: number) {
  if (n > 1 && !state.room) return;
  step = n; maxStep = Math.max(maxStep, n);
  render();
  window.scrollTo({ top: $('rs').offsetTop - 10, behavior: 'smooth' });
}
$('rs-back').addEventListener('click', () => go(step - 1));
$('rs-next').addEventListener('click', () => {
  if (step === 1) ($('rs-form') as HTMLFormElement).requestSubmit();
  else go(step === 4 ? 2 : step + 1);
});

// ---------- Room form ----------
const dims = [['w', 'rs-w', 'rs-wi'], ['l', 'rs-l', 'rs-li'], ['h', 'rs-h', 'rs-hi']] as const;
function fillForm() {
  document.querySelectorAll<HTMLInputElement>('input[name="unit"]').forEach((r) => { r.checked = r.value === state.unit; });
  document.querySelectorAll('.u-main').forEach((e) => { e.textContent = state.unit; });
  document.querySelectorAll<HTMLElement>('.u-in').forEach((e) => { e.hidden = state.unit === 'cm'; });
  for (const [k, main, extra] of dims) {
    const v = state.room?.[k];
    $<HTMLInputElement>(main).value = !v ? '' : state.unit === 'cm' ? String(Math.round(v * 2.54)) : String(Math.floor(v / 12));
    $<HTMLInputElement>(extra).value = !v || state.unit === 'cm' ? '' : String(Math.round((v % 12) * 10) / 10);
  }
  $<HTMLInputElement>('rs-budget').value = state.budget ? String(state.budget) : '';
}
function readLength(main: string, extra: string) {
  const a = Number($<HTMLInputElement>(main).value) || 0;
  // Round down, so the plan is never bigger than the real room.
  return Math.floor(state.unit === 'cm' ? a / 2.54 : a * 12 + (Number($<HTMLInputElement>(extra).value) || 0));
}

function setRoom(room: Room): string {
  // Keep what is already placed. Locked items never move.
  const placed: Item[] = [];
  const order = [...state.items].sort((a, b) => Number(b.locked) - Number(a.locked));
  const updates: [Item, Partial<Item>][] = [];
  for (const item of order) {
    const h = heightOf(item);
    if (room.h && h && h > room.h) return `Your ${nameOf(item).toLowerCase()} is taller than that ceiling. Remove or change it first.`;
    if (fits(room, item, placed)) { placed.push(item); continue; }
    const spot = item.locked ? null : placeSize(room, { w: item.turned ? item.d : item.w, d: item.turned ? item.w : item.d }, placed, item);
    if (!spot) return `Your ${nameOf(item).toLowerCase()} won't fit in that size${item.locked ? ' where it is locked. Unlock or remove it first' : '. Remove it or try a bigger room size'}.`;
    const { x, y, w, d, turned } = spot;
    updates.push([item, { x, y, w, d, turned }]);
    placed.push({ ...item, x, y, w, d, turned });
  }
  updates.forEach(([item, u]) => Object.assign(item, u));
  state.room = room;
  return '';
}

$('rs-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const w = readLength('rs-w', 'rs-wi'), l = readLength('rs-l', 'rs-li'), h = readLength('rs-h', 'rs-hi');
  const msg = $('rs-room-msg');
  if (w < 48 || l < 48 || w > 600 || l > 600) { msg.textContent = `Please enter a width and length between ${length(48)} and ${length(600)}.`; return; }
  const first = !state.room;
  state.budget = Math.max(0, Number($<HTMLInputElement>('rs-budget').value) || 0);
  msg.textContent = setRoom({ w, l, h: h || undefined });
  if (msg.textContent) return;
  if (first && !state.items.length) situations.find((s) => s.id === state.situation)!.starter.forEach((id) => add(id, true));
  track('room_studio_layout', { situation: state.situation });
  go(2);
});
$('rs-budget').addEventListener('input', () => { state.budget = Math.max(0, Number($<HTMLInputElement>('rs-budget').value) || 0); if (state.room) { save(); renderBudget(); } });
document.querySelectorAll<HTMLInputElement>('input[name="unit"]').forEach((r) => r.addEventListener('change', () => {
  const had = state.room;
  const w = readLength('rs-w', 'rs-wi'), l = readLength('rs-l', 'rs-li'), h = readLength('rs-h', 'rs-hi');
  state.unit = r.value as State['unit'];
  if (!had) { // convert what was typed so far
    const put = (main: string, extra: string, inches: number) => { $<HTMLInputElement>(main).value = !inches ? '' : state.unit === 'cm' ? String(Math.round(inches * 2.54)) : String(Math.floor(inches / 12)); $<HTMLInputElement>(extra).value = !inches || state.unit === 'cm' ? '' : String(inches % 12); };
    put('rs-w', 'rs-wi', w); put('rs-l', 'rs-li', l); put('rs-h', 'rs-hi', h);
    document.querySelectorAll('.u-main').forEach((e) => { e.textContent = state.unit; });
    document.querySelectorAll<HTMLElement>('.u-in').forEach((e) => { e.hidden = state.unit === 'cm'; });
  } else fillForm();
  save();
}));

// ---------- Photo (never leaves the device) ----------
$<HTMLInputElement>('rs-photo').addEventListener('change', (e) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const img = $<HTMLImageElement>('rs-photo-img');
  if (img.src) URL.revokeObjectURL(img.src);
  img.onload = () => {
    $('rs-photo-fig').hidden = false;
    $('rs-drop-text').textContent = `✓ ${file.name}`;
    const c = el('canvas', { width: 32, height: 32 });
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img, 0, 0, 32, 32);
    const px = ctx.getImageData(0, 0, 32, 32).data;
    const count = new Map<string, number>();
    for (let i = 0; i < px.length; i += 4) {
      const n = nameColor(px[i], px[i + 1], px[i + 2]);
      count.set(n, (count.get(n) || 0) + 1);
    }
    state.colors = [...count].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n]) => n);
    $('rs-room-msg').style.color = 'var(--cta)';
    $('rs-room-msg').textContent = `Nice. We spotted these colours in your photo: ${state.colors.join(', ')}. You can change them later.`;
    save();
  };
  img.onerror = () => { $('rs-room-msg').textContent = "We couldn't open that photo. Please try a JPG or PNG."; };
  img.src = URL.createObjectURL(file);
});

// ---------- Items ----------
function add(presetId: string, quiet = false) {
  const p = preset(presetId)!, room = state.room!;
  if (room.h && p.h > room.h) { if (!quiet) say(`A ${p.label.toLowerCase()} is taller than your ceiling.`); return; }
  let turned = false;
  let spot = findSpot(room, p.w, p.d, state.items);
  if (!spot) { turned = true; spot = findSpot(room, p.d, p.w, state.items); }
  if (!spot) { if (!quiet) say(`There's no free space left for a ${p.label.toLowerCase()} (${sizeText(p.w, p.d)}). Move or remove something first.`); return; }
  const item: Item = { uid: state.next++, preset: p.id, ...spot, w: turned ? p.d : p.w, d: turned ? p.w : p.d, turned, locked: false, owned: false };
  state.items.push(item);
  if (!quiet) { selected = item.uid; say(''); }
}
$('rs-add').replaceChildren(...(Object.keys(typeInfo) as FurnitureType[]).map((k) => {
  const info = typeInfo[k];
  return el('button', { type: 'button', onclick: () => { add(info.first); render(); } }, el('span', { textContent: info.icon, ariaHidden: 'true' }), `Add ${info.label.toLowerCase()}`);
}));

// Move towards a point, sliding along walls and other items. Returns true if it moved.
function moveTo(item: Item, x: number, y: number, snap = 3) {
  const room = state.room!;
  const edge = (v: number, max: number) => { const c = clamp(Math.round(v), 0, max); return c <= snap ? 0 : max - c <= snap ? max : c; };
  const nx = edge(x, room.w - item.w), ny = edge(y, room.l - item.d);
  const rest = others(item);
  for (const [tx, ty] of [[nx, ny], [nx, item.y], [item.x, ny]]) {
    if ((tx !== item.x || ty !== item.y) && fits(room, { x: tx, y: ty, w: item.w, d: item.d }, rest)) { item.x = tx; item.y = ty; return true; }
  }
  return false;
}
function nudge(item: Item, dx: number, dy: number) {
  if (item.locked) return say('Unlock this item to move it.');
  say(moveTo(item, item.x + dx, item.y + dy, 0) ? '' : 'Something is in the way.');
  render();
}
function turn(item: Item) {
  const spot = placeSize(state.room!, { w: item.turned ? item.d : item.w, d: item.turned ? item.w : item.d }, others(item), { ...item, turned: !item.turned });
  if (!spot || spot.turned === item.turned) return say("There isn't room to turn this.");
  Object.assign(item, { x: spot.x, y: spot.y, w: spot.w, d: spot.d, turned: spot.turned });
  say(spot.moved ? 'Turned, and moved to the nearest free spot.' : '');
  render();
}
// Change what an item is (another size or type, or a real product).
function resize(item: Item, size: { w: number; d: number; h?: number }, change: Partial<Item>) {
  const spot = placeSize(state.room!, size, others(item), item);
  if (!spot) return say("That one won't fit in your room the way it's arranged now.");
  Object.assign(item, change, { x: spot.x, y: spot.y, w: spot.w, d: spot.d, turned: spot.turned });
  say(spot.moved ? 'Moved to the nearest spot where it fits.' : '');
  render();
}
function remove(item: Item) {
  if (item.locked) return say('Unlock this item to remove it.');
  state.items = others(item);
  selected = 0;
  say(`${nameOf(item)} removed.`);
  render();
}

// ---------- Plan drawing and dragging ----------
const plan = $('rs-plan') as unknown as SVGSVGElement;
const groups = new Map<number, SVGGElement>();
function draw(target: SVGSVGElement, interactive: boolean) {
  const room = state.room!;
  const big = Math.max(room.w, room.l);
  const pad = big / 9;
  target.setAttribute('viewBox', `${-pad} ${-pad * 0.7} ${room.w + pad * 1.7} ${room.l + pad * 1.4}`);
  const palette = data.styles.find((s) => s.slug === state.style)!.palette;
  const floor = svg('rect', { x: 0, y: 0, width: room.w, height: room.l, class: 'rs-floor' });
  if (!interactive) floor.setAttribute('style', `fill:${palette[0]}`);
  target.replaceChildren(floor);
  const fs = big / 30;
  const top = svg('text', { x: room.w / 2, y: -fs * 1.1, 'font-size': fs, class: 'rs-dim' });
  top.textContent = length(room.w);
  const left = svg('text', { x: -fs * 1.2, y: room.l / 2, 'font-size': fs, class: 'rs-dim', transform: `rotate(-90 ${-fs * 1.2} ${room.l / 2})` });
  left.textContent = length(room.l);
  target.append(top, left);
  if (interactive) {
    for (let x = 12; x < room.w; x += 12) target.append(svg('line', { x1: x, y1: 0, x2: x, y2: room.l, class: 'rs-grid' }));
    for (let y = 12; y < room.l; y += 12) target.append(svg('line', { x1: 0, y1: y, x2: room.w, y2: y, class: 'rs-grid' }));
    groups.clear();
  }
  state.items.forEach((item) => {
    const info = typeInfo[preset(item.preset)!.type];
    const g = svg('g', { transform: `translate(${item.x} ${item.y})`, class: `rs-item${interactive && item.uid === selected ? ' sel' : ''}${interactive && item.locked ? ' locked' : ''}` }) as SVGGElement;
    const rect = svg('rect', { width: item.w, height: item.d, rx: 3 });
    rect.setAttribute('style', `fill:${info.fill}`);
    const label = svg('text', { x: item.w / 2, y: item.d / 2, 'font-size': Math.min(big / 26, item.w / 8, item.d / 2.2) });
    label.textContent = `${info.icon} ${preset(item.preset)!.label.replace(' (3 seat)', '')}${interactive && item.locked ? ' 🔒' : ''}`;
    g.append(rect, label);
    if (interactive) {
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('data-uid', String(item.uid));
      g.setAttribute('aria-label', `${nameOf(item)}, ${sizeText(item.w, item.d)}, ${length(item.x)} from the left wall, ${length(item.y)} from the top wall${item.locked ? ', locked' : ''}. Use arrow keys to move.`);
      groups.set(item.uid, g);
    }
    target.append(g);
  });
}

const point = (e: PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(plan.getScreenCTM()!.inverse());
const itemAt = (node: EventTarget | null) => {
  const uid = Number((node as Element | null)?.closest?.('[data-uid]')?.getAttribute('data-uid'));
  return state.items.find((i) => i.uid === uid);
};
let drag: { item: Item; dx: number; dy: number } | null = null;
plan.addEventListener('pointerdown', (e) => {
  const item = itemAt(e.target);
  const was = selected;
  selected = item?.uid ?? 0;
  say('');
  if (item && !item.locked) {
    const p = point(e);
    drag = { item, dx: p.x - item.x, dy: p.y - item.y };
    plan.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
  groups.forEach((g, uid) => g.classList.toggle('sel', uid === selected));
  if (was !== selected) renderPanel();
});
plan.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const p = point(e);
  moveTo(drag.item, p.x - drag.dx, p.y - drag.dy);
  groups.get(drag.item.uid)?.setAttribute('transform', `translate(${drag.item.x} ${drag.item.y})`);
});
const endDrag = () => { if (drag) { drag = null; render(); } };
plan.addEventListener('pointerup', endDrag);
plan.addEventListener('pointercancel', endDrag);
plan.addEventListener('keydown', (e) => {
  const item = itemAt(e.target);
  if (!item) return;
  const arrows: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (e.key in arrows) {
    e.preventDefault(); selected = item.uid;
    const s = e.shiftKey ? 12 : 1;
    nudge(item, arrows[e.key][0] * s, arrows[e.key][1] * s);
  } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selected = item.uid; render(); }
  else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); selected = item.uid; remove(item); }
  groups.get(selected)?.focus();
});

// ---------- Selected item panel ----------
function renderPanel() {
  const panel = $('rs-panel');
  const item = state.items.find((i) => i.uid === selected);
  if (!item) return panel.replaceChildren(el('p', { className: 'rs-empty', textContent: state.items.length ? '👆 Tap a piece of furniture in your room to move it, change its size or see products that fit.' : 'Your room is empty. Use the buttons above to add furniture.' }));
  const locked = item.locked;
  const chosen = item.product ? byId.get(item.product) : undefined;
  const info = typeInfo[preset(item.preset)!.type];

  const select = el('select', { disabled: locked }, ...presets.map((p) => el('option', { value: p.id, textContent: `${p.label}  (${sizeText(p.w, p.d)})`, selected: p.id === item.preset })));
  select.onchange = () => { const p = preset(select.value)!; resize(item, p, { preset: p.id, product: undefined }); };

  const owned = el('input', { type: 'checkbox', checked: item.owned });
  owned.onchange = () => { item.owned = owned.checked; render(); };

  // Only real products of this type whose measured size fits.
  const type = preset(item.preset)!.type;
  const listed = data.catalog.filter((p) => p.furniture?.type === type);
  const matching = listed.filter((p) => placeSize(state.room!, { w: p.furniture!.width, d: p.furniture!.depth, h: p.furniture!.height }, others(item), item));
  const cards = matching.map((p) => {
    const f = p.furniture!;
    const on = p.id === item.product;
    return el('article', { className: `rs-card${on ? ' on' : ''}` },
      p.img && el('img', { src: p.img, alt: p.title, loading: 'lazy', width: 240, height: 240 }),
      el('a', { href: p.page, textContent: p.title }),
      el('small', { textContent: `${sizeText(f.width, f.depth)}${f.height ? ` · ${length(f.height)} high` : ''}` }),
      button(on ? '✓ In your room' : 'Try in my room', () => resize(item, { w: f.width, d: f.depth, h: f.height }, { product: p.id, owned: false }), { disabled: locked || on }),
      buy(p, 'View on Amazon'));
  });

  const pad = (label: string, name: string, dx: number, dy: number) => button(label, () => nudge(item, dx, dy), { ariaLabel: name, disabled: locked });
  panel.replaceChildren(el('div', {},
    el('h3', { textContent: `${info.icon} ${nameOf(item)}` }),
    el('p', { className: 'meta', textContent: `${sizeText(item.w, item.d)}${item.product ? ' · real product size' : ' · standard size'}` }),
    el('div', { className: 'rs-tools' },
      button(locked ? '🔓 Unlock' : '🔒 Lock', () => { item.locked = !item.locked; render(); }),
      button('↻ Turn', () => turn(item), { disabled: locked }),
      button('🗑 Remove', () => remove(item), { disabled: locked })),
    el('div', { className: 'rs-pad' }, pad('←', 'Nudge left', -3, 0), pad('↑', 'Nudge up', 0, -3), pad('↓', 'Nudge down', 0, 3), pad('→', 'Nudge right', 3, 0)),
    el('label', { className: 'rs-field' }, 'Change size or type', select),
    el('label', { className: 'rs-check' }, owned, 'I already own this'),
    ...(item.owned ? [el('p', { className: 'rs-empty', textContent: "We've left this out of your budget." })] : [
      el('div', { className: 'rs-cost' }, el('b', { textContent: `Roughly ${money(estimate(item))}` }), el('small', { textContent: 'Our estimate for this kind of item. Not an Amazon price.' })),
      el('h4', { className: 'rs-sec', textContent: cards.length ? `Fits your space (${cards.length})` : 'Products' }),
      chosen && !cards.length ? buy(chosen, 'View on Amazon') : false,
      cards.length
        ? el('div', { className: 'rs-cards' }, ...cards)
        : el('p', { className: 'rs-empty' }, listed.length ? `None of our ${info.label.toLowerCase()}s fit in this spot. Try moving things around.` : `We're still adding ${info.label.toLowerCase()}s. For now, use this standard size to plan your space and budget. `, el('a', { href: FURNITURE_PAGE, textContent: 'Browse our furniture picks' })),
    ]),
  ));
}

// ---------- Budget, decor, list ----------
const shopping = () => [
  ...state.items.filter((i) => !i.owned).map((i) => {
    const p = i.product ? byId.get(i.product) : undefined;
    return { name: p?.title ?? nameOf(i), note: p ? sizeText(i.w, i.d) : `${sizeText(i.w, i.d)} · product not chosen yet`, est: estimate(i), product: p, icon: typeInfo[preset(i.preset)!.type].icon };
  }),
  ...state.decor.map((id) => byId.get(id)!).map((p) => ({ name: p.title, note: decorInfo[p.decor!].label, est: decorInfo[p.decor!].est, product: p, icon: '✨' })),
];
const total = () => sum(shopping().map((s) => s.est));

function renderBudget() {
  const t = total(), b = state.budget, status = budgetState(t, b);
  const bar = $('rs-bar');
  bar.dataset.state = status;
  const of = `of your $${b.toLocaleString('en-US')} budget`;
  const text = {
    none: `Rough total: <b>${money(t)}</b>`,
    within: `Rough total: <b>${money(t)}</b> ✓ within your budget`,
    maybe: `Rough total: <b>${money(t)}</b>, could go over your $${b.toLocaleString('en-US')} budget`,
    over: `Rough total: <b>${money(t)}</b>, over ${of}`,
  }[status];
  const span = el('span');
  span.innerHTML = text;
  bar.replaceChildren(span, b > 0 ? el('meter', { min: 0, max: b, value: Math.min(b, (t[0] + t[1]) / 2), ariaLabel: 'Budget used, based on the middle of the estimate' }) : '');
}

let decorTab: DecorType | '' = '';
function renderStyle() {
  $('rs-styles').replaceChildren(...data.styles.map((s) => {
    const on = s.slug === state.style;
    const b = button('', () => { state.style = s.slug; render(); }, { role: 'radio', ariaChecked: String(on) });
    b.append(el('span', { className: 'rs-swatch' }, ...s.palette.map((c) => el('i', { style: `background:${c}` }))), el('span', { textContent: s.title }));
    return b;
  }));
  document.querySelectorAll<HTMLButtonElement>('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(state.colors.includes(b.dataset.color!))));

  const situation = situations.find((s) => s.id === state.situation)!;
  const left = state.budget ? state.budget - total()[0] : Infinity;
  const score = (p: Product) => (p.styles.includes(state.style) ? 2 : 0) + (p.colors.some((c) => state.colors.includes(c)) ? 2 : 0);
  const options = situation.decor.map((type) => ({
    type,
    found: data.catalog.filter((p) => p.decor === type && (!p.seasonal || state.style === 'festive' || state.decor.includes(p.id))).sort((a, b) => score(b) - score(a)).slice(0, 6),
  }));
  if (!options.some((o) => o.type === decorTab)) decorTab = (options.find((o) => o.found.length) ?? options[0]).type;

  $('rs-tabs').replaceChildren(...options.map((o) => {
    const n = o.found.filter((p) => state.decor.includes(p.id)).length;
    const b = el('button', { type: 'button', role: 'tab', textContent: decorInfo[o.type].label, onclick: () => { decorTab = o.type; renderStyle(); } });
    if (n) b.append(el('span', { textContent: ` · ${n}` }));
    b.setAttribute('aria-selected', String(o.type === decorTab));
    return b;
  }));

  const cur = options.find((o) => o.type === decorTab)!;
  const info = decorInfo[cur.type];
  $('rs-decor').replaceChildren(
    el('p', { className: 'rs-sub', textContent: `Roughly ${money(info.est)} each.${info.est[0] > left ? " That may be over what's left of your budget." : ''}` }),
    cur.found.length
      ? el('div', { className: 'rs-cards' }, ...cur.found.map((p) => {
        const on = state.decor.includes(p.id);
        const why = [p.styles.includes(state.style) && 'Matches your style', p.colors.some((c) => state.colors.includes(c)) && 'Matches your colours'].filter(Boolean).join(' · ');
        return el('article', { className: `rs-card${on ? ' on' : ''}` },
          p.img && el('img', { src: p.img, alt: p.title, loading: 'lazy', width: 240, height: 240 }),
          el('a', { href: p.page, textContent: p.title }),
          why && el('small', { className: 'why', textContent: why }),
          button(on ? '✓ Added' : 'Add to my list', () => { state.decor = on ? state.decor.filter((x) => x !== p.id) : [...state.decor, p.id]; render(); }, { ariaPressed: String(on) }),
          buy(p, 'View on Amazon'));
      }))
      : el('p', { className: 'rs-empty', textContent: `We're still adding ${info.label.toLowerCase()}. Check back soon.` }));
}

function renderList() {
  draw($('rs-final') as unknown as SVGSVGElement, false);
  const rows = shopping();
  $('rs-list').replaceChildren(...rows.map((s) => el('li', {},
    s.product?.img ? el('img', { src: s.product.img, alt: '', loading: 'lazy' }) : el('span', { className: 'rs-ph', textContent: s.icon }),
    el('span', {}, el('b', {}, s.product ? el('a', { href: s.product.page, textContent: s.name }) : s.name), el('small', { textContent: `${s.note} · roughly ${money(s.est)}` })),
    s.product ? buy(s.product, 'View on Amazon') : null)));
  $('rs-total').textContent = rows.length ? `Rough total: ${money(total())}` : 'Your list is empty. Add furniture or decor first.';
}

function render() {
  save();
  const sit = situations.find((s) => s.id === state.situation)!;
  $('rs-tip').textContent = `💡 ${sit.tip}`;
  renderSteps();
  $('rs-nav').hidden = false;
  if (!state.room) return;
  if (step === 2) { draw(plan, true); renderPanel(); }
  if (step === 3) renderStyle();
  if (step === 4) renderList();
  renderBudget();
  $('rs-bar').hidden = step === 1;
}

document.querySelectorAll<HTMLInputElement>('input[name="situation"]').forEach((r) => {
  r.checked = r.value === state.situation;
  r.addEventListener('change', () => { state.situation = r.value; render(); });
});
document.querySelectorAll<HTMLButtonElement>('[data-color]').forEach((b) => b.addEventListener('click', () => {
  const c = b.dataset.color!;
  state.colors = state.colors.includes(c) ? state.colors.filter((x) => x !== c) : [...state.colors, c];
  render();
}));
$('rs-copy').addEventListener('click', async (e) => {
  const text = shopping().map((s) => `- ${s.name} (roughly ${money(s.est)})${s.product ? `\n  ${s.product.amazon}` : ''}`).join('\n');
  const b = e.target as HTMLButtonElement;
  try { await navigator.clipboard.writeText(`My Evora room list\n${text}\n\nCosts are rough estimates, not Amazon prices. As an Amazon Associate I earn from qualifying purchases.`); b.textContent = 'Copied ✓'; }
  catch { b.textContent = 'Copy not available'; }
  setTimeout(() => { b.textContent = 'Copy my list'; }, 2000);
});
$('rs-print').addEventListener('click', () => print());
$('rs-reset').addEventListener('click', () => {
  if (!confirm('Delete this room plan and start over?')) return;
  try { localStorage.removeItem(KEY); } catch { /* fine */ }
  location.reload();
});

fillForm();
if (state.room) { step = 2; maxStep = 4; }
render();
