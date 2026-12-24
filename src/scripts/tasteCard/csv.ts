// A CSV file as rows keyed by its header. Quoted fields may hold commas, line
// breaks and doubled quotes (RFC 4180), as Letterboxd's reviews do.
export type Row = Record<string, string>;

export interface Table {
  header: string[];
  rows: Row[];
}

// Above any real history, and low enough that a wrong file cannot freeze the page.
const MAX_ROWS = 100_000;

export function parseCsv(text: string): Table {
  const records = readRecords(text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);
  const header = (records.shift() ?? []).map((name) => name.trim());
  const rows = records
    .filter((record) => record.some((value) => value !== ''))
    .map((record) => Object.fromEntries(header.map((name, i) => [name, (record[i] ?? '').trim()])));
  return { header, rows };
}

function readRecords(text: string): string[][] {
  const records: string[][] = [];
  let record: string[] = [];
  let value = '';
  let quoted = false;
  for (let i = 0; i < text.length && records.length <= MAX_ROWS; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') value += c;
      else if (text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = false;
    } else if (c === '"' && value === '') quoted = true;
    else if (c === ',') {
      record.push(value);
      value = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      records.push([...record, value]);
      record = [];
      value = '';
    } else value += c;
  }
  if (value !== '' || record.length > 0) records.push([...record, value]);
  return records;
}
