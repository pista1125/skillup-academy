/**
 * AI-válaszok (JSON + LaTeX) biztonságos feldolgozása.
 *
 * Gond: az AI gyakran egyetlen backslash-sel írja a LaTeX-parancsokat a JSON-ba
 * (pl. "$3\text{ cm}$"). A JSON-ban a \t, \f, \b, \r, \n érvényes escape, így a
 * JSON.parse a \text-ből TAB + "ext"-et, a \frac-ból lapdobás + "rac"-ot csinál.
 */

/** Nyers JSON-szövegben a LaTeX-parancs előtti magányos backslasht megduplázza. */
export function escapeLatexBackslashes(raw: string): string {
  // 1. ág: már escape-elt "\\" pár → változatlan.
  // 2. ág: magányos \ + legalább 2 betű (LaTeX-parancs), kivéve \uXXXX és
  //        a valódi sortörés/tab utáni nagybetűs mondatkezdést (\nKérdés).
  return raw.replace(
    /\\\\|\\(?!u[0-9a-fA-F]{4})(?![nrt][A-ZÁÉÍÓÖŐÚÜŰ])(?=[a-zA-Z]{2,})/g,
    (m) => (m === '\\\\' ? m : '\\\\'),
  );
}

/** Markdown-kódblokk eltávolítása + LaTeX-barát JSON.parse. */
export function parseAiJson<T = any>(content: string): T {
  const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(escapeLatexBackslashes(cleaned)) as T;
}

/**
 * Már feldolgozott (elrontott) szövegben visszaállítja a vezérlőkarakterré
 * alakult LaTeX-parancsokat: TAB+"ext" → "\text", FF+"rac" → "\frac" stb.
 */
export function repairLatexControlChars(s: string): string {
  if (typeof s !== 'string') return s;
  return s
    .replace(/\t(?=[a-zA-Z])/g, '\\t')
    .replace(/\f(?=[a-zA-Z])/g, '\\f')
    .replace(/\x08(?=[a-zA-Z])/g, '\\b')
    .replace(/\r(?=[a-z])/g, '\\r')
    .replace(/\n(?=(?:eq|e|eg|i|u|ot|abla|ewline)\b)/g, '\\n');
}
