// Responsive product images.
// Cloudinary URLs are rewritten per size, with f_auto so each browser gets
// WebP or AVIF, and q_auto for compression. Any other URL is used as is.
// Every image is delivered in the layout's 2:3 shape: a photo with another
// shape gets margins in its own background colour instead of being cropped.

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:([^/]*[a-z]_[^/]*)\/)?(.*)$/;

export function sized(src: string, width: number): string {
  const m = src.match(CLOUDINARY);
  if (!m) return src;
  const [, prefix, , rest] = m;
  return `${prefix}f_auto,q_auto,c_pad,b_auto,w_${width},h_${Math.round(width * 1.5)}/${rest}`;
}

export function srcset(src: string, widths: number[]): string | undefined {
  if (!CLOUDINARY.test(src)) return undefined;
  return widths.map((w) => `${sized(src, w)} ${w}w`).join(', ');
}
