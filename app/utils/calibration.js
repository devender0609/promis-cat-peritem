// Patient-closer calibration (static):
// - Domain-specific alpha (PF 0.80, PI 0.92, SR 0.78)
// - Severity-aware offsets with domain-specific ramps (no weekly updates)
import mapping from "../mapping_shrink085.json";

function clamp(v, lo=20, hi=80){ return Math.max(lo, Math.min(hi, v)); }

function weightBySeverity(t, domain){
  const d = Math.abs((t ?? 50) - 50);
  const ramps = {
    "Physical Function": { start: 2, full: 8 },
    "Pain Interference": { start: 3, full: 12 },
    "Ability to Participate in Social Roles": { start: 2, full: 6 },
    "Anxiety": { start: 3, full: 10 },
    "Depression": { start: 3, full: 10 },
  };
  const cfg = ramps[domain] || { start: 3, full: 10 };
  const w = (d - cfg.start) / Math.max(1e-6, (cfg.full - cfg.start));
  return Math.max(0, Math.min(1, w));
}

export function linkedTFinal({ domain, ourT, seT, site }){
  const dom = mapping?.domains?.[domain] || {};
  const alpha = Number.isFinite(dom.alpha) ? dom.alpha : (mapping?.alpha ?? 0.90);
  const baseOffset = Number.isFinite(dom.offset) ? dom.offset : 0;
  const w = weightBySeverity(ourT, domain);
  const offset = baseOffset * w;
  const y = offset + 50 + alpha * ((ourT ?? 50) - 50);
  return clamp(y);
}
