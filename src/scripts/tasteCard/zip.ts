import { FileProblem } from './problem.ts';

// Reads the entries of a .zip that `wanted` picks, with the browser's own
// decompression: enough for an export, with no library to load.
const END_OF_DIRECTORY = 0x06054b50;
const DIRECTORY_ENTRY = 0x02014b50;
const END_SIZE = 22;
const MAX_COMMENT = 0xffff;
const STORED = 0;
const DEFLATED = 8;

// Unpacked, for all wanted entries together. A long diary with reviews is a
// few megabytes.
const MAX_UNPACKED = 80 * 1024 * 1024;

const DAMAGED = "That .zip can't be read. Download the export again and try the new file.";
const OLD_BROWSER =
  "This browser can't open a .zip here. Unpack it, then choose the files from inside it together.";

export async function readZip(
  buffer: ArrayBuffer,
  wanted: (name: string) => boolean,
): Promise<Map<string, Uint8Array>> {
  const view = new DataView(buffer);
  const out = new Map<string, Uint8Array>();
  let budget = MAX_UNPACKED;
  try {
    const end = findEnd(view);
    const count = view.getUint16(end + 10, true);
    let at = view.getUint32(end + 16, true);
    for (let i = 0; i < count; i++) {
      if (view.getUint32(at, true) !== DIRECTORY_ENTRY) throw new FileProblem(DAMAGED);
      const flags = view.getUint16(at + 8, true);
      const method = view.getUint16(at + 10, true);
      const packed = view.getUint32(at + 20, true);
      const nameLength = view.getUint16(at + 28, true);
      const extraLength = view.getUint16(at + 30, true);
      const commentLength = view.getUint16(at + 32, true);
      const local = view.getUint32(at + 42, true);
      const name = new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength));
      at += 46 + nameLength + extraLength + commentLength;
      if (!wanted(name)) continue;
      if (flags & 1) throw new FileProblem("That .zip has a password. Unpack it first, then choose the files from inside it together.");
      const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      const bytes = await unpack(new Uint8Array(buffer, start, packed), method, budget);
      budget -= bytes.length;
      out.set(name, bytes);
    }
  } catch (error) {
    if (error instanceof FileProblem) throw error;
    throw new FileProblem(DAMAGED);
  }
  return out;
}

// The end record is last in the file, after nothing but a comment.
function findEnd(view: DataView): number {
  const lowest = Math.max(0, view.byteLength - END_SIZE - MAX_COMMENT);
  for (let at = view.byteLength - END_SIZE; at >= lowest; at--) {
    if (view.getUint32(at, true) === END_OF_DIRECTORY) return at;
  }
  throw new FileProblem(DAMAGED);
}

async function unpack(packed: Uint8Array<ArrayBuffer>, method: number, budget: number): Promise<Uint8Array> {
  if (method === STORED) return packed;
  if (method !== DEFLATED) throw new FileProblem(DAMAGED);
  let inflate: DecompressionStream;
  try {
    inflate = new DecompressionStream('deflate-raw');
  } catch {
    throw new FileProblem(OLD_BROWSER);
  }
  const reader = new Blob([packed]).stream().pipeThrough(inflate).getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    size += part.value.length;
    if (size > budget) {
      await reader.cancel();
      throw new FileProblem('That .zip is too large to be a film export.');
    }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.length;
  }
  return bytes;
}
