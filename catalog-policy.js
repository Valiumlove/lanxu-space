// Shared by the browser and snapshot synchronizer. Counts refer to independent
// catalogs, so a healthy source cannot hide another source losing its contents.
(() => {
  const minimums = Object.freeze({
    "surge-rules": 800,
    "egern-rules": 800,
    "mihomo-rules": 800,
    "loon-rules": 800,
    "quantumultx-rules": 800,
    "shadowrocket-rules": 800,
    "singbox-rules": 800,
    "stash-rules": 800,
    "surge-modules": 1000,
    "egern-modules": 900,
    "egern-widgets": 35,
    "yfamily-shadowrocket": 250,
    "yfamily-quantumultx": 250,
    "yfamily-stash": 250,
    "yfamily-loon": 250,
  });
  const minimumRetainedRatio = 0.8;

  function assertCatalogCount(key, current, previous) {
    if (!Object.hasOwn(minimums, key)) throw new Error(`Unknown catalog: ${key}.`);
    if (!Number.isSafeInteger(current) || current < minimums[key]) {
      throw new Error(`${key}: ${current} entries is below the safety minimum of ${minimums[key]}.`);
    }
    if (previous !== undefined) {
      if (!Number.isSafeInteger(previous) || previous < 0) {
        throw new Error(`${key}: invalid previous catalog count.`);
      }
      if (current < Math.ceil(previous * minimumRetainedRatio)) {
        throw new Error(`${key}: catalog shrank from ${previous} to ${current}; at least ${Math.ceil(previous * minimumRetainedRatio)} entries (80%) must remain. Review the upstream before changing the baseline.`);
      }
    }
    return current;
  }

  globalThis.CatalogPolicy = Object.freeze({ minimums, minimumRetainedRatio, assertCatalogCount });
})();
