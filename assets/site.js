/* Crew Support — site behavior (v2). Settings live in config.js */
{
const CS = window.CS || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = d => { const [y, m, day] = d.split('-').map(Number); return new Date(y, m - 1, day).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); };
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* header: solid after scrolling, mobile menu */
const hdr = $('.hdr'), mb = $('.menu-btn');
const onScroll = () => hdr && hdr.classList.toggle('solid', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if (mb) mb.addEventListener('click', () => { const o = hdr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
$$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

/* scroll reveal */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
$$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* store buttons */
const APPLE = '<svg viewBox="0 0 384 512" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
$$('[data-appstore]').forEach(a => a.href = CS.appStore || '#');
$$('[data-play]').forEach(el => {
  el.innerHTML = CS.googlePlay
    ? `<a class="appbtn" href="${esc(CS.googlePlay)}"><span><small>Get it on</small>Google Play</span></a>`
    : '<span class="soon">Android coming soon</span>';
});

/* forms: post to a form service through a hidden frame (works on GitHub Pages) */
function wireForm(form, action, okMsg, offMsg) {
  const out = $('.form-msg', form.parentElement) || $('.form-msg', form);
  form.addEventListener('submit', e => {
    if (form.querySelector('.hp')?.value) { e.preventDefault(); return; }
    if (!action) { e.preventDefault(); out.textContent = offMsg; return; }
    if (/formspree\.io/.test(action)) {
      e.preventDefault();
      fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(r => { out.textContent = r.ok ? okMsg : 'Something went wrong. Please try again.'; if (r.ok) form.reset(); })
        .catch(() => out.textContent = 'Something went wrong. Please try again.');
      return;
    }
    let sink = $('#cs-sink');
    if (!sink) { sink = document.createElement('iframe'); sink.name = sink.id = 'cs-sink'; sink.hidden = true; document.body.append(sink); }
    form.action = action; form.method = 'post'; form.target = 'cs-sink';
    sink.onload = () => { out.textContent = okMsg; form.reset(); };
  });
}
$$('.js-news').forEach(f => wireForm(f, CS.newsletterAction, 'You are on the list. Check your inbox to confirm.', 'Update signups open soon.'));
$$('.js-contact').forEach(f => wireForm(f, CS.contactAction, 'Message sent. We will get back to you shortly.',
  CS.supportEmail ? 'The form is not connected yet. Please email ' + CS.supportEmail + '.' : 'The contact form is not connected yet. Add your form link in assets/config.js.'));
$$('[data-email]').forEach(el => { if (CS.supportEmail) el.innerHTML = `<a href="mailto:${esc(CS.supportEmail)}">${esc(CS.supportEmail)}</a>`; else el.closest('[data-email-wrap]')?.remove(); });

/* updates */
const ups = CS.updates || [];
const upHTML = u => `<article class="card up"><div class="mut small">${esc(fmtDate(u.date))}</div><h3>${esc(u.title)}</h3><p>${esc(u.body)}</p></article>`;
const ul = $('#updates-list'); if (ul) ul.innerHTML = ups.map(upHTML).join('') || '<p class="mut">No updates yet.</p>';
const ulat = $('#updates-latest'); if (ulat) ulat.innerHTML = ups.slice(0, 2).map(upHTML).join('');

/* videos */
const vids = CS.videos || [];
const topics = { start: 'Getting started', operators: 'For operators', crew: 'For crew' };
const vidHTML = (v, i) => {
  const ready = !!(v.id || v.src);
  const pic = v.poster || (v.id ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : '');
  const thumb = pic ? `<img src="${esc(pic)}" alt="" loading="lazy">` : '';
  return `<article class="vid${ready ? '' : ' wait'}">
    <button class="vid-thumb" type="button" data-vid="${i}" ${ready ? '' : 'disabled'} aria-label="${ready ? 'Play: ' + esc(v.title) : esc(v.title) + ' (coming soon)'}">
      ${thumb}<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
      <span class="vtag">${ready ? esc(topics[v.topic] || '') : 'Coming soon'}</span>
    </button><h3>${esc(v.title)}</h3><p>${esc(v.blurb)}</p></article>`;
};
const vgrid = $('#videos');
if (vgrid) {
  let topic = 'all', q = '';
  const draw = () => {
    const list = vids.map((v, i) => [v, i]).filter(([v]) => (topic === 'all' || v.topic === topic) && (v.title + ' ' + v.blurb).toLowerCase().includes(q));
    vgrid.innerHTML = list.map(([v, i]) => vidHTML(v, i)).join('') || '<p class="mut">No videos match that search.</p>';
  };
  $$('[data-topic]').forEach(b => b.addEventListener('click', () => { topic = b.dataset.topic; $$('[data-topic]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  $('#vsearch')?.addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw();
}
const vfeat = $('#videos-featured'); if (vfeat) vfeat.innerHTML = vids.slice(0, 3).map((v, i) => vidHTML(v, i)).join('');
$$('[data-videos]').forEach(el => { const t = el.dataset.videos.split(','); const list = vids.map((v, i) => [v, i]).filter(([v]) => t.includes(v.topic)); list.sort((x, y) => (!!y[0].id || !!y[0].src) - (!!x[0].id || !!x[0].src)); el.innerHTML = list.map(([v, i]) => vidHTML(v, i)).join(''); });
/* launch film: poster until tapped, then plays with sound and the normal controls */
$$('[data-film]').forEach(f => {
  const v = $('video', f), b = $('.film-play', f);
  b.addEventListener('click', () => { b.hidden = true; v.controls = true; v.play().catch(() => {}); v.focus(); });
  v.addEventListener('ended', () => { v.controls = false; v.load(); b.hidden = false; });
});

const modal = $('#vmodal');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-vid]'); if (!b || !modal) return;
  const v = vids[+b.dataset.vid]; if (!v?.id && !v?.src) return;
  $('#vtitle').textContent = v.title;
  const fr = $('#vframe'), vd = $('#vvideo');
  if (v.src) { fr.hidden = true; vd.hidden = false; vd.poster = v.poster || ''; vd.src = v.src; vd.play().catch(() => {}); }
  else { vd.hidden = true; fr.hidden = false; fr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`; }
  modal.classList.add('open'); $('#vclose').focus();
});
const closeModal = () => { if (!modal) return; modal.classList.remove('open'); $('#vframe').src = 'about:blank'; const vd = $('#vvideo'); if (vd) { vd.pause(); vd.removeAttribute('src'); vd.load(); } };
$('#vclose')?.addEventListener('click', closeModal);
modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* FAQ search */
const fq = $('#faqsearch');
if (fq) fq.addEventListener('input', () => {
  const q = fq.value.trim().toLowerCase(); let n = 0;
  $$('.faq details').forEach(d => { const hit = d.textContent.toLowerCase().includes(q); d.hidden = !hit; if (hit) n++; if (q && hit) d.open = true; });
  $$('.faq h2').forEach(h => { let el = h.nextElementSibling, any = false; while (el && el.tagName === 'DETAILS') { if (!el.hidden) any = true; el = el.nextElementSibling; } h.hidden = !any; });
  $('#faqnone').hidden = n > 0;
});

/* split-flap departures board — illustrative sample trips */
const board = $('#board');
if (board) {
  const W = [5, 4, 4, 11, 7], CH = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:';
  const SETS = [
    [['08:15','KTEB','EGGW','G700','CREWED'],['09:40','KVNY','KASE','GLOBAL 6500','CREWED'],['11:05','KHND','KMIA','G650ER','INVITED'],['12:30','KPBI','LFPB','FALCON 8X','CREWED'],['14:10','KLAS','KSJC','FALCON 6X','INVITED']],
    [['15:20','KHPN','KPSP','G800','CREWED'],['16:45','KBED','TNCM','FALCON 7X','INVITED'],['17:30','KSDL','MMSD','G650','CREWED'],['18:05','KOPF','EGLF','GLOBAL 7500','CREWED'],['19:50','KHND','KTEB','G700','INVITED']]
  ];
  const body = $('tbody', board);
  body.innerHTML = SETS[0].map(() => '<tr>' + W.map((w, c) => `<td><span class="flap${c === 4 ? ' st' : ''}">${'<i> </i>'.repeat(w)}</span></td>`).join('') + '</tr>').join('');
  const cells = $$('tr', body).map(tr => $$('.flap', tr));
  const timers = [];
  const show = set => {
    timers.splice(0).forEach(clearInterval);
    SETS[set].forEach((row, r) => row.forEach((val, c) => {
      const flap = cells[r][c], txt = val.padEnd(W[c]).slice(0, W[c]);
      if (c === 4) { flap.classList.toggle('ok', val === 'CREWED'); flap.classList.toggle('gold', val !== 'CREWED'); }
      $$('i', flap).forEach((cell, k) => {
        const target = txt[k];
        if (still.matches) { cell.textContent = target; return; }
        let n = 4 + ((r * 3 + c * 2 + k) % 9);
        const t = setInterval(() => {
          if (n-- <= 0) { cell.textContent = target; clearInterval(t); return; }
          cell.textContent = CH[(CH.indexOf(cell.textContent) + 1 + (k % 5)) % CH.length];
        }, 55);
        timers.push(t);
      });
    }));
  };
  let cur = 0, loop = null;
  const start = () => { stop(); if (!still.matches) loop = setInterval(() => { if (!document.hidden) show(cur = (cur + 1) % SETS.length); }, 8000); };
  const stop = () => { if (loop) clearInterval(loop); loop = null; };
  show(0); start();
  still.addEventListener?.('change', () => { show(cur); start(); });
}

/* flight path progress */
const fp = $('.fp');
if (fp) {
  const prog = $('.fp-prog', fp), plane = $('.fp-plane', fp);
  const upd = () => {
    const r = fp.getBoundingClientRect(), vh = innerHeight;
    const p = still.matches ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    prog.style.width = p * 100 + '%'; plane.style.left = p * 100 + '%';
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

/* proximity instrument — illustrative sample crew */
const pi = $('#pi');
if (pi) {
  const D = {
    KHND: ['Henderson Executive', [['P','Captain','G650 and G700 · GVI, GVIII type ratings',3,1],['F','Flight attendant','International Part 91',9,1],['P','First officer','Global 6000 · BBD-700 type rating',14,0],['P','Captain','Falcon 7X · DA-7X type rating',27,1],['F','Flight attendant','Corporate cabin, 8 yrs',38,0],['P','Captain','G650 · GVI type rating',62,1],['F','Flight attendant','International Part 91',81,1]]],
    KLAS: ['Harry Reid Intl', [['F','Flight attendant','Corporate cabin, 5 yrs',3,1],['P','First officer','G650 · GVI type rating',11,1],['P','Captain','Challenger 650 · CL-604 type rating',19,0],['F','Flight attendant','International Part 91',33,1],['P','Captain','Global 6500 · BBD-700 type rating',58,1]]],
    KTEB: ['Teterboro', [['P','Captain','G700 and G800 · GVIII type rating',2,1],['P','First officer','G650ER · GVI type rating',4,1],['F','Flight attendant','International Part 91',7,1],['F','Flight attendant','Corporate cabin, 12 yrs',12,0],['P','Captain','Falcon 8X · DA-7X type rating',24,1],['P','First officer','Global 5000 · BBD-700 type rating',41,1],['F','Flight attendant','Corporate cabin, 4 yrs',66,1]]],
    KVNY: ['Van Nuys', [['F','Flight attendant','International Part 91',3,1],['P','Captain','G650 · GVI type rating',8,1],['P','First officer','G700 · GVIII type rating',16,1],['F','Flight attendant','Corporate cabin, 6 yrs',29,0],['P','Captain','Global 6000 · BBD-700 type rating',47,1]]]
  };
  const st = { ap: 'KHND', role: 'all', r: 50 };
  const draw = () => {
    const [name, crew] = D[st.ap];
    const m = crew.filter(c => (st.role === 'all' || (st.role === 'p') === (c[0] === 'P')) && c[3] <= st.r).sort((a, b) => a[3] - b[3]);
    $('#pi-dots').innerHTML = m.map(c => `<i style="left:${Math.min(97, Math.max(4, c[3] / st.r * 100))}%;--c:${c[0] === 'P' ? '#D1B47C' : '#8FB3D9'}"></i>`).join('');
    $('#pi-apt').textContent = st.ap; $('#pi-r').textContent = st.r; $('#pi-r2').textContent = st.r;
    $('#pi-half').textContent = Math.round(st.r / 2) + ' mi'; $('#pi-max').textContent = st.r + ' mi';
    $('#pi-name').textContent = name; $('#pi-n').textContent = m.length;
    $('#pi-list').innerHTML = m.slice(0, 4).map(c => {
      const ini = c[0] === 'F' ? 'FA' : c[1] === 'Captain' ? 'CA' : 'FO', col = c[0] === 'P' ? '#D1B47C' : '#8FB3D9';
      return `<div class="mrow"><span class="ini" style="color:${col};border-color:${col}">${ini}</span><div style="flex:1"><div>${c[1]}</div><div class="mut small">${c[2]}</div></div>
        <div style="text-align:right"><div class="mi">${c[3] < 5 ? 'Under 5 mi' : '~' + c[3] + ' mi'}</div><div class="small" style="color:${c[4] ? 'var(--ok)' : 'var(--mut)'}">${c[4] ? 'Available' : 'Available soon'}</div></div></div>`;
    }).join('') || '<div class="mrow mut">No matches in this radius. Widen the search.</div>';
  };
  $$('[data-ap]').forEach(b => b.addEventListener('click', () => { st.ap = b.dataset.ap; $$('[data-ap]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  $$('[data-dr]').forEach(b => b.addEventListener('click', () => { st.role = b.dataset.dr; $$('[data-dr]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  $('#pi-range').addEventListener('input', e => { st.r = +e.target.value; draw(); });
  draw();
}
}
