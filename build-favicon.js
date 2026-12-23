const sharp = require("sharp");
const fs = require("fs");

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const out = Buffer.alloc(8 + data.length + 4);
  out.writeUInt32BE(data.length, 0);
  type.copy(out, 4);
  data.copy(out, 8);
  out.writeUInt32BE(crc32(Buffer.concat([type, data])), 8 + data.length);
  return out;
}

function makePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr.writeUInt8(8, 8);
  ihdr.writeUInt8(6, 9);
  ihdr.writeUInt8(0, 10);
  ihdr.writeUInt8(0, 11);
  ihdr.writeUInt8(0, 12);

  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y++) {
    raw[y * stride] = 0;
    for (let x = 0; x < size; x++) {
      const o = y * stride + 1 + x * 4;
      raw[o] = rgba[y * size + x];
      raw[o + 1] = rgba[y * size + x + size];
      raw[o + 2] = rgba[y * size + x + size * 2];
      raw[o + 3] = rgba[y * size + x + size * 3];
    }
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk(Buffer.from("IHDR"), ihdr),
    pngChunk(Buffer.from("IDAT"), zlibDeflate(raw)),
    pngChunk(Buffer.from("IEND"), Buffer.alloc(0)),
  ]);
}

function zlibDeflate(raw) {
  return require("zlib").deflateSync(raw, { level: 9 });
}

function buildIco(frames) {
  const pngs = frames.map((f) => makePng(f.size, f.rgba));
  const header = Buffer.alloc(6 + 16 * frames.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);

  let offset = 6 + 16 * frames.length;
  frames.forEach((f, i) => {
    const o = 6 + i * 16;
    header.writeUInt8(f.size, o);
    header.writeUInt8(f.size, o + 1);
    header.writeUInt16LE(1, o + 2);
    header.writeUInt16LE(32, o + 4);
    header.writeUInt32LE(pngs[i].length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += pngs[i].length;
  });

  return Buffer.concat([header, ...pngs]);
}

async function renderSize(src, size, onWhite) {
  const { data, info } = await sharp(src)
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 1 } })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = new Uint8Array(size * size * 4);
  for (let i = 0, j = 0; i < data.length; i += 4, j += 4) {
    const a = data[i + 3] / 255;
    if (onWhite) {
      rgba[j] = data[i] * a + 255 * (1 - a);
      rgba[j + 1] = data[i + 1] * a + 255 * (1 - a);
      rgba[j + 2] = data[i + 2] * a + 255 * (1 - a);
      rgba[j + 3] = 255;
    } else {
      rgba[j] = data[i] * a;
      rgba[j + 1] = data[i + 1] * a;
      rgba[j + 2] = data[i + 2] * a;
      rgba[j + 3] = data[i + 3];
    }
  }
  return { size, rgba: Buffer.from(rgba) };
}

(async () => {
  const src = "public/icons/logo.png";
  const entries = [16, 32, 48].map(async (s) => await renderSize(src, s, true));
  const frames = await Promise.all(entries);
  fs.writeFileSync("public/favicon.ico", buildIco(frames));
  console.log("public/favicon.ico written", fs.statSync("public/favicon.ico").size);
})();