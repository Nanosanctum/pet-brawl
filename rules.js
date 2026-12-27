(() => {
  const D = 86400, MOD = 2147483647, MUL = 48271;
  const spots = ['Beach_01', 'Green_01', 'Green_02', 'Green_03', 'Meadow_01', 'Meadow_02', 'Stone_01', 'Stone_02', 'Stone_03', 'Tree_01', 'Volcano_01', 'Volcano_02'];
  const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
  const spotAt = r => spots[(r + 7 * Math.floor(r / 48)) * 5 % 12];
  const boss = t => {
    const round = Math.floor(t / 1800), live = t % 1800 < 600, r = live ? round : round + 1;
    return { live, round: r, spot: spotAt(r), at: r * 1800, end: r * 1800 + 600 };
  };
  const moon = t => {
    let k = Math.floor((t - 960) / 5400);
    if (t >= k * 5400 + 960 + 200) k++;
    const at = k * 5400 + 960;
    return { at, end: at + 200, now: t >= at };
  };
  const clock = t => (((20 + (t - 960) / 600 * 24) % 24) + 24) % 24;
  const night = t => { const c = clock(t); return c >= 20 || c < 4; };
  const season = t => ({ id: seasons[Math.floor(t / 9000) % 4], next: seasons[(Math.floor(t / 9000) + 1) % 4], end: (Math.floor(t / 9000) + 1) * 9000 });
  const turn = (n, total) => n % total;
  const half = t => Math.floor(t / 1800), day = t => Math.floor(t / D);
  const mix = seed => {
    let s = seed % (MOD - 1) + 1;
    for (const k of [15, 12, 16]) { s = s * MUL % MOD; s = ((s ^ (s >>> k)) >>> 0) % (MOD - 1) + 1; }
    return s;
  };
  const dice = seed => { let s = mix(seed) % (MOD - 1) + 1; for (let i = 0; i < 3; i++) s = s * MUL % MOD; return s / MOD; };
  const egg = (d, list) => {
    const L = [...list].sort((a, b) => a[0] < b[0] ? -1 : 1);
    let x = dice(d) * L.reduce((s, e) => s + e[1], 0);
    for (const [id, w] of L) { x -= w; if (x < 0) return id; }
    return L[L.length - 1][0];
  };
  const nextBoss = (spot, t) => { let r = Math.floor(t / 1800); if (t % 1800 >= 600) r++; while (spotAt(r) !== spot) r++; return r * 1800; };
  globalThis.Rules = { spots, boss, spotAt, moon, clock, night, season, turn, half, day, egg, nextBoss, dayEnd: t => (day(t) + 1) * D };
})();
