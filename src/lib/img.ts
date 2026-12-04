// Responsive product images.
// Cloudinary URLs are rewritten per size, with f_auto so each browser gets
// WebP or AVIF, and q_auto for compression. Any other URL is used as is.

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:([^/]*[a-z]_[^/]*)\/)?(.*)$/;

export function sized(src: string, width: number): string {
  const m = src.match(CLOUDINARY);
  if (!m) return src;
  const [, prefix, , rest] = m;
  return `${prefix}f_auto,q_auto,c_limit,w_${width}/${rest}`;
}

export function srcset(src: string, widths: number[]): string | undefined {
  if (!CLOUDINARY.test(src)) return undefined;
  return widths.map((w) => `${sized(src, w)} ${w}w`).join(', ');
}
