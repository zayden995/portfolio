/**
 * Splits off the first sentence, so it can be set in red (`.ds` in
 * global.css). The text itself is never changed: the two parts joined back
 * together are the original string.
 */
export function firstSentence(text: string): [string, string] {
  const m = text.match(/^.+?[.!?](?=\s|$)/);
  if (!m) return [text, ''];
  return [m[0], text.slice(m[0].length)];
}
