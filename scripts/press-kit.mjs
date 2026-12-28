// Builds public/press/ilikemovies-press-kit.zip from the site's own files:
//
//   node scripts/press-kit.mjs
//
// Run it after any of them changes, and commit the zip. press-kit.test.mjs
// fails while the zip and the files differ.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
export const KIT = new URL('public/press/ilikemovies-press-kit.zip', root);

/** Name in the zip, then the file on the site. The press page lists the same screenshots. */
const FILES = {
  'alexandru-craciun.jpg': 'public/press/alexandru-craciun.jpg',
  'factsheet.txt': 'public/press/factsheet.txt',
  'ilikemovies-icon-512.png': 'public/icon-512.png',
  'ilikemovies-screenshot-assistant.png': 'src/assets/screenshots/assistant.png',
  'ilikemovies-screenshot-discover.png': 'src/assets/screenshots/discover.png',
  'ilikemovies-screenshot-feed.png': 'src/assets/screenshots/feed.png',
  'ilikemovies-screenshot-library.png': 'src/assets/screenshots/library.png',
  'ilikemovies-screenshot-movie-detail.png': 'src/assets/screenshots/movie-detail.png',
  'ilikemovies-screenshot-streaming.png': 'src/assets/screenshots/streaming.png',
  'ilikemovies-screenshot-watch-group.png': 'src/assets/screenshots/household.png',
};

// Git may check a text file out with CRLF on Windows. The kit holds LF, so it
// is the same zip on every machine.
const read = (path) => {
  const bytes = readFileSync(new URL(path, root));
  return path.endsWith('.txt') ? Buffer.from(bytes.toString('utf8').replaceAll('\r\n', '\n')) : bytes;
};

/** What the kit must hold: [name, bytes], in the zip's order. */
export const kitFiles = () => Object.entries(FILES).map(([name, path]) => [name, read(path)]);

const UTF8_NAMES = 0x0800;
const DEFLATE = 8;
const JAN_1_1980 = 0x21;

function zip(files) {
  const bodies = [];
  const directory = [];
  let offset = 0;
  for (const [name, bytes] of files) {
    const packed = deflateRawSync(bytes, { level: 9 });
    const fileName = Buffer.from(name);
    // The fields a local header and a directory entry have in common.
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0);
    common.writeUInt16LE(UTF8_NAMES, 2);
    common.writeUInt16LE(DEFLATE, 4);
    common.writeUInt16LE(JAN_1_1980, 8);
    common.writeUInt32LE(crc32(bytes), 10);
    common.writeUInt32LE(packed.length, 14);
    common.writeUInt32LE(bytes.length, 18);
    common.writeUInt16LE(fileName.length, 22);

    const body = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), common, fileName, packed]);
    const position = Buffer.alloc(14);
    position.writeUInt32LE(offset, 10);
    directory.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), common, position, fileName);
    bodies.push(body);
    offset += body.length;
  }
  const central = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(central.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...bodies, central, end]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const kit = zip(kitFiles());
  writeFileSync(KIT, kit);
  console.log(`${fileURLToPath(KIT)}: ${Object.keys(FILES).length} files, ${kit.length} bytes`);
}
