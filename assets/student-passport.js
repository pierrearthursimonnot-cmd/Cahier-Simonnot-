"use strict";

const PASSPORT_VERSION = 1;
const PASSPORT_STORAGE_KEYS = ["portail_acad_progress_v2", "cahiers-simonnot-progress-v1"];
const PASSPORT_COURSE_ID = /^[a-z0-9][a-z0-9-]{0,31}$/;
const PASSPORT_CHAPTER_ID = /^ch\d{2}$/;
const PASSPORT_SYNC_PREFIX = "#sync=";
const PASSPORT_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function passportChapterNumber(chapterId) {
  return Number(String(chapterId).replace(/\D/g, ""));
}

function passportCrc16(bytes) {
  let crc = 0xffff;
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc & 0xffff;
}

function passportToBase64(bytes) {
  let output = "";
  for (let index = 0; index < bytes.length; index += 3) {
    const first = bytes[index];
    const second = bytes[index + 1];
    const third = bytes[index + 2];
    output += PASSPORT_ALPHABET[first >> 2];
    output += PASSPORT_ALPHABET[((first & 0x03) << 4) | ((second ?? 0) >> 4)];
    if (second === undefined) break;
    output += PASSPORT_ALPHABET[((second & 0x0f) << 2) | ((third ?? 0) >> 6)];
    if (third === undefined) break;
    output += PASSPORT_ALPHABET[third & 0x3f];
  }
  return output;
}

function passportFromBase64(code) {
  const bytes = [];
  let buffer = 0;
  let bits = 0;
  for (const character of code) {
    const value = PASSPORT_ALPHABET.indexOf(character);
    if (value === -1) return null;
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((buffer >> bits) & 0xff);
    }
  }
  return bytes;
}

function passportNormalizeCode(value) {
  const raw = String(value ?? "").trim().replace(/\s+/g, "");
  const stripped = raw.startsWith(PASSPORT_SYNC_PREFIX)
    ? raw.slice(PASSPORT_SYNC_PREFIX.length)
    : raw.startsWith("sync=")
      ? raw.slice(5)
      : raw;
  if (!stripped || !/^[A-Za-z0-9_-]+$/.test(stripped)) return "";
  return stripped;
}

function passportReadScores(value) {
  const scores = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return scores;
  let source = null;
  if (value.courses && typeof value.courses === "object" && !Array.isArray(value.courses)) {
    source = {};
    for (const [courseId, entry] of Object.entries(value.courses)) {
      const quizScores = entry && typeof entry === "object" ? entry.quizScores : null;
      if (quizScores && typeof quizScores === "object" && !Array.isArray(quizScores)) {
        source[courseId] = quizScores;
      }
    }
  } else if (value.scores && typeof value.scores === "object" && !Array.isArray(value.scores)) {
    source = value.scores;
  } else {
    source = value;
  }
  for (const [courseId, chapters] of Object.entries(source)) {
    if (!PASSPORT_COURSE_ID.test(courseId)) continue;
    if (!chapters || typeof chapters !== "object" || Array.isArray(chapters)) continue;
    const clean = {};
    for (const [chapterId, rawScore] of Object.entries(chapters)) {
      if (!PASSPORT_CHAPTER_ID.test(chapterId)) continue;
      const score = typeof rawScore === "number" ? rawScore : Number.NaN;
      if (!Number.isInteger(score) || score < 1 || score > 10) continue;
      clean[chapterId] = score;
    }
    if (Object.keys(clean).length) scores[courseId] = clean;
  }
  return scores;
}

function passportEncode(value) {
  const scores = passportReadScores(value);
  const courseIds = Object.keys(scores).sort();
  if (!courseIds.length) return "";
  if (courseIds.length > 32) throw new RangeError("Trop de parcours pour un code court.");
  const bytes = [PASSPORT_VERSION, courseIds.length];
  for (const courseId of courseIds) {
    const chapters = scores[courseId];
    const chapterIds = Object.keys(chapters).sort();
    if (chapterIds.length > 63) throw new RangeError(`Trop de chapitres pour ${courseId}.`);
    bytes.push(courseId.length);
    for (let index = 0; index < courseId.length; index += 1) {
      bytes.push(courseId.charCodeAt(index));
    }
    bytes.push(chapterIds.length);
    for (const chapterId of chapterIds) {
      const number = passportChapterNumber(chapterId);
      if (number < 1 || number > 15) throw new RangeError(`Chapitre hors format court : ${chapterId}.`);
      bytes.push((number << 4) | chapters[chapterId]);
    }
  }
  const crc = passportCrc16(bytes);
  bytes.push(crc >> 8, crc & 0xff);
  return passportToBase64(bytes);
}

function passportDecode(value) {
  const code = passportNormalizeCode(value);
  if (!code) return { ok: false, error: "code-vide" };
  const bytes = passportFromBase64(code);
  if (!bytes || bytes.length < 4) return { ok: false, error: "code-illisible" };
  if (passportToBase64(bytes) !== code) return { ok: false, error: "code-non-canonique" };
  const body = bytes.slice(0, -2);
  const expected = (bytes[bytes.length - 2] << 8) | bytes[bytes.length - 1];
  if (passportCrc16(body) !== expected) return { ok: false, error: "crc-invalide" };
  if (body[0] !== PASSPORT_VERSION) return { ok: false, error: "version-inconnue" };
  const courseCount = body[1];
  if (!courseCount || courseCount > 32) return { ok: false, error: "parcours-invalide" };
  let cursor = 2;
  const scores = {};
  for (let index = 0; index < courseCount; index += 1) {
    if (cursor >= body.length) return { ok: false, error: "code-tronque" };
    const idLength = body[cursor];
    cursor += 1;
    if (!idLength || cursor + idLength + 1 > body.length) return { ok: false, error: "code-tronque" };
    let courseId = "";
    for (let letter = 0; letter < idLength; letter += 1) {
      courseId += String.fromCharCode(body[cursor]);
      cursor += 1;
    }
    if (!PASSPORT_COURSE_ID.test(courseId)) return { ok: false, error: "parcours-inconnu" };
    const chapterCount = body[cursor];
    cursor += 1;
    if (!chapterCount || cursor + chapterCount > body.length) return { ok: false, error: "code-tronque" };
    const chapters = {};
    for (let chapter = 0; chapter < chapterCount; chapter += 1) {
      const packed = body[cursor];
      cursor += 1;
      const number = packed >> 4;
      const score = packed & 0x0f;
      if (number < 1 || score < 1 || score > 10) return { ok: false, error: "score-invalide" };
      chapters[`ch${String(number).padStart(2, "0")}`] = score;
    }
    scores[courseId] = chapters;
  }
  if (cursor !== body.length) return { ok: false, error: "octets-superflus" };
  return { ok: true, scores };
}

function passportMerge(left, right) {
  const merged = passportReadScores(left);
  for (const [courseId, chapters] of Object.entries(passportReadScores(right))) {
    if (!merged[courseId]) merged[courseId] = {};
    for (const [chapterId, score] of Object.entries(chapters)) {
      const previous = merged[courseId][chapterId];
      merged[courseId][chapterId] = typeof previous === "number" ? Math.max(previous, score) : score;
    }
  }
  return merged;
}

function passportBuildSyncHash(value) {
  const code = passportNormalizeCode(value);
  return code ? `${PASSPORT_SYNC_PREFIX}${code}` : "";
}

function passportParseSyncHash(value) {
  const raw = String(value ?? "");
  if (!raw.includes("sync=")) return "";
  return passportNormalizeCode(raw);
}

function passportStorage(candidate) {
  const storage = candidate || (typeof window !== "undefined" ? window.localStorage : null);
  if (!storage || typeof storage.getItem !== "function") return null;
  return storage;
}

function passportLoadScores(candidate) {
  const storage = passportStorage(candidate);
  if (!storage) return { key: PASSPORT_STORAGE_KEYS[0], scores: {} };
  for (const key of PASSPORT_STORAGE_KEYS) {
    try {
      const raw = storage.getItem(key);
      if (!raw) continue;
      const scores = passportReadScores(JSON.parse(raw));
      if (Object.keys(scores).length) return { key, scores };
    } catch (error) {
      continue;
    }
  }
  return { key: PASSPORT_STORAGE_KEYS[0], scores: {} };
}

function passportSaveScores(candidate, key, scores) {
  const storage = passportStorage(candidate);
  if (!storage) return false;
  const clean = passportReadScores(scores);
  const target = PASSPORT_STORAGE_KEYS.includes(key) ? key : PASSPORT_STORAGE_KEYS[0];
  let payload = { version: 1, scores: clean };
  if (target === PASSPORT_STORAGE_KEYS[0]) {
    const courses = {};
    for (const [courseId, chapters] of Object.entries(clean)) {
      const values = Object.values(chapters);
      courses[courseId] = {
        chaptersCompleted: Object.keys(chapters).filter((chapterId) => chapters[chapterId] >= 8).sort(),
        quizScores: chapters,
        bestScore: Math.max(...values)
      };
    }
    payload = { version: 2, courses };
  }
  try {
    storage.setItem(target, JSON.stringify(payload));
    return true;
  } catch (error) {
    return false;
  }
}

function passportClearScores(candidate) {
  const storage = passportStorage(candidate);
  if (!storage) return false;
  for (const key of PASSPORT_STORAGE_KEYS) {
    try {
      storage.removeItem(key);
    } catch (error) {
      return false;
    }
  }
  return true;
}

function passportExportPayload(value) {
  return {
    format: "cahier-passport",
    version: PASSPORT_VERSION,
    exportedAt: new Date().toISOString(),
    code: passportEncode(value),
    scores: passportReadScores(value)
  };
}

function passportImportPayload(value) {
  if (!value || typeof value !== "object") return null;
  const scores = passportReadScores(value.scores);
  if (Object.keys(scores).length) return scores;
  if (typeof value.code !== "string") return null;
  const decoded = passportDecode(value.code);
  return decoded.ok ? decoded.scores : null;
}

if (typeof window !== "undefined") {
  window.StudentPassport = Object.freeze({
    version: PASSPORT_VERSION,
    storageKeys: PASSPORT_STORAGE_KEYS,
    crc16: passportCrc16,
    normalizeCode: passportNormalizeCode,
    readScores: passportReadScores,
    encode: passportEncode,
    decode: passportDecode,
    merge: passportMerge,
    buildSyncHash: passportBuildSyncHash,
    parseSyncHash: passportParseSyncHash,
    loadScores: passportLoadScores,
    saveScores: passportSaveScores,
    clearScores: passportClearScores,
    exportPayload: passportExportPayload,
    importPayload: passportImportPayload
  });
}
