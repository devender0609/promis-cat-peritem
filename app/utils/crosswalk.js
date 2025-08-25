export function applyCrosswalk(mapping, domain, ourT){
  const dom = mapping.domains?.[domain];
  if(!dom || !dom.breakpoints || dom.breakpoints.length < 2) return ourT;
  const bp = dom.breakpoints;
  const xs = bp.map(p=>p.x), ys = bp.map(p=>p.y);
  const interp = (x, xp, yp) => {
    let i = 1;
    while(i < xp.length && x > xp[i]) i++;
    if(i === 1){
      const slope = (yp[1]-yp[0]) / Math.max(1e-9, xp[1]-xp[0]);
      return yp[0] + slope*(x - xp[0]);
    }
    if(i >= xp.length){
      const n = xp.length;
      const slope = (yp[n-1]-yp[n-2]) / Math.max(1e-9, xp[n-1]-xp[n-2]);
      return yp[n-1] + slope*(x - xp[n-1]);
    }
    const x0=xp[i-1], x1=xp[i], y0=yp[i-1], y1=yp[i];
    const t = (x - x0) / Math.max(1e-9, (x1 - x0));
    return y0 + t*(y1 - y0);
  };
  const y = interp(ourT, xs, ys);
  return Math.round(Math.max(20, Math.min(80, y))*10)/10;
}
