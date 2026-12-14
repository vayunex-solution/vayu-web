'use client';

let cachedFingerprint = null;
let pendingPromise = null;

const STORAGE_KEY = 'vayunex_fp_visitor_v1';

export async function getVisitorFingerprint() {
  if (typeof window === 'undefined') return null;

  if (cachedFingerprint) return cachedFingerprint;

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.visitorId) {
        cachedFingerprint = parsed;
        return cachedFingerprint;
      }
    }
  } catch (e) {}

  if (!pendingPromise) {
    pendingPromise = (async () => {
      try {
        const FingerprintJS = await import('@fingerprintjs/fingerprintjs');
        const fp = await FingerprintJS.load();
        const result = await fp.get();

        const payload = {
          visitorId: result.visitorId,
          confidence: result.confidence?.score ?? null,
          platform:
            result.components?.platform?.value ||
            navigator.platform ||
            'Unknown',
          timezone:
            result.components?.timezone?.value ||
            Intl.DateTimeFormat().resolvedOptions().timeZone ||
            'Unknown',
          screen:
            Array.isArray(result.components?.screenResolution?.value)
              ? result.components.screenResolution.value.join('x')
              : `${window.screen?.width || 0}x${window.screen?.height || 0}`,
          language: navigator.language || 'en',
        };

        cachedFingerprint = payload;
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {}

        return payload;
      } catch (err) {
        return null;
      } finally {
        pendingPromise = null;
      }
    })();
  }

  return pendingPromise;
}

export function getCachedFingerprintSync() {
  if (cachedFingerprint) return cachedFingerprint;
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.visitorId) {
        cachedFingerprint = parsed;
        return parsed;
      }
    }
  } catch (e) {}
  return null;
}
