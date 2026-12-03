/* =========================================================
   CONFIGURAÇÕES — edite aqui
   ========================================================= */
const CONFIG = {
  // Caixa de sugestões: crie um formulário gratuito em https://formspree.io
  // e cole aqui o endereço, ex.: "https://formspree.io/f/abcdwxyz".
  // As sugestões chegam no e-mail da paróquia.
  formEndpoint: "",
  // Alternativa sem cadastro: e-mail da paróquia (abre o app de e-mail do visitante).
  email: "",
};

// Horários de missa (0 = domingo ... 6 = sábado)
const MASSES = {
  0: ["07:00", "09:00", "19:00"],
  1: [],
  2: ["18:30"],
  3: ["18:30"],
  4: ["18:30"],
  5: ["18:30"],
  6: [],
};

// Agenda: alimenta "Próximos eventos" e o Calendário. type: "solenidade" | "evento"
const AGENDA = [
  { date: "2026-12-06", type: "solenidade", title: "2º Domingo do Advento", time: "07h, 09h e 19h", desc: "Acendimento da segunda vela da coroa do Advento." },
  { date: "2026-12-08", type: "solenidade", title: "Imaculada Conceição", time: "18h30", desc: "Solenidade em honra à Imaculada Conceição de Maria." },
  { date: "2026-12-11", type: "evento", title: "Celebração Penitencial", time: "19h00", desc: "Momento de reconciliação com vários sacerdotes para confissões." },
  { date: "2026-12-13", type: "solenidade", title: "Domingo Gaudete", time: "07h, 09h e 19h", desc: "3º Domingo do Advento: “Alegrai-vos, o Senhor está perto!”" },
  { date: "2026-12-16", type: "evento", title: "Início da Novena de Natal", time: "19h00", desc: "Novena nas famílias e comunidades até o dia 24." },
  { date: "2026-12-19", type: "evento", title: "Cantata de Natal", time: "19h30", desc: "Apresentação do coral e dos grupos da paróquia. Traga sua família!" },
  { date: "2026-12-20", type: "solenidade", title: "4º Domingo do Advento", time: "07h, 09h e 19h", desc: "Última semana de preparação para o Natal do Senhor." },
  { date: "2026-12-24", type: "solenidade", title: "Missa da Noite de Natal", time: "20h00", desc: "Vigília do Natal do Senhor." },
  { date: "2026-12-25", type: "solenidade", title: "Natal do Senhor", time: "08h00 e 19h00", desc: "Solenidade do Nascimento de Nosso Senhor Jesus Cristo." },
  { date: "2026-12-27", type: "solenidade", title: "Sagrada Família", time: "07h, 09h e 19h", desc: "Festa de Jesus, Maria e José. Bênção das famílias." },
  { date: "2026-12-31", type: "evento", title: "Missa de Ação de Graças", time: "18h00", desc: "Agradecemos a Deus pelo ano que se encerra." },
  { date: "2027-01-01", type: "solenidade", title: "Santa Maria, Mãe de Deus", time: "08h00 e 19h00", desc: "Dia Mundial da Paz. Iniciamos o ano sob a proteção de Maria." },
  { date: "2027-01-03", type: "solenidade", title: "Epifania do Senhor", time: "07h, 09h e 19h", desc: "Cristo, luz para todos os povos." },
  { date: "2027-01-10", type: "solenidade", title: "Batismo do Senhor", time: "07h, 09h e 19h", desc: "Encerramento do Tempo do Natal." },
];

/* ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const MONTHS = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const MONTHS_SHORT = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const WEEKDAYS = ["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];
const WEEK_SHORT = ["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const pad = n => String(n).padStart(2, "0");
const toKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtTime = t => t.replace(":", "h");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const today = new Date(); today.setHours(0, 0, 0, 0);

/* ---------- Preloader ---------- */
// O script fica no fim do <body>, então o conteúdo já existe; não esperamos o mapa/imagens.
const endPreloader = () => { $("#preloader").classList.add("done"); document.body.classList.remove("is-loading"); };
const heroImg = $(".hero__media img");
const t0 = performance.now();
const finish = () => setTimeout(endPreloader, reduced ? 0 : Math.max(0, 1500 - (performance.now() - t0)));
if (heroImg.complete) finish(); else { heroImg.addEventListener("load", finish); heroImg.addEventListener("error", finish); }
setTimeout(endPreloader, 4000); // segurança: nunca prender a página

/* ---------- Título letra a letra ---------- */
$$("[data-split]").forEach(el => {
  let i = el.closest(".hero__title-accent") ? 9 : 0;
  el.innerHTML = [...el.textContent].map(ch =>
    ch === " " ? " " : `<span class="char" style="--i:${i++}">${esc(ch)}</span>`).join("");
});

/* ---------- Partículas de luz no hero ---------- */
(function particles() {
  const c = $("#particles"); if (!c || reduced) return;
  const ctx = c.getContext("2d");
  let w, h, dots = [];
  const resize = () => {
    const r = devicePixelRatio || 1;
    w = c.offsetWidth; h = c.offsetHeight; c.width = w * r; c.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    dots = Array.from({ length: Math.min(70, Math.round(w / 18)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.4 + .6,
      vy: -(Math.random() * .35 + .08), vx: (Math.random() - .5) * .15, a: Math.random() * Math.PI * 2,
    }));
  };
  resize(); addEventListener("resize", resize);
  let visible = true;
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(c);
  (function loop() {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y += d.vy; d.x += d.vx; d.a += .02;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        const alpha = .35 + Math.sin(d.a) * .3;
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 4);
        g.addColorStop(0, `rgba(255,236,190,${alpha})`); g.addColorStop(1, "rgba(255,236,190,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Próxima missa (contagem regressiva) ---------- */
function nextMass() {
  const now = new Date();
  for (let add = 0; add < 8; add++) {
    const day = new Date(now); day.setDate(now.getDate() + add);
    for (const t of MASSES[day.getDay()]) {
      const [hh, mm] = t.split(":").map(Number);
      const when = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hh, mm);
      if (when > now) return { when, add, t };
    }
  }
  return null;
}
function tickMass() {
  const n = nextMass(); if (!n) return;
  const label = n.add === 0 ? "Hoje" : n.add === 1 ? "Amanhã" : WEEK_SHORT[n.when.getDay()];
  $("#nextMassLabel").textContent = `${label} às ${fmtTime(n.t)}`;
  let s = Math.floor((n.when - new Date()) / 1000);
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  $("#nextMassCount").textContent = d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m` : `${pad(h)}:${pad(m)}:${pad(s)}`;
}
tickMass(); setInterval(tickMass, 1000);

/* ---------- Semana de missas ---------- */
(function renderWeek() {
  const todayIdx = new Date().getDay();
  $("#week").innerHTML = WEEK_SHORT.map((name, i) => {
    const times = MASSES[i];
    return `<div class="day reveal ${i === todayIdx ? "day--today" : ""}" style="--d:${i * 0.07}s">
      <div class="day__name">${name}</div>
      <div class="day__times">${times.length
        ? times.map(t => `<span class="day__time">${fmtTime(t)}</span>`).join("")
        : `<span class="day__none">Sem missa</span>`}</div>
    </div>`;
  }).join("");
})();

/* ---------- Eventos ---------- */
(function renderEvents() {
  const upcoming = AGENDA.filter(e => parse(e.date) >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  const list = $("#eventsList");
  if (!upcoming.length) { list.innerHTML = `<p class="muted">Em breve novos eventos.</p>`; return; }
  list.innerHTML = upcoming.map((e, i) => {
    const d = parse(e.date);
    return `<article class="event event--${e.type} reveal" style="--d:${(i % 3) * 0.1}s">
      <div class="event__top">
        <div class="event__date"><strong>${pad(d.getDate())}</strong><span>${MONTHS_SHORT[d.getMonth()]}<br>${WEEK_SHORT[d.getDay()].slice(0, 3)}</span></div>
        <span class="event__tag">${e.type === "solenidade" ? "Solenidade" : "Evento"}</span>
      </div>
      <h3>${esc(e.title)}</h3>
      <div class="event__time">${esc(e.time)}</div>
      <p>${esc(e.desc)}</p>
    </article>`;
  }).join("");

  // inclinação 3D + brilho seguindo o mouse
  if (matchMedia("(hover: hover)").matches && !reduced) {
    $$(".event").forEach(card => {
      card.addEventListener("mousemove", ev => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        card.style.transform = `rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
        card.style.setProperty("--mx", `${x * 100}%`); card.style.setProperty("--my", `${y * 100}%`);
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
  }
})();

/* ---------- Calendário ---------- */
const byDate = AGENDA.reduce((acc, e) => ((acc[e.date] ||= []).push(e), acc), {});
let view = new Date(today.getFullYear(), today.getMonth(), 1);
let selected = null;

function renderCalendar(animate) {
  const grid = $("#calGrid");
  $("#calTitle").textContent = `${MONTHS[view.getMonth()]} ${view.getFullYear()}`;
  const first = view.getDay();
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  let html = "";
  for (let i = 0; i < first; i++) html += `<span class="cal-day cal-day--empty"></span>`;
  for (let d = 1; d <= days; d++) {
    const date = new Date(view.getFullYear(), view.getMonth(), d);
    const key = toKey(date), items = byDate[key];
    const cls = ["cal-day"];
    if (date.getDay() === 0) cls.push("cal-day--sunday");
    if (items) cls.push("cal-day--has", items.some(i => i.type === "solenidade") ? "cal-day--solenidade" : "cal-day--evento");
    if (key === toKey(today)) cls.push("cal-day--today");
    if (key === selected) cls.push("cal-day--selected");
    const st = `style="--i:${d}"`;
    html += items
      ? `<button class="${cls.join(" ")}" ${st} data-date="${key}" aria-label="${d} de ${MONTHS[view.getMonth()]}: ${esc(items.map(i => i.title).join(", "))}">${d}</button>`
      : `<span class="${cls.join(" ")}" ${st}>${d}</span>`;
  }
  grid.innerHTML = html;
  if (animate) { grid.classList.remove("anim"); void grid.offsetWidth; grid.classList.add("anim"); }
}
function showDetail(key) {
  selected = key;
  const d = parse(key);
  $("#calDetail").innerHTML =
    `<p class="eyebrow" style="margin-bottom:.6rem">${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}</p>` +
    (byDate[key] || []).map(i => `<div class="item"><h4>${esc(i.title)}</h4><p><strong>${esc(i.time)}</strong> · ${esc(i.desc)}</p></div>`).join("");
  renderCalendar(false);
}
$("#calGrid").addEventListener("click", e => { const b = e.target.closest("[data-date]"); if (b) showDetail(b.dataset.date); });
$("#calPrev").addEventListener("click", () => { view.setMonth(view.getMonth() - 1); renderCalendar(true); });
$("#calNext").addEventListener("click", () => { view.setMonth(view.getMonth() + 1); renderCalendar(true); });
renderCalendar(true);
const firstUpcoming = Object.keys(byDate).sort().find(k => parse(k) >= today);
if (firstUpcoming && parse(firstUpcoming).getMonth() === today.getMonth()) showDetail(firstUpcoming);

/* ---------- Vela virtual ---------- */
(function candle() {
  const PRAYERS = [
    "Senhor, acolhe esta intenção e derrama sobre ela a tua paz.",
    "Cristo Libertador, ilumina os caminhos de quem confiamos a ti.",
    "Que esta pequena luz suba como prece ao teu coração, Senhor.",
    "Maria, Mãe de Deus, intercede por nós junto ao teu Filho.",
  ];
  const form = $("#candleForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#candleIntention").value.trim();
    $("#candle").classList.add("lit");
    $("#vela").classList.add("lit");
    $("#candleBtn").textContent = "Vela acesa ✨";
    const text = (name ? `Por ${name}: ` : "") + PRAYERS[Math.floor(Math.random() * PRAYERS.length)] + " Amém.";
    $("#candlePrayer").innerHTML = text.split(" ").map((w, i) => `<span class="word" style="--i:${i}">${esc(w)}&nbsp;</span>`).join("");
  });
})();

/* ---------- Caixa de sugestões ---------- */
(function suggestions() {
  const form = $("#suggestForm"), msg = $("#sMsg"), status = $("#sStatus"), btn = $("#sSubmit");
  msg.addEventListener("input", () => { $("#sCount").textContent = `${msg.value.length}/1000`; msg.parentElement.classList.remove("error"); });
  $("#sAnon").addEventListener("change", e => $("#sIdentity").classList.toggle("hide", e.target.checked));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = ""; status.className = "suggest__status";
    if (msg.value.trim().length < 5) {
      const f = msg.parentElement; f.classList.remove("error"); void f.offsetWidth; f.classList.add("error");
      status.textContent = "Escreva sua sugestão antes de enviar."; status.classList.add("err"); msg.focus(); return;
    }
    const anon = $("#sAnon").checked;
    const data = {
      categoria: form.categoria.value,
      mensagem: msg.value.trim(),
      nome: anon ? "Anônimo" : ($("#sName").value.trim() || "Não informado"),
      contato: anon ? "" : $("#sContact").value.trim(),
      _subject: `Nova sugestão para a paróquia: ${form.categoria.value}`,
    };

    if (CONFIG.formEndpoint) {
      btn.disabled = true; btn.querySelector("span").textContent = "Enviando…";
      try {
        const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        form.classList.add("sent");
      } catch {
        status.textContent = "Não foi possível enviar agora. Tente novamente em instantes."; status.classList.add("err");
      } finally { btn.disabled = false; btn.querySelector("span").textContent = "Enviar sugestão"; }
    } else if (CONFIG.email) {
      const body = `Categoria: ${data.categoria}\nNome: ${data.nome}\nContato: ${data.contato}\n\n${data.mensagem}`;
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}`;
      form.classList.add("sent");
    } else {
      status.textContent = "A caixa de sugestões ainda está sendo configurada. Por enquanto, entregue sua sugestão na secretaria paroquial.";
      status.classList.add("err");
      console.warn("Configure CONFIG.formEndpoint ou CONFIG.email no script.js para receber as sugestões.");
    }
  });
  $("#sAgain").addEventListener("click", () => {
    form.reset(); $("#sCount").textContent = "0/1000"; $("#sIdentity").classList.remove("hide"); form.classList.remove("sent");
  });
})();

/* ---------- Galeria horizontal + lightbox ---------- */
const gallery = $("#galeria"), track = $("#galleryTrack");
const isDesktopGallery = () => innerWidth > 960;
function sizeGallery() {
  if (!isDesktopGallery()) { gallery.style.height = ""; track.style.transform = ""; return; }
  const intro = $(".gallery__intro").offsetWidth;
  const dist = track.scrollWidth + intro - innerWidth;
  gallery.style.height = `${innerHeight + Math.max(0, dist)}px`;
  gallery.dataset.dist = Math.max(0, dist);
}
addEventListener("resize", sizeGallery);
addEventListener("load", sizeGallery);
sizeGallery();

const lb = $("#lightbox");
$$(".g-item:not(.g-item--cta)").forEach(fig => fig.addEventListener("click", () => {
  const img = $("img", fig);
  $("#lbImg").src = img.src; $("#lbImg").alt = img.alt; $("#lbCap").textContent = $("figcaption", fig)?.textContent || "";
  lb.classList.add("open");
}));
const closeLb = () => lb.classList.remove("open");
$("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

/* ---------- Cartões que viram (toque no celular) ---------- */
$$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("flipped")));

/* ---------- Contadores ---------- */
const countIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, target = +el.dataset.count, start = target > 1000 ? target - 60 : 0, t0 = performance.now(), dur = 1800;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(start + (target - start) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step); countIO.unobserve(el);
}), { threshold: .6 });
$$("[data-count]").forEach(el => countIO.observe(el));

/* ---------- Revelar ao rolar ---------- */
const revealIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); revealIO.unobserve(en.target); }
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach(el => revealIO.observe(el));

/* ---------- Rolagem: nav, progresso, parallax, galeria ---------- */
const nav = $("#nav"), progress = $("#progress");
const parallaxEls = $$("[data-parallax]");
const sections = $$("section[id]");
const navLinks = $$(".nav__links a[href^='#']");
let lastY = scrollY, ticking = false;

function onScroll() {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 40);
  nav.classList.toggle("hidden", y > lastY && y > 600 && !$("#navLinks").classList.contains("open"));
  lastY = y;
  progress.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - innerHeight || 1)})`;

  if (!reduced) parallaxEls.forEach(el => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.parallax)}px)`;
  });

  if (isDesktopGallery()) {
    const dist = +gallery.dataset.dist || 0;
    const p = Math.min(1, Math.max(0, -gallery.getBoundingClientRect().top / dist));
    track.style.transform = `translateX(${-p * dist}px)`;
  }

  let current = "";
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
onScroll();

/* ---------- Menu mobile ---------- */
const toggle = $("#navToggle"), links = $("#navLinks");
function setMenu(open) {
  links.classList.toggle("open", open);
  nav.classList.toggle("menu-open", open);
  if (open) nav.classList.remove("hidden");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = open ? "hidden" : "";
}
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) setMenu(false); });
addEventListener("resize", () => { if (innerWidth > 960 && links.classList.contains("open")) setMenu(false); });

/* ---------- Cursor de luz + botões magnéticos ---------- */
if (matchMedia("(hover: hover)").matches && !reduced) {
  const glow = $("#glowCursor");
  let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy;
  addEventListener("mousemove", e => { gx = e.clientX; gy = e.clientY; });
  (function follow() {
    cx += (gx - cx) * .12; cy += (gy - cy) * .12;
    glow.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(follow);
  })();

  $$(".magnetic").forEach(b => {
    b.addEventListener("mousemove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener("mouseleave", () => b.style.transform = "");
  });
}

$("#year").textContent = new Date().getFullYear();
