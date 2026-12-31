{
  const D = window.PB, X = window.TXT, R = window.Rules;
  const PLAY = 'https://www.roblox.com/games/136794515472848', GROUP = 'https://www.roblox.com/communities/817442646', TUBE = 'https://www.youtube.com/@PetBrawlGame', XCOM = 'https://x.com/PetBrawlGame';
  const $ = id => document.getElementById(id), page = $('page');
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };
  let L = store.get('pb-lang') ?? (/^zh/i.test(navigator.language || '') ? 'zh' : 'en');
  let layer = 'bosses', picked = '', query = '', rarity = '';

  const now = () => Math.floor(Date.now() / 1000);
  const t = (p, ...a) => (L === 'zh' ? p[1] : p[0]).replace(/\{(\d)\}/g, (_, i) => a[i - 1]);
  const nm = o => o[L];
  const sep = () => L === 'zh' ? '，' : ', ', gap = () => L === 'zh' ? '' : ' ', dot = () => L === 'zh' ? '。' : '. ';
  const img = (n, c = '', alt = '') => `<img src="img/${n}.webp" class="${c}" alt="${alt}" loading="lazy">`;
  const UNITS = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
  const num = v => {
    v = Number(v); if (v < 1000) return String(+v.toPrecision(3));
    let k = Math.floor(Math.log10(v) / 3 + 1e-9), m = +(v / 10 ** (k * 3)).toPrecision(3);
    if (m >= 1000) { m /= 1000; k++; }
    return m + UNITS[k];
  };
  const left = s => {
    s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`;
  };
  const at = s => new Date(s * 1000).toLocaleTimeString(L === 'zh' ? 'zh-CN' : 'en-US', { hour: 'numeric', minute: '2-digit' });
  const until = (s, c = 'clock') => `<span class="${c}" data-until="${s}">${left(s - now())}</span>`;
  const bossOf = spot => D.bosses.find(b => b.spot === spot);
  const U = X.ui, V = X.live;

  const head = (k, zone, pet) => `<section class="band stud head" style="--zone:var(--${zone})"><div><h1>${t(X[k].title)}</h1><p>${t(X[k].lead)}</p></div>${img('hero-' + pet).replace(' loading="lazy"', '')}</section>`;
  const egg = () => R.egg(R.day(now()), D.side.Egg.daily);
  const beasts = { Rex: ['T-Rex', '霸王龙'], Bear: ['Obsidian Bear', '黑曜巨熊'], Crystal: ['Crystal Dragon', '水晶龙'], Gorilla: ['Gorilla', '大猩猩'], North: ['North Pole Dragon', '北极龙'], Lava: ['Lava Dragon', '熔岩龙'] };
  const beast = () => t(beasts[D.beasts[R.turn(R.day(now()), D.beasts.length)].id]);
  const nightEdge = s => {
    const c = R.clock(s), to = R.night(s) ? 4 : 20;
    return s + Math.ceil(((to - c + 24) % 24) / 24 * 600);
  };
  const liveBox = () => {
    const s = now(), b = R.boss(s), B = bossOf(b.spot), N = bossOf(R.spotAt(b.round + 1)), m = R.moon(s), se = R.season(s), nt = R.night(s);
    return `<div class="nowgrid">
      <div class="box boss"><div class="row">${img('boss-' + B.id, 'face')}<div><h3>${nm(B)}</h3><p>${t(B.where)}</p>
        <p class="small" style="margin-top:12px">${t(b.live ? V.bossLive : V.bossNext)}</p>${until(b.live ? b.end : b.at)}
        <p><a class="link" href="#map-${B.id}">${t(U.onMap)}</a></p></div></div>
        <p class="then">${img('boss-' + N.id, 'face')}<span>${t(V.then)} ${at((b.round + 1) * 1800)}<br>${nm(N)}${sep()}${t(N.where)}</span></p></div>
      <div class="box"><h3>${t(V.moon)}</h3><p class="small">${t(m.now ? V.moonNow : V.moonNext)}</p>${until(m.now ? m.end : m.at)}</div>
      <div class="box"><h3>${t(nt ? V.night : V.day)}</h3><p class="small">${t(nt ? V.dayIn : V.nightIn)}</p>${until(nightEdge(s))}</div>
      <div class="box"><h3>${t(X.seasons[se.id])}</h3><p class="small">${t(V.changes, t(X.seasons[se.next]))}</p>${until(se.end)}</div>
      <div class="box"><h3>${t(V.egg)}</h3><div class="row" style="align-items:center">${img(egg(), 'ic')}<p><b>${t(D.items[egg()])}</b><br><span class="small">${t(V.guard)}${gap()}${beast()}</span></p></div><p class="small" style="margin-top:8px">${t(V.reset)} ${until(R.dayEnd(s), '')}</p></div>
    </div>`;
  };
  const sky = () => { const c = R.clock(now()); return c >= 20 || c < 4 ? 'nightt' : c >= 17.5 || c < 6.5 ? 'dusk' : 'dayt'; };
  const home = () => {
    const H = X.home;
    return `<section class="hero"><img src="img/art-charge.webp" alt=""><div class="plate"><div><h1>${L === 'zh' ? '宠物大乱斗' : 'Pet Brawl'}</h1><p>${t(H.lead)}</p></div>
      <div class="btns"><a class="btn" href="${PLAY}">${t(U.play)}</a><a class="btn w" href="#start">${t(X.nav.start)}</a></div></div></section>
    <section class="band stud ${sky()}" id="now"><h2>${t(H.now)}</h2><div id="live">${liveBox()}</div><p class="note" style="margin:16px 0 0">${t(H.nowNote)}</p></section>
    <section class="band"><h2>${t(H.guides)}</h2><div class="grid">${H.cards.map(([k, a, n, p]) => `<a class="box card" href="#${k}">${img(a)}<div><h3>${t(n)}</h3><p>${t(p)}</p></div></a>`).join('')}</div></section>
    <section class="band sand"><div class="duo"><div><h2>${t(H.videoT)}</h2><p>${t(H.videoP)}</p><div class="btns"><a class="btn w" href="${TUBE}">${t(U.youtube)}</a></div></div><a class="shot" href="${TUBE}" aria-label="${t(U.youtube)}">${img('art-youtube')}</a></div></section>
    <section class="band sea"><div class="duo"><div><h2>${t(H.mapT)}</h2><p>${t(H.mapP)}</p><div class="btns"><a class="btn y" href="#map">${t(X.map.title)}</a></div></div><a href="#map" aria-label="${t(X.map.title)}">${img('map')}</a></div></section>
    <section class="band stud wood"><div class="duo"><div class="row" style="justify-content:center;gap:0">${img('hero-Giant_MoonHound')}${img('hero-Quest_SeasonGargoyle')}</div><div><h2>${t(H.secretT)}</h2><p>${t(H.secretP)}</p><div class="btns"><a class="btn y" href="#secrets">${t(X.nav.secrets)}</a></div></div></div></section>`;
  };
  const mutC = { None: '#fff', Golden: '#ffd447', Diamond: '#8fe6ff', Lava: '#ff8f3f', Galaxy: '#c9a6ff', Hacker: '#6bd957', Rainbow: 'linear-gradient(90deg,#ff8a8a,#ffd447,#8be27a,#7fd0ff,#dba6ff)' };
  const cardsOf = a => `<ul class="steps">${a.map(([i, n, p]) => `<li class="box">${img(i, 'ic')}<div><h3>${t(n)}</h3><p>${t(p)}</p></div></li>`).join('')}</ul>`;
  const start = () => {
    const S = X.start;
    return head('start', 'grass', 'TabbyCat') + `
    <section class="band">${cardsOf(S.steps)}</section>
    <section class="band sand"><h2>${t(S.strongT)}</h2>${cardsOf(S.strong)}</section>
    <section class="band"><h2>${t(S.mutT)}</h2><p>${t(S.mutP)}</p><ul class="muts">${D.muts.map(m => `<li><span>${nm(m)}</span><i style="width:${m.mult / 7 * 100}%;background:${mutC[m.id]}">×${m.mult}</i></li>`).join('')}</ul></section>
    <section class="band" style="background:var(--sky)"><h2>${t(S.awayT)}</h2><div class="grid">${S.away.map(([n, p]) => `<div class="box"><h3>${t(n)}</h3><p style="margin:0">${t(p)}</p></div>`).join('')}</div></section>
    <section class="band"><h2>${t(S.opensT)}</h2><ul class="opens">${S.opens.map(([n, p]) => `<li><b>${n}</b>${t(p)}</li>`).join('')}</ul><p style="margin-top:18px">${t(S.opensNote)}</p></section>
    <section class="band grassb"><div class="duo"><div><h2>${t(S.chestT)}</h2><p>${t(S.chestP)}</p><p>${t(S.zoneP)}</p><div class="chips">${S.zones.map(([z, b]) => `<span class="chip">${t(z)}${L === 'zh' ? '：' : ': '}${t(X.buff[b])}</span>`).join('')}</div></div>
      <div><h2>${t(S.eggT)}</h2><p>${t(S.eggP)}</p><ul class="give">${D.eggs.map(e => `<li>${img('Item_Egg_' + e.id, 'ic')}<span>${nm(e)}<br><small style="color:var(--ink)">${e.id === 'Lucky' ? t(S.eggLucky) : e.id === 'Ruby' ? t(S.eggRuby) : t(e.id === 'Rainbow' ? S.eggTop : S.eggMut, nm(D.muts.find(m => m.id === e.id)))}</small></span></li>`).join('')}</ul></div></div></section>
    <section class="band"><div class="row" style="align-items:center;flex-wrap:wrap">${img('hero-Group_ClubCorgi')}<div style="flex:1 1 320px"><h2>${t(S.groupT)}</h2><p>${t(S.groupP)}</p><a class="btn y" href="${GROUP}">${t(U.group)}</a></div></div></section>`;
  };
  const MAIN = p => [(p.x + 1010) / 1572 * 100, (p.z + 3560) / 1542 * 100];
  const ISLE = p => [((p.x - 1680) * 1.6 - 100) * 2 / 1160 * 100, ((p.z + 3010) * 1.6 - 230) * 2 / 740 * 100];
  const qSpot = q => { const a = D.points[q.id]; return a[a.length > 1 ? R.turn(R.half(now()), a.length) : 0]; };
  const isle = q => q.id === 'drop' || q.id === 'cloud';
  const mapItems = () => ({
    bosses: D.bosses.map(b => ({ id: b.id, x: b.x, z: b.z, name: nm(b), inner: img('boss-' + b.id), live: (r => r.live && r.spot === b.spot)(R.boss(now())), card: () => `${img('boss-' + b.id, 'face')}<h3>${nm(b)}</h3><p>${t(b.where)}</p><p class="small">${t(X.bosses.next)}</p>${nextOf(b)}<p><a class="link" href="#boss-${b.id}">${t(X.bosses.dodge)}</a></p>` })),
    quests: X.quests.list.filter(q => !isle(q)).map(q => { const [x, z] = qSpot(q); return { id: q.id, x, z, name: t(q.n), inner: '!', card: () => questCard(q) }; }),
    places: X.map.places.map(p => ({ ...p, name: t(p.n), inner: '★', card: () => `<h3>${t(p.n)}</h3><p>${t(p.p)}</p>` })),
    island: [...X.quests.list.filter(isle).map(q => { const [x, z] = qSpot(q); return { id: q.id, x, z, name: t(q.n), inner: '!', card: () => questCard(q) }; }), ...X.map.island.map((p, i) => ({ ...p, id: 'isle' + i, name: t(p.n), inner: '★', card: () => `<h3>${t(p.n)}</h3><p>${t(p.p)}</p>` }))],
  });
  const questCard = q => `${img('quest-' + q.id)}<h3>${t(q.n)}</h3><p>${t(q.where)}</p>${D.points[q.id].length > 1 ? `<p><b>${t(q.id === 'thief' ? X.map.thiefNow : X.map.startNow)}</b></p>` : ''}<p><a class="link" href="#quest-${q.id}">${t(U.how)}</a></p>`;
  const nextOf = b => { const r = R.boss(now()); return r.live && r.spot === b.spot ? `<p><span class="now-tag">${t(X.bosses.nowTag)}</span> ${until(r.end, '')}</p>` : (n => `<p><b>${at(n)}</b> (${until(n, '')})</p>`)(R.nextBoss(b.spot, now())); };
  const pins = (a, f) => a.map(p => { const [x, y] = f(p); return `<button type="button" class="pin${p.live ? ' live' : ''}" data-pin="${p.id}" aria-pressed="${p.id === picked}" aria-label="${p.name}" title="${p.name}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"><span>${p.inner}</span></button>`; }).join('');
  const map = () => {
    const M = X.map, I = mapItems();
    if (I.island.some(p => p.id === picked)) { /* 留在当前图层 */ } else for (const k of ['bosses', 'quests', 'places']) if (I[k].some(p => p.id === picked)) layer = k;
    const A = I[layer], sel = [...A, ...I.island].find(p => p.id === picked) || (layer === 'bosses' && A.find(p => p.id === bossOf(R.boss(now()).spot).id)) || A[0];
    picked = sel.id;
    return `<section class="band sea"><h1 style="color:#fff">${t(M.title)}</h1><p style="margin:12px 0 20px">${t(M.lead)}</p>
      <div class="seg">${Object.entries(M.layers).map(([k, n]) => `<button type="button" data-layer="${k}" aria-pressed="${k === layer}">${t(n)}</button>`).join('')}</div>
      <div class="mapwrap"><div class="map">${img('map', '', t(M.title))}${pins(A, MAIN)}</div>
      <div class="side"><div class="box pick" id="pick" aria-live="polite">${sel.card()}</div><div class="list">${A.map(p => `<button type="button" data-pin="${p.id}" aria-pressed="${p.id === picked}">${p.name}</button>`).join('')}</div></div></div></section>
      <section class="band" style="background:var(--sky)"><div class="duo"><div><h2>${t(M.islandT)}</h2><p>${t(M.islandP)}</p><div class="list">${I.island.map(p => `<button type="button" data-pin="${p.id}" data-go aria-pressed="${p.id === picked}" style="border-color:var(--ink);color:var(--ink);background:#fff">${p.name}</button>`).join('')}</div></div><div class="map">${img('map-island', '', t(M.islandT))}${pins(I.island, ISLE)}</div></div></section>`;
  };
  const reward = k => {
    const s = D.side[k], W = X.rw, o = [], c = (i, x) => o.push(`<span class="chip">${i ? img(i) : ''}${x}</span>`);
    if (s.pet) c('pet-Quest_ToyMammoth', nm(D.pets.find(p => p.id === 'Quest_ToyMammoth')));
    if (s.daily.length) c(egg(), t(W.egg));
    if (s.diamond) c('', t(W.day, t(s.diamond === 1 ? W.full : s.diamond === .5 ? W.half : W.quarter)));
    c('', t(W.gold, s.gold));
    if (s.books) c('ic-SkillBook', t(W.book, s.books));
    for (const [i, n] of s.items) c(i, `${t(D.items[i])} ×${n}`);
    c('ic-Item_Food_T5', t(W.food, s.food));
    for (const [i, w] of s.chance) c(i, t(W.chance, t(D.items[i]), w / 10));
    c('', t(W.buff, t(X.buff[s.buff[0]]), s.buff[2] / 60));
    return `<div class="chips">${o.join('')}</div>`;
  };
  const quests = () => {
    const Q = X.quests, one = q => `<article class="quest" id="quest-${q.id}"><div>${img('quest-' + q.id)}</div><div><h3>${t(q.n)}</h3><span class="when">${t(U[q.when])}</span>
      <p style="margin:0">${t(q.where)}${dot()}<a class="link" href="#map-${q.id}">${t(U.onMap)}</a></p>
      <ol>${q.how.map(h => `<li>${t(h)}</li>`).join('')}</ol><p class="tip">${t(q.tip)}</p>${q.extra ? `<p><b>${t(V.egg)}${L === 'zh' ? '：' : ': '}</b>${t(D.items[egg()])}${sep()}${t(V.guard)}${gap()}${beast()}${L === 'zh' ? '。' : '.'}</p>` : ''}${reward(q.side)}</div></article>`;
    return head('quests', 'sand', 'RuneCarvedBull') + `<section class="band"><p class="tip">${t(Q.guide)} <a class="link" href="#map-guide">${t(U.onMap)}</a></p><p>${t(Q.note)}</p>
      <h2 style="margin-top:26px">${t(Q.halfT)}</h2><p><b>${t(V.half)} ${until((R.half(now()) + 1) * 1800, '')}</b></p>${Q.list.filter(q => q.when !== 'daily').map(one).join('')}
      <h2 style="margin-top:44px">${t(Q.dayT)}</h2><p><b>${t(V.reset)} ${until(R.dayEnd(now()), '')}</b></p>${Q.list.filter(q => q.when === 'daily').map(one).join('')}
      <div class="box row sand" style="align-items:center;margin-top:18px">${img('pet-Quest_ToyMammoth', 'ic')}<p>${t(Q.mammoth)}</p></div></section>`;
  };
  const secrets = () => {
    const S = X.secrets, m = R.moon(now());
    return `<div class="stud wood">` + `<section class="band"><h1>${t(S.title)}</h1><p style="font-size:19px;font-weight:700;margin-top:14px">${t(S.lead)}</p></section>
      <section class="band" style="padding-top:0"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr))">${S.list.map(q => `<article class="box" style="color:var(--ink)"><div class="row" style="align-items:center">${img(q.img, '', '').replace('<img', '<img width="110" height="110" style="object-fit:contain"')}<h2 style="margin:0">${t(q.n)}</h2></div>
        <p style="margin-top:12px">${t(q.p)}</p><p><b>${t(U.reward)}${L === 'zh' ? '：' : ': '}</b>${t(q.g)}</p><p class="tip" style="margin:0">${t(S.clue)}${L === 'zh' ? '：' : ': '}${t(q.c)}</p>${q.live ? `<p style="margin:12px 0 0"><b>${t(m.now ? V.moonNow : V.moonNext)}</b> ${until(m.now ? m.end : m.at, '')}</p>` : ''}</article>`).join('')}</div>
      <p style="margin-top:22px">${t(S.end)}</p></section></div>`;
  };
  const bosses = () => {
    const B = X.bosses, s = now(), r0 = R.boss(s), order = D.bosses.map(b => [r0.live && r0.spot === b.spot ? 0 : R.nextBoss(b.spot, s), b]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return head('bosses', 'lava', 'Cerberus') + `
    <section class="band"><h2>${t(B.schedT)}</h2><ul class="sched">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const b = bossOf(R.spotAt(r0.round + i)), live = !i && r0.live; return `<li class="${live ? 'live' : ''}"><a href="#boss-${b.id}" aria-label="${nm(b)}">${img('boss-' + b.id, 'face')}</a><b>${live ? t(B.nowTag) : at((r0.round + i) * 1800)}</b>${nm(b)}</li>`; }).join('')}</ul>
      <div class="grid" style="margin-top:14px">${B.facts.map(([n, p]) => `<div><h3>${t(n)}</h3><p>${t(p)}</p></div>`).join('')}</div></section>
    <section class="band lavab"><h2>${t(B.dodge)}</h2><div class="bossgrid">${order.map(b => `<article class="box bossc" id="boss-${b.id}">${img('boss-' + b.id, 'face')}<div><h3>${nm(b)}</h3><p style="margin:0">${t(b.where)}</p>${nextOf(b).replace('<p>', '<p style="margin:4px 0 0">')}<a class="link" href="#map-${b.id}">${t(U.onMap)}</a></div>
      <dl>${b.skills.map((k, i) => `<dt>${nm(k)}</dt><dd>${t(B.dodges[b.id][i])}</dd>`).join('')}</dl><p class="row" style="grid-column:1/-1;align-items:center;gap:8px;margin:0">${img(b.part, 'ic').replace('class="ic"', 'class="ic" style="width:40px;height:40px"')}<b>${t(D.items[b.part])}</b></p></article>`).join('')}</div></section>
    <section class="band"><h2>${t(B.lootT)}</h2><ul class="give">${B.loot.map(([i, n, c]) => `<li>${img(i, 'ic')}<span>${t(n)} ${c}</span></li>`).join('')}</ul><p>${t(B.lootP)}</p>
      <h3 style="margin-top:26px">${t(B.luckT)}</h3><div class="chips">${D.bossLoot.chance.map(([i, w]) => `<span class="chip">${img(i)}${t(D.items[i])} ${w / 10}%</span>`).join('')}</div><p>${t(B.pityP)} ${t(B.tradeP)}</p></section>
    <section class="band sand"><h2>${t(B.killT)}</h2><div class="grid">${B.kills.map(([n, p, w]) => `<div class="box row" style="align-items:center">${img('pet-' + p, 'tile').replace('<img', '<img width="104" height="104"')}<div><div class="big" style="font-size:44px;line-height:1">${n}</div><p>${t(w)}</p></div></div>`).join('')}</div><p style="margin:16px 0 0">${t(B.killP)}</p></section>
    <section class="band" id="hunter"><h2>${t(B.hunterT)}</h2><p>${t(B.hunterP)} <a class="link" href="#map-hunter">${t(U.onMap)}</a></p><div class="grid">${B.hunter.map(([n, pics, need, get]) => `<div class="box"><h3>${t(n)}</h3><div class="pics">${pics.map(i => img(i)).join('')}</div><p style="margin-top:8px"><b>${t(need)}</b></p><p style="margin:0">${t(get)}</p></div>`).join('')}</div>
      <h3 style="margin-top:32px" id="season">${t(B.seasonT)}</h3><p>${t(B.seasonP)}</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">${B.season.map(([s, w]) => { const c = D.seasonCost[s]; return `<div class="box" style="text-align:center">${img('pet-' + c.pet, 'tile').replace('<img', '<img width="110" height="110" style="margin:0 auto"')}<h3 style="margin-top:8px">${nm(D.pets.find(x => x.id === c.pet))}</h3><div class="chips" style="justify-content:center;margin:10px 0">${costOf(s)}</div><p class="small" style="margin:0 auto">${t(D.items[c.cost[0][0]])}${L === 'zh' ? '：' : ': '}${t(w)}</p></div>`; }).join('')}</div>
      <h3 style="margin-top:32px">${t(B.seasonHowT)}</h3><ul style="padding-left:20px;list-style:disc">${B.seasonHow.map(x => `<li>${t(x)}</li>`).join('')}</ul><p><a class="link" href="#items">${t(X.items.lead)}</a></p></section>`;
  };
  const rar = Object.fromEntries(D.rarities.map(r => [r.id, r]));
  const HOW = { spring: 'season', summer: 'season', autumn: 'season', winter: 'season', fusion: 'secrets', moon: 'secrets', side: 'quests', kills100: 'bosses', kills250: 'bosses' };
  const costOf = s => D.seasonCost[s].cost.map(([i, n]) => `<span class="chip">${img(i)}${t(D.items[i])} ×${n}</span>`).join('');
  const petCard = p => {
    const P = X.pets, r = rar[p.r], sp = 'src' in p;
    return `<article class="pet${p.giant ? ' g' : ''}" style="--c:${sp ? '#ffe58a' : r.c}"><div class="pic">${img('pet-' + p.id)}</div><div><h3>${nm(p)}</h3>${sp ? `<p class="r">${t(P.src[p.src])}</p><p>${t(P.mult, p.mult)}</p>${HOW[p.src] === 'season' ? `<div class="chips" style="margin:8px 0">${costOf(p.src[0].toUpperCase() + p.src.slice(1))}</div>` : ''}${HOW[p.src] ? `<p><a class="link" href="#${HOW[p.src]}">${t(U.get)}</a></p>` : ''}` : `<p class="r">${nm(r)}</p><p>${t(P.floor, p.floor)}${sep()}${t(P.odds, num(p.odds))}</p><p>${t(P.atk, num(p.atk))}</p>`}<p class="small">${p.s[L === 'zh' ? 1 : 0]}</p></div></article>`;
  };
  const petGrid = () => {
    const q = query.trim().toLowerCase(), hit = p => !q || p.en.toLowerCase().includes(q) || p.zh.includes(q);
    const a = D.pets.filter(p => !('src' in p) && hit(p) && (!rarity || p.r === rarity)), b = D.pets.filter(p => 'src' in p && hit(p) && (!rarity || rarity === 'special')), P = X.pets;
    if (!a.length && !b.length) return `<p><b>${t(U.none)}</b></p>`;
    return (b.length ? `<h2>${t(P.special)}</h2><p>${t(P.specialNote)}</p><div class="pets">${b.map(petCard).join('')}</div>` : '') + (a.length ? `<h2 style="margin-top:${b.length ? 44 : 0}px">${t(P.normal)}</h2><p>${t(P.oddsNote)}</p><div class="pets">${a.map(petCard).join('')}</div>` : '');
  };
  const pets = () => {
    const P = X.pets, by = id => D.pets.find(p => p.id === id);
    return head('pets', 'sky', 'Pool_Raptor') + `<section class="band"><div class="filters"><input id="q" type="search" placeholder="${t(U.search)}" aria-label="${t(U.search)}" value="${query.replace(/[&<>"]/g, '')}"><select id="rar" aria-label="${t(U.show)}"><option value="">${t(U.all)}</option><option value="special"${rarity === 'special' ? ' selected' : ''}>${t(P.special)}</option>${D.rarities.filter(r => D.pets.some(p => p.r === r.id && !('src' in p))).map(r => `<option value="${r.id}"${rarity === r.id ? ' selected' : ''}>${nm(r)}</option>`).join('')}</select></div><div id="pg">${petGrid()}</div></section>
    <section class="band" style="background:var(--sky)"><h2>${t(P.poolT)}</h2><div class="duo" style="align-items:start">${P.pools.map(([k, n, c]) => { const o = D.pool[k], sum = o.drops.reduce((s, d) => s + d[1], 0) , pity = Object.fromEntries(o.pity), row = (id, pc, py) => `<tr><td><span class="row" style="align-items:center;gap:8px">${img('pet-' + id).replace('<img', '<img width="40" height="40"')}${nm(by(id))}</span></td><td>${pc}</td><td>${py ? t(P.pity, py) : ''}</td></tr>`;
      return `<div class="box"><h3>${t(n)}</h3><p>${t(c)}</p><table>${row(o.top, (100 / o.topOdds).toFixed(2) + '%', o.topPity)}${[...o.drops].reverse().map(([id, w]) => row(id, +(w / sum * 100).toFixed(1) + '%', pity[id])).join('')}</table></div>`; }).join('')}</div><p style="margin:18px 0 0">${t(P.poolP)}</p></section>`;
  };
  const items = () => {
    const I = X.items;
    return head('items', 'sand', 'Pool_Bison') + `<section class="band"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">${I.list.map(([id, pics, n, use, from]) => `<article class="box" id="item-${id}"><div class="pics">${pics.map(i => img(i)).join('')}</div><h3 style="margin-top:8px">${t(n)}</h3><p>${t(use)}</p><p style="margin:0"><b>${t(U.from)}</b></p><ul style="margin:4px 0 0;padding-left:20px;list-style:disc">${from.map(f => `<li>${t(f)}</li>`).join('')}</ul>${id === 'season' || id === 'bone' || id === 'part' ? `<p style="margin:10px 0 0"><a class="link" href="#${id === 'season' ? 'season' : 'hunter'}">${t(X.bosses.hunterT)}</a></p>` : ''}</article>`).join('')}</div></section>`;
  };
  const progress = () => {
    const G = X.progress, C = G.cols, tb = a => `<table><thead><tr><th>${t(C.n)}</th><th>${t(C.gold)}</th><th>${t(C.dmg)}</th><th>${t(C.dia)}</th></tr></thead><tbody>${a.map(f => `<tr><td><b>${f.n}</b>${nm(f)}</td><td>${num(f.gold)}</td><td>${num(f.dmg)}</td><td>${f.dia ? num(f.dia) : '–'}</td></tr>`).join('')}</tbody></table>`;
    return head('progress', 'stone', 'Pool_Bison') + `
    <section class="band" id="tower"><h2>${t(G.towerT)}</h2><p>${t(G.towerP)}</p><div class="figs">${G.tower.map(([n, a, p]) => `<div class="box sand"><div class="big">${n}</div><h3>${t(a)}</h3><p style="margin:0">${t(p)}</p></div>`).join('')}</div><ul class="dots">${G.towerL.map(p => `<li>${t(p)}</li>`).join('')}</ul>
      <div class="duo" style="align-items:start;margin-top:30px"><div><h3>${t(G.testT)}</h3><p>${t(G.testP)}</p></div><div><h3>${t(G.boardT)}</h3><p>${t(G.boardP)}</p></div></div></section>
    <section class="band stoneb"><h2>${t(G.diceT)}</h2><p>${t(G.diceP)}</p><ul class="dice">${D.dice.map(d => `<li><i style="--c:${d.c}"></i><span><b>${nm(d)}</b>${t(G.dcols.luck)} ×${num(d.luck)}<br>${num(d.cost)} ${t(G.dcols.cost)}</span></li>`).join('')}</ul></section>
    <section class="band"><h2>${t(G.talT)}</h2><p>${t(G.talP)}</p><div class="grid">${D.talents.map(a => `<div><h3>${nm(a)}</h3><p style="margin:0">${L === 'zh' ? a.dzh : a.den}</p><small>${t(G.lv, a.max)}${sep()}${t(G.pts, a.cost.reduce((x, y) => x + y, 0))}</small></div>`).join('')}</div></section>
    <section class="band" style="background:#eef9e8"><h2>${t(G.floorsT)}</h2><div class="two">${tb(D.floors.slice(0, 30))}${tb(D.floors.slice(30))}</div></section>`;
  };

  const faq = () => head('faq', 'pink', 'Group_ClubCorgi')  + `<section class="band">${X.faq.list.map(([q, a]) => `<details open><summary>${t(q)}</summary><p>${t(a, at(R.dayEnd(now())))}</p></details>`).join('')}</section>`;

  const PAGES = { home, start, map, quests, secrets, bosses, pets, items, progress, faq };
  X.faq.lead = ['Short answers to what players ask most.', '玩家问得最多的，简单说清楚。'];
  let cur = '';
  const where = () => {
    const h = location.hash.slice(1), [a, ...b] = h.split('-'), rest = b.join('-');
    if (a === 'map') { if (rest) picked = rest; return ['map', '']; }
    if (a === 'quest') return ['quests', h];
    if (a === 'boss') return ['bosses', h];
    if (h === 'tower') return ['progress', h];
    if (a === 'item') return ['items', h];
    if (h === 'hunter' || h === 'season') return ['bosses', h];
    return [PAGES[h] ? h : 'home', ''];
  };
  const chrome = () => {
    document.documentElement.lang = L === 'zh' ? 'zh-CN' : 'en';
    const links = k => Object.entries(X.nav).map(([i, n]) => `<a href="#${i}"${k && i === cur ? ' aria-current="page"' : ''}>${t(n)}</a>`);
    $('nav').innerHTML = links(true).slice(1).join('');
    $('lang').textContent = L === 'zh' ? 'English' : '中文'; $('menu').textContent = t(U.menu);
    $('foot').innerHTML = `<ul>${links(false).map(x => `<li>${x}</li>`).join('')}<li><a href="${PLAY}">${t(U.play)}</a></li><li><a href="${GROUP}">${t(U.group)}</a></li><li><a href="${TUBE}">YouTube</a></li><li><a href="${XCOM}">X (Twitter)</a></li></ul><p>${t(X.foot)}</p>`;
    $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false');
  };
  const draw = keep => {
    const [p, anchor] = where(), y = scrollY; cur = p; chrome(); page.innerHTML = PAGES[p]();
    if (keep) scrollTo(0, y); else if (anchor && $(anchor)) $(anchor).scrollIntoView(); else scrollTo(0, 0);
  };
  const redrawAt = () => { const s = now(), b = R.boss(s), m = R.moon(s); return [b.round, b.live, m.at, m.now, R.night(s), R.season(s).id, R.half(s), R.day(s)].join(); };
  let stamp = redrawAt();
  setInterval(() => {
    for (const e of document.querySelectorAll('[data-until]')) e.textContent = left(e.dataset.until - now());
    const k = redrawAt(); if (k === stamp) return; stamp = k;
    if (cur === 'home') { $('live').innerHTML = liveBox(); $('now').className = `band stud ${sky()}`; }
    else if (cur !== 'pets' && cur !== 'items' && cur !== 'progress' && cur !== 'start') draw(true);
  }, 1000);

  addEventListener('hashchange', () => draw());
  $('lang').onclick = () => { L = L === 'zh' ? 'en' : 'zh'; store.set('pb-lang', L); draw(true); };
  $('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
  page.addEventListener('click', e => {
    const l = e.target.closest('[data-layer]'), p = e.target.closest('[data-pin]');
    if (l) { layer = l.dataset.layer; picked = ''; draw(true); page.querySelector(`[data-layer=${layer}]`).focus({ preventScroll: true }); }
    if (p) { picked = p.dataset.pin; draw(true); const k = $('pick').getBoundingClientRect(); if (k.top > innerHeight - 120 || k.bottom < 90) $('pick').scrollIntoView({ block: 'center' }); }
  });
  page.addEventListener('input', e => { if (e.target.id === 'q') query = e.target.value; else if (e.target.id === 'rar') rarity = e.target.value; else return; $('pg').innerHTML = petGrid(); });

  const hot = window.claude?.hot, boot = d => { if (d?.L) ({ L, query, rarity, layer, picked } = d); draw(); if (d?.y) scrollTo(0, d.y); };
  hot?.snapshot?.(() => ({ L, query, rarity, layer, picked, y: scrollY }));
  if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
