/**
 * Compact row builder for the HY Diseases Rapid banks. Each wrong option is
 * written once as [name, why it is wrong here, when it WOULD be right], and
 * row() spreads that into the standard HY Fun Rapid item shape:
 * { id, ch, q, a, n[3], k, w{distractor: why}, hy[], when{distractor: when} }.
 */
export const row = (id, ch, q, a, k, hy, ...opts) => ({
  id,
  ch,
  q,
  a,
  n: opts.map(o => o[0]),
  k,
  w: Object.fromEntries(opts.map(o => [o[0], o[1]])),
  hy,
  when: Object.fromEntries(opts.map(o => [o[0], o[2]])),
});
