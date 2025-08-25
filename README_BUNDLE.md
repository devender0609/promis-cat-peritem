# Bundle README

## Patient-closer Deployable (Static)
- Per-domain offsets: PF -47.2, PI +12.0, SR -52.1 (ANX/DEP 0).
- Domain α: PF 0.80, PI 0.92, SR 0.78 (compress tails).
- Severity-aware offsets: PF ramp full by ±8, SR by ±6, PI by ±12.
- Runtime: `linkedTFinal({ domain, ourT, seT, site })` from `app/utils/calibration.js`.
- No weekly updates required; deterministic outputs.
