/**
 * Renders translated text with light inline markup:
 *   *text* → <em>text</em>     <b>text</b> → <strong>text</strong>
 * Keeps emphasis placement inside the translation, where word order differs by language.
 */
export default function Rich({ text }) {
  if (typeof text !== 'string') return text ?? null;
  const parts = text.split(/(\*[^*]+\*|<b>[^<]+<\/b>)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith('<b>')) return <strong key={i}>{part.slice(3, -4)}</strong>;
    return part;
  });
}
