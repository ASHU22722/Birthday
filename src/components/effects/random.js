/** Tiny seeded RNG so generated particles stay stable between renders. */
export function seededRandom(seed = 42) {
  let value = seed >>> 0
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const pair = (rng, min, max) => min + rng() * (max - min)
