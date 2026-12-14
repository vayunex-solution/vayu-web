const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'fingerprints.json');
const MAX_RECORDS = 1000;

let storeCache = null;

function ensureStoreLoaded() {
  if (storeCache) return storeCache;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        storeCache = parsed;
        return storeCache;
      }
    }
  } catch (err) {
    console.error('Fingerprint store load error:', err.message);
  }
  storeCache = {};
  return storeCache;
}

function persistStore(store) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('Fingerprint store write error:', err.message);
  }
}

exports.recordFingerprint = ({
  visitorId,
  meta = {},
  ipAddress = '',
  country = 'Unknown',
  state = '',
  city = 'Unknown',
  device = 'Desktop',
  browser = 'Chrome',
  pageUrl = '/',
  referrer = null,
  sessionId = null,
}) => {
  if (!visitorId || typeof visitorId !== 'string') return null;

  const store = ensureStoreLoaded();
  const nowIso = new Date().toISOString();
  const existing = store[visitorId];

  const isNewSession = Boolean(
    sessionId && (!existing || existing.lastSessionId !== sessionId)
  );

  const record = {
    visitorId,
    confidence: meta?.confidence ?? existing?.confidence ?? null,
    platform: meta?.platform || existing?.platform || 'Unknown',
    timezone: meta?.timezone || existing?.timezone || 'Unknown',
    screen: meta?.screen || existing?.screen || 'Unknown',
    language: meta?.language || existing?.language || 'en',
    ipAddress: ipAddress || existing?.ipAddress || 'Unknown',
    country: country || existing?.country || 'Unknown',
    state: state || existing?.state || '',
    city: city || existing?.city || 'Unknown',
    device: device || existing?.device || 'Desktop',
    browser: browser || existing?.browser || 'Chrome',
    lastPageUrl: pageUrl || existing?.lastPageUrl || '/',
    referrer: referrer || existing?.referrer || null,
    lastSessionId: sessionId || existing?.lastSessionId || null,
    visitCount: existing ? existing.visitCount + (isNewSession ? 1 : 0) : 1,
    eventCount: existing ? existing.eventCount + 1 : 1,
    firstSeenAt: existing?.firstSeenAt || nowIso,
    lastSeenAt: nowIso,
  };

  store[visitorId] = record;

  // Prune oldest entries if exceeding MAX_RECORDS
  const keys = Object.keys(store);
  if (keys.length > MAX_RECORDS) {
    keys
      .sort((a, b) => new Date(store[a].lastSeenAt) - new Date(store[b].lastSeenAt))
      .slice(0, keys.length - MAX_RECORDS)
      .forEach((k) => delete store[k]);
  }

  persistStore(store);
  return record;
};

exports.getFingerprintSummary = (limit = 200) => {
  const store = ensureStoreLoaded();
  const all = Object.values(store).sort(
    (a, b) => new Date(b.lastSeenAt) - new Date(a.lastSeenAt)
  );

  const totalUniqueDevices = all.length;
  const returningDevices = all.filter((item) => item.visitCount > 1).length;
  const withConfidence = all.filter((item) => typeof item.confidence === 'number');
  const avgConfidence =
    withConfidence.length > 0
      ? Number(
          (
            withConfidence.reduce((sum, item) => sum + item.confidence, 0) /
            withConfidence.length
          ).toFixed(3)
        )
      : 0;

  return {
    totalUniqueDevices,
    returningDevices,
    avgConfidence,
    fingerprints: all.slice(0, limit),
  };
};
