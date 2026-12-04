/**
 * Builds a tab-separated text file that Anki (2.1.54+) imports directly:
 * front = German word with forms, back = English and example sentence.
 * https://docs.ankiweb.net/importing/text-files.html
 * Pure function; tested in Node.
 */

const clean = (text) => String(text ?? '').replace(/[\t\r\n]+/g, ' ').trim();
const html = (text) => clean(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** @param {Array<{ entry: { word, forms?, english, example? }, tag: string }>} cards */
export function buildAnkiFile(cards) {
  const header = [
    '#separator:Tab',
    '#html:true',
    '#notetype:Basic',
    '#deck:Deutsch Linie',
    '#columns:Front\tBack\tTags',
    '#tags column:3',
  ];
  const rows = cards.map(({ entry, tag }) => {
    const front = `${html(entry.word)}${entry.forms ? `<br><small>${html(entry.forms)}</small>` : ''}`;
    const back = `${html(entry.english)}${entry.example ? `<br><i>${html(entry.example)}</i>` : ''}`;
    return [front, back, `DeutschLinie ${clean(tag).replace(/\s+/g, '_')}`].join('\t');
  });
  return `${[...header, ...rows].join('\n')}\n`;
}
