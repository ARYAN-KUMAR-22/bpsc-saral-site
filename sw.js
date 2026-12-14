/* BPSC Saral service worker (offline use). Generated at build time from pwa/sw-template.js by the
   bpsc-service-worker plugin in vite.config.ts: the placeholders are replaced with this build's files.
   - The app shell is stored on the first visit, so the app opens without internet.
   - Every other file (pages, lessons, PYQs) is stored the first time it is opened.
   - Settings → "Download everything for offline use" stores all files at once.
   - Pages (index.html) are fetched from the network first, so updates arrive; files are content-hashed. */
const VERSION = '1f63994bcedb';
const SHELL = ["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","assets/index-xGZaQj1i.js","assets/index-CN0Nlcci.css"];
const ALL = ["./","index.html","manifest.webmanifest","assets/2026-11-30-CfMVzQVV.js","assets/2026-12-07-1BfFao1p.js","assets/BarChart-CxkHWVB2.js","assets/Course-DsIUdhJ-.js","assets/Coverage-DsKqy5No.js","assets/CurrentAffairs-ChSgOLt4.js","assets/Dashboard-B1tnQGsH.js","assets/Hero3D-BldXgGJK.js","assets/Learn-CAr952U0.js","assets/MainsPyq-Bd-rPBaZ.js","assets/NoteButton-Fvb1nqB1.js","assets/Notes-CaBkrkee.js","assets/Planner-FNRam5JV.js","assets/PyqBank-CRa_xqIh.js","assets/QuestionCard-CpqfBegQ.js","assets/Results-CTcmsTw9.js","assets/Revision-CVcij-Lz.js","assets/Search-C3-mqdIJ.js","assets/Settings-CBSbx1wJ.js","assets/Subjects-BPynoJNT.js","assets/TestPlayer-CgLA802t.js","assets/Tests-BrtIniAu.js","assets/WeekChart-cqrbXSTP.js","assets/anc-buddhism-jainism--ULgFt1A.js","assets/anc-buddhism-jainism-DrFWUrV9.js","assets/anc-guptas-CJUohjG2.js","assets/anc-harappan-CVdsWGfc.js","assets/anc-harappan-CttN6xv_.js","assets/anc-harsha-palas-DU8z-MWi.js","assets/anc-mahajanapadas-CXL1VuYN.js","assets/anc-mahajanapadas-DiZNJtNe.js","assets/anc-mauryas-712zDzVV.js","assets/anc-mauryas-C6Jlkux3.js","assets/anc-nalanda-Du4oDkQw.js","assets/anc-post-mauryan-8twsmFRB.js","assets/anc-post-mauryan-BSAWkCCC.js","assets/anc-vedic-C-tcA9L-.js","assets/anc-vedic-CkUtLvp_.js","assets/bih-culture-QKsnbT8o.js","assets/bih-economy-B2DuDEgP.js","assets/bih-geography-DjmZf_Lx.js","assets/bih-history-BMPVRZGh.js","assets/bih-polity-B5n8ICAn.js","assets/bih-schemes-BA7VKsRc.js","assets/course-Brc3EyrE.js","assets/cul-architecture-B0YqtSmN.js","assets/cul-literature-B7uJYx26.js","assets/cul-painting-BytVFOMg.js","assets/cul-performing-BO2S_Fy6.js","assets/eco-agri-CwDANQG3.js","assets/eco-basics-C_C1K-3z.js","assets/eco-external-BSaVUZbZ.js","assets/eco-fiscal-CdkIwW6q.js","assets/eco-hd-sdg-DbV8ez7x.js","assets/eco-inflation-DhwcwhMZ.js","assets/eco-money-C-LIORo-.js","assets/eco-planning-IyeKxW9M.js","assets/eco-poverty-DozHVdgB.js","assets/eco-reforms-C_mi1gYd.js","assets/env-ecology-cd4hERFM.js","assets/exam-pattern-C_LH3gq0.js","assets/exam-pattern-l4AMgoTe.js","assets/geo-agri-DglK8Vm1.js","assets/geo-climate-Dgmp8cx0.js","assets/geo-disasters-BqpTWERs.js","assets/geo-drainage-LGXFUxN4.js","assets/geo-earth-CRTl5kdk.js","assets/geo-india-physio-BirCiuY-.js","assets/geo-monsoon--I-MMMda.js","assets/geo-oceans-fDSYlI7Q.js","assets/geo-population-B1ipBcTV.js","assets/geo-resources-Cx5CZQk8.js","assets/geo-soils-veg-Bf5uLl--.js","assets/geo-transport-D_E46gNn.js","assets/gma-arith-COIfPu5B.js","assets/gma-di-C5n85-sO.js","assets/gma-reasoning-DjORsVT9.js","assets/index-CN0Nlcci.css","assets/index-xGZaQj1i.js","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/mains-answer-C-dRdMEh.js","assets/mains-essay-BS1BwrTM.js","assets/mains-hindi-4PV5uBWw.js","assets/mains-pyq-0E_IM6__.js","assets/med-bhakti-sufi-rUHRC44L.js","assets/med-early-BOIwZgvI.js","assets/med-later-mughals-ChncBMuA.js","assets/med-shershah-akbar-r9cMjwlq.js","assets/med-sultanate-Cc45YO_t.js","assets/med-vijayanagara-DYNa9dqU.js","assets/mod-1857-IfQ3dMWV.js","assets/mod-expansion-h1n8ETRf.js","assets/mod-gandhi-CXFXm2jM.js","assets/mod-inc-Br00DMrx.js","assets/mod-independence-B83GNXtV.js","assets/mod-land-revenue-LgyxGwvY.js","assets/mod-plassey-buxar-Crbb22dq.js","assets/mod-post-1947-Xol7m9U1.js","assets/mod-quit-india-CaMD43Nz.js","assets/mod-reform-BYwFUDDc.js","assets/mod-tribal-CQ2ZQjiy.js","assets/mod-world-CT4bUnFW.js","assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","assets/pol-bodies-BQwDfJQP.js","assets/pol-citizenship-DCh4n7H7.js","assets/pol-dpsp-R7aYEauF.js","assets/pol-executive-BBIfFaZN.js","assets/pol-federalism-DfIPyM7c.js","assets/pol-fr-C9ec62Vh.js","assets/pol-governance-BrI7d_Eh.js","assets/pol-judiciary-CfyJbc5p.js","assets/pol-making-BbxdZve6.js","assets/pol-panchayat-B4cs50Ea.js","assets/pol-parliament-D226RHr7.js","assets/pol-state-C3yWhFxW.js","assets/pyq-DrWDxYiq.js","assets/pyq-hi-BbOOC2PQ.js","assets/sci-biology-Ccn9IsAr.js","assets/sci-chemistry-DFnpcldX.js","assets/sci-health-DxzOmtCh.js","assets/sci-physics-Kgv7PV_l.js","assets/sci-tech-BPMx496l.js","assets/soc-change-D0Wm1K5b.js","assets/soc-society-CsWVdoZy.js","assets/testSession-DXUD0KvM.js","assets/ui-Bi3xaCU1.js"];
const TOTAL_BYTES = 7031901;
const CACHE = 'bpsc-saral-' + VERSION;
const url = f => new URL(f, self.registration.scope).href;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(url))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = new Set(ALL.map(url));
    const cache = await caches.open(CACHE);
    // carry over files from older versions that are still part of this build (lessons that did not change)
    for (const name of await caches.keys()) {
      if (name === CACHE || !name.startsWith('bpsc-saral-')) continue;
      const old = await caches.open(name);
      for (const req of await old.keys()) if (keep.has(req.url) && !(await cache.match(req))) { const r = await old.match(req); if (r) await cache.put(req, r); }
      await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put(url('index.html'), r.clone())); return r; })
      .catch(async () => (await caches.match(url('index.html'))) || (await caches.match(url('./'))) || Response.error()));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok && r.type === 'basic') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});

async function status() {
  const cache = await caches.open(CACHE);
  let have = 0; for (const f of ALL) if (await cache.match(url(f))) have++;
  return { version: VERSION, have, total: ALL.length, bytes: TOTAL_BYTES };
}

self.addEventListener('message', e => {
  const port = e.ports[0]; if (!port) return;
  if (e.data === 'status') { status().then(s => port.postMessage(s)); return; }
  if (e.data === 'download-all') {
    e.waitUntil((async () => {
      const cache = await caches.open(CACHE);
      let done = 0, failed = 0;
      for (const f of ALL) {
        const u = url(f);
        if (!(await cache.match(u))) { try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await cache.put(u, r); else failed++; } catch { failed++; } }
        done++; if (done % 10 === 0 || done === ALL.length) port.postMessage({ done, total: ALL.length, failed });
      }
      port.postMessage({ finished: true, ...(await status()), failed });
    })());
  }
});
