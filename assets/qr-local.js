/**
 * assets/qr-local.js
 * Encodeur QR local, zéro dépendance, zéro réseau (gatekeeper 10 : code de
 * séance généré localement). Mode octet, correction d'erreurs niveau M,
 * versions 1 à 5 (jusqu'à 106 octets utiles), masque optimal retenu par
 * pénalité (règles N1-N4). Rendu en SVG noir sur blanc avec zone de calme.
 */
(() => {
  "use strict";

  // Tables GF(256), polynôme primitif 0x11D
  const EXP = new Array(512);
  const LOG = new Array(256);
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11D;
  }
  for (let i = 255; i < 512; i += 1) EXP[i] = EXP[i - 255];
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  // Versions 1-5, niveau M : [dataCodewordsParBloc, ecParBloc, nombreBlocs]
  const VERSIONS = {
    1: { size: 21, blocks: [[16, 10, 1]], alignment: [] },
    2: { size: 25, blocks: [[28, 16, 1]], alignment: [6, 18] },
    3: { size: 29, blocks: [[44, 26, 1]], alignment: [6, 22] },
    4: { size: 33, blocks: [[32, 18, 2]], alignment: [6, 26] },
    5: { size: 37, blocks: [[48, 24, 2]], alignment: [6, 30] }
  };

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i += 1) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, degree) {
    const gen = rsGenerator(degree);
    const res = new Array(data.length + degree).fill(0);
    for (let i = 0; i < data.length; i += 1) {
      const factor = res[i] ^ data[i];
      res[i] = 0;
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], factor);
      }
    }
    return res.slice(data.length);
  }

  function pickVersion(byteLen) {
    for (const [version, info] of Object.entries(VERSIONS)) {
      const dataCw = info.blocks.reduce((sum, [data, , count]) => sum + data * count, 0);
      if (byteLen + 2 <= dataCw) return Number(version);
    }
    throw new Error(`Texte trop long pour le QR local (${byteLen} octets, max 106)`);
  }

  function encodeData(text, version) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const info = VERSIONS[version];
    const dataCw = info.blocks.reduce((sum, [d, , c]) => sum + d * c, 0);
    const bits = [];
    const push = (value, length) => {
      for (let i = length - 1; i >= 0; i -= 1) bits.push((value >> i) & 1);
    };
    push(0b0100, 4); // mode octet
    push(bytes.length, 8); // indicateur de longueur (versions 1-9)
    for (const b of bytes) push(b, 8);
    const capacity = dataCw * 8;
    push(0, Math.min(4, capacity - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      codewords.push(bits.slice(i, i + 8).reduce((acc, bit) => (acc << 1) | bit, 0));
    }
    let pad = 0xEC;
    while (codewords.length < dataCw) {
      codewords.push(pad);
      pad = pad === 0xEC ? 0x11 : 0xEC;
    }
    // Découpage en blocs + ECC + entrelacement
    const blocks = [];
    let offset = 0;
    for (const [dataLen, ecLen, count] of info.blocks) {
      for (let b = 0; b < count; b += 1) {
        const data = codewords.slice(offset, offset + dataLen);
        offset += dataLen;
        blocks.push({ data, ec: rsEncode(data, ecLen) });
      }
    }
    const result = [];
    const maxData = Math.max(...blocks.map((b) => b.data.length));
    for (let i = 0; i < maxData; i += 1) {
      for (const block of blocks) if (i < block.data.length) result.push(block.data[i]);
    }
    const maxEc = Math.max(...blocks.map((b) => b.ec.length));
    for (let i = 0; i < maxEc; i += 1) {
      for (const block of blocks) if (i < block.ec.length) result.push(block.ec[i]);
    }
    return result;
  }

  function buildMatrix(version, codewords) {
    const size = VERSIONS[version].size;
    const modules = Array.from({ length: size }, () => new Array(size).fill(null));
    const reserved = Array.from({ length: size }, () => new Array(size).fill(false));

    function placeFinder(r, c) {
      for (let i = -1; i <= 7; i += 1) {
        for (let j = -1; j <= 7; j += 1) {
          const row = r + i;
          const col = c + j;
          if (row < 0 || col < 0 || row >= size || col >= size) continue;
          const on = i >= 0 && i <= 6 && j >= 0 && j <= 6 && (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4));
          modules[row][col] = on;
          reserved[row][col] = true;
        }
      }
    }
    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Zones de format (réservées)
    for (let i = 0; i <= 8; i += 1) {
      if (!reserved[8][i]) reserved[8][i] = true;
      if (!reserved[i][8]) reserved[i][8] = true;
    }
    for (let i = 0; i < 8; i += 1) {
      reserved[8][size - 1 - i] = true;
      reserved[size - 1 - i][8] = true;
    }
    reserved[size - 8][8] = true; // module sombre

    // Timing
    for (let i = 8; i < size - 8; i += 1) {
      if (!reserved[6][i]) modules[6][i] = i % 2 === 0;
      if (!reserved[i][6]) modules[i][6] = i % 2 === 0;
    }

    // Alignements
    const align = VERSIONS[version].alignment;
    for (const r of align) {
      for (const c of align) {
        if (reserved[r] && reserved[r][c]) continue;
        for (let i = -2; i <= 2; i += 1) {
          for (let j = -2; j <= 2; j += 1) {
            const on = Math.max(Math.abs(i), Math.abs(j)) !== 1;
            modules[r + i][c + j] = on;
            reserved[r + i][c + j] = true;
          }
        }
      }
    }

    // Données en zigzag
    let bitIndex = 0;
    const totalBits = codewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert += 1) {
        for (let j = 0; j < 2; j += 1) {
          const col = right - j;
          const row = ((right + 1) % 4 < 2) ? size - 1 - vert : vert;
          if (!reserved[row][col]) {
            modules[row][col] = bitIndex < totalBits ? ((codewords[bitIndex >> 3] >> (7 - (bitIndex & 7))) & 1) === 1 : false;
            bitIndex += 1;
          }
        }
      }
    }
    return modules;
  }

  const MASKS = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];

  function applyMask(modules, maskIndex) {
    const size = modules.length;
    const out = modules.map((row) => row.slice());
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (modules[r][c] !== null && MASKS[maskIndex](r, c)) out[r][c] = !out[r][c];
      }
    }
    return out;
  }

  function formatBits(maskIndex) {
    // Niveau M = 00, puis 3 bits de masque, BCH(15,5) générateur 0x537, masque 0x5412
    let data = (0b00 << 3) | maskIndex;
    let rem = data << 10;
    for (let i = 14; i >= 10; i -= 1) {
      if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | (rem & 0x3FF)) ^ 0x5412;
  }

  function placeFormat(modules, maskIndex) {
    const size = modules.length;
    const bits = formatBits(maskIndex);
    const get = (i) => ((bits >> (14 - i)) & 1) === 1;
    for (let i = 0; i <= 5; i += 1) { modules[8][i] = get(i); modules[i][8] = get(i); }
    modules[8][7] = get(6);
    modules[8][8] = get(7);
    modules[7][8] = get(8);
    for (let i = 9; i <= 14; i += 1) modules[14 - i][8] = get(i);
    for (let i = 0; i < 8; i += 1) modules[size - 1 - i][8] = get(i);
    for (let i = 8; i < 15; i += 1) modules[8][size - 15 + i] = get(i);
    modules[size - 8][8] = true; // module sombre
  }

  function penalty(modules) {
    const size = modules.length;
    let score = 0;
    for (let r = 0; r < size; r += 1) {
      let run = 1;
      for (let c = 1; c < size; c += 1) {
        if (modules[r][c] === modules[r][c - 1]) run += 1;
        else { if (run >= 5) score += run - 2; run = 1; }
      }
      if (run >= 5) score += run - 2;
    }
    for (let c = 0; c < size; c += 1) {
      let run = 1;
      for (let r = 1; r < size; r += 1) {
        if (modules[r][c] === modules[r - 1][c]) run += 1;
        else { if (run >= 5) score += run - 2; run = 1; }
      }
      if (run >= 5) score += run - 2;
    }
    for (let r = 0; r < size - 1; r += 1) {
      for (let c = 0; c < size - 1; c += 1) {
        if (modules[r][c] === modules[r][c + 1] && modules[r][c] === modules[r + 1][c] && modules[r][c] === modules[r + 1][c + 1]) score += 3;
      }
    }
    let dark = 0;
    for (let r = 0; r < size; r += 1) for (let c = 0; c < size; c += 1) if (modules[r][c]) dark += 1;
    score += Math.abs(Math.floor((dark * 100) / (size * size) / 5) - 10) * 10;
    return score;
  }

  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const version = pickVersion(bytes.length);
    const codewords = encodeData(text, version);
    const base = buildMatrix(version, codewords);
    let best = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m += 1) {
      const masked = applyMask(base, m);
      placeFormat(masked, m);
      const score = penalty(masked);
      if (score < bestScore) {
        bestScore = score;
        best = masked;
      }
    }
    return { matrix: best, size: VERSIONS[version].size, version };
  }

  function renderSvg(text, options = {}) {
    const { matrix, size } = encode(text);
    const quiet = 4;
    const scale = options.scale || 6;
    const dim = (size + quiet * 2) * scale;
    let rects = "";
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (matrix[r][c]) rects += `<rect x="${(c + quiet) * scale}" y="${(r + quiet) * scale}" width="${scale}" height="${scale}"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><g fill="#000000">${rects}</g></svg>`;
  }

  window.QrLocal = Object.freeze({ encode, renderSvg });
})();
