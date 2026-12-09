/**
 * Felhasználói képek előkészítése a vektoros laphoz: betöltés, átalakítás PNG data: URL-lé
 * (így a jsPDF biztosan beágyazza), és a méretarány kimérése a tördeléshez.
 */
export interface ImageAsset {
  /** PNG vagy JPEG data: URL. */
  dataUrl: string;
  /** A kép természetes szélessége és magassága pixelben (csak az arány számít). */
  w: number;
  h: number;
}

const MAX_SIDE = 1400;
const cache = new Map<string, Promise<ImageAsset | null>>();

function load(src: string): Promise<ImageAsset | null> {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined' || typeof document === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
    const timer = window.setTimeout(() => resolve(null), 10000);
    img.onload = () => {
      window.clearTimeout(timer);
      const w = img.naturalWidth || 1;
      const h = img.naturalHeight || 1;
      try {
        // Nagy képeket lekicsinyítünk, hogy a PDF ne hízzon feleslegesen.
        const k = Math.min(1, MAX_SIDE / Math.max(w, h));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(w * k));
        canvas.height = Math.max(1, Math.round(h * k));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('nincs 2d vászon');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({ dataUrl: canvas.toDataURL('image/png'), w, h });
      } catch {
        // Más domainről, CORS nélkül: a vászon „szennyezett”, nem olvasható ki.
        resolve(null);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

/** Egy kép betöltése (gyorsítótárral). Ha nem tölthető be vagy nem olvasható ki, null. */
export function loadImageAsset(src: string): Promise<ImageAsset | null> {
  let p = cache.get(src);
  if (!p) {
    p = load(src);
    cache.set(src, p);
  }
  return p;
}

const emojiCache = new Map<string, string | null>();

/** Emoji → kis PNG data: URL a rendszer színes emoji-betűjével (a NotoSans nem tartalmaz emojit). */
export function emojiImage(ch: string, px = 96): string | null {
  if (emojiCache.has(ch)) return emojiCache.get(ch) ?? null;
  let url: string | null = null;
  if (typeof document !== 'undefined') {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = px;
      canvas.height = px;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = `${Math.round(px * 0.78)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ch, px / 2, px * 0.54);
        url = canvas.toDataURL('image/png');
      }
    } catch {
      url = null;
    }
  }
  emojiCache.set(ch, url);
  return url;
}

/** Egy szöveg darabolása sima szövegre és emojikra. */
export function splitEmoji(s: string): { text: string; emoji: boolean }[] {
  const out: { text: string; emoji: boolean }[] = [];
  const re = /\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
  let last = 0;
  for (const m of s.matchAll(re)) {
    if (m.index! > last) out.push({ text: s.slice(last, m.index), emoji: false });
    out.push({ text: m[0], emoji: true });
    last = m.index! + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last), emoji: false });
  return out.map((p) => (p.emoji ? p : { text: p.text.replace(/️/g, ''), emoji: false })).filter((p) => p.text);
}
