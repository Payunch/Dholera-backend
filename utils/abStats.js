/**
 * Standard normal cumulative distribution function approximation (Abramowitz & Stegun).
 */
function normalCdf(x) {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absX);
  const poly = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erf = 1 - poly * Math.exp(-absX * absX);
  return 0.5 * (1 + sign * erf);
}

/**
 * Computes two-proportion Z-test significance and governance checks for A/B experiments.
 */
function computeAbSignificance(nA, cA, nB, cB, minSamplesPerVariant = 100) {
  const exposuresA = Math.max(0, Number(nA) || 0);
  const exposuresB = Math.max(0, Number(nB) || 0);
  const conversionsA = Math.min(exposuresA, Math.max(0, Number(cA) || 0));
  const conversionsB = Math.min(exposuresB, Math.max(0, Number(cB) || 0));

  const crA = exposuresA > 0 ? conversionsA / exposuresA : 0;
  const crB = exposuresB > 0 ? conversionsB / exposuresB : 0;
  const relativeLiftPct = crA > 0 ? ((crB - crA) / crA) * 100 : (crB > 0 ? 100 : 0);

  let zScore = 0;
  let pValue = 1;
  if (exposuresA > 0 && exposuresB > 0) {
    const pooled = (conversionsA + conversionsB) / (exposuresA + exposuresB);
    const se = Math.sqrt(pooled * (1 - pooled) * (1 / exposuresA + 1 / exposuresB));
    if (se > 0) {
      zScore = (crB - crA) / se;
      pValue = Math.max(0, Math.min(1, 2 * (1 - normalCdf(Math.abs(zScore)))));
    }
  }

  const confidencePct = (1 - pValue) * 100;
  const hasMinSample = exposuresA >= minSamplesPerVariant && exposuresB >= minSamplesPerVariant;
  const isSignificant = hasMinSample && pValue < 0.05;

  let governanceStatus = 'collecting_data';
  if (isSignificant) {
    governanceStatus = 'significant';
  } else if (hasMinSample) {
    governanceStatus = 'inconclusive';
  }

  const winner = isSignificant ? (crB >= crA ? 'B' : 'A') : null;

  return {
    exposuresA,
    conversionsA,
    crA: Number((crA * 100).toFixed(2)),
    exposuresB,
    conversionsB,
    crB: Number((crB * 100).toFixed(2)),
    relativeLiftPct: Number(relativeLiftPct.toFixed(1)),
    zScore: Number(zScore.toFixed(3)),
    pValue: Number(pValue.toFixed(4)),
    confidencePct: Number(confidencePct.toFixed(1)),
    minSamplesPerVariant,
    hasMinSample,
    isSignificant,
    governanceStatus,
    winner,
  };
}

module.exports = { computeAbSignificance, normalCdf };
