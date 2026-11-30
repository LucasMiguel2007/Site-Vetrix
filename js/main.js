/* =========================================================
   Vetrix · Landing page "Pack Claude para o seu negócio"
   ========================================================= */

/* ---------- Configurações (edite aqui) ---------- */
const CONFIG = {
  // Link de checkout da Cakto
  checkoutUrl: "https://pay.cakto.com.br/fqgexzz_1389283",
  // Fim do lote de lançamento (horário de Brasília). Ajuste para a data real.
  // Quando a data passar, o contador some e o preço segue como está no HTML.
  launchEnd: "2026-12-13T23:59:59-03:00",
};

document.documentElement.classList.remove("no-js");

/* ---------- 1. Checkout: repassa UTMs e parâmetros de anúncio ---------- */
(function checkoutLinks() {
  const keep = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck", "fbclid", "gclid"];
  const current = new URLSearchParams(window.location.search);
  const url = new URL(CONFIG.checkoutUrl);
  keep.forEach((k) => { if (current.has(k)) url.searchParams.set(k, current.get(k)); });

  document.querySelectorAll(".js-checkout").forEach((a) => {
    a.href = url.toString();
    a.addEventListener("click", () => {
      // Pronto para Meta Pixel / GA4, se você instalar
      if (typeof window.fbq === "function") window.fbq("track", "InitiateCheckout", { value: 39.90, currency: "BRL" });
      if (typeof window.gtag === "function") window.gtag("event", "begin_checkout", { value: 39.90, currency: "BRL" });
    });
  });
})();

/* ---------- 2. Contador do lote ---------- */
(function countdown() {
  const end = new Date(CONFIG.launchEnd).getTime();
  const boxes = document.querySelectorAll("[data-countdown]");
  if (!boxes.length || isNaN(end)) return;
  const pad = (n) => String(n).padStart(2, "0");

  function tick() {
    const diff = end - Date.now();
    if (diff <= 0) {
      boxes.forEach((b) => (b.closest(".price-card__timer") || b).setAttribute("hidden", ""));
      clearInterval(timer);
      return;
    }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    const s = Math.floor((diff % 6e4) / 1e3);
    boxes.forEach((b) => {
      b.querySelector("[data-d]").textContent = pad(d);
      b.querySelector("[data-h]").textContent = pad(h);
      b.querySelector("[data-m]").textContent = pad(m);
      b.querySelector("[data-s]").textContent = pad(s);
    });
  }
  const timer = setInterval(tick, 1000);
  tick();
})();

/* ---------- 3. Cabeçalho, menu e CTA fixo ---------- */
(function header() {
  const header = document.getElementById("header");
  const sticky = document.getElementById("stickyCta");
  const hero = document.querySelector(".hero");
  const offer = document.getElementById("oferta");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  // Sombra do cabeçalho: um único cálculo por quadro, sem travar a rolagem
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
      ticking = false;
    });
  }, { passive: true });

  // CTA fixo do celular: aparece depois do topo e some na seção de oferta
  if ("IntersectionObserver" in window) {
    let heroVisible = true, offerVisible = false;
    const update = () => sticky.classList.toggle("is-visible", !heroVisible && !offerVisible);
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(([e]) => { offerVisible = e.isIntersecting; update(); }).observe(offer);
  }

  // Menu do celular
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 821px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
})();

/* ---------- 4. Animação de entrada ao rolar ---------- */
(function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const delay = Number(en.target.dataset.delay || 0);
      setTimeout(() => en.target.classList.add("is-in"), delay);
      io.unobserve(en.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
  els.forEach((e) => io.observe(e));
  // Segurança: se algo não animar (navegador antigo, aba em segundo plano), mostra tudo
  window.addEventListener("load", () => setTimeout(() => {
    els.forEach((e) => { const r = e.getBoundingClientRect(); if (r.top < window.innerHeight) e.classList.add("is-in"); });
  }, 1200));
})();

/* ---------- 5. Efeito de digitação no card do hero ---------- */
(function typing() {
  const el = document.querySelector("[data-typing]");
  if (!el) return;
  const text = el.dataset.typing;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
  let i = 0;
  (function step() {
    el.textContent = text.slice(0, i++);
    if (i <= text.length) setTimeout(step, 28 + Math.random() * 40);
  })();
})();

/* ---------- 6. Abas dos capítulos (com teclado) ---------- */
(function chapters() {
  const tabs = Array.from(document.querySelectorAll(".chapter-tab"));
  if (!tabs.length) return;

  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (focus) tab.focus();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
      } else if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
      else if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
})();

/* ---------- 7. Demonstração "o que entra / o que sai" ---------- */
(function demo() {
  const examples = [
    {
      title: "triagem-de-directs",
      in: "Cole aqui as mensagens do direct de hoje.\nMeu negócio: [doceria artesanal]. Tom: [próximo e simpático].",
      out: "3 pedidos de orçamento → resposta pronta para cada um\n2 dúvidas sobre entrega → resposta com seu prazo padrão\n1 reclamação → mensagem de desculpas + solução sugerida",
    },
    {
      title: "orcamento-rapido",
      in: "Cliente pediu: [3 bolos de 2 kg + 100 docinhos para sábado].\nMinha tabela: [cole seus preços]. Frete: [regra de entrega].",
      out: "Orçamento organizado com itens, quantidades e subtotal\nTaxa de entrega aplicada pela sua regra\nPrazo, forma de pagamento e mensagem pronta para enviar",
    },
    {
      title: "semana-de-posts",
      in: "O que eu vendo: [bolos e doces sob encomenda].\nPúblico: [mães e festas infantis na minha cidade]. Foco da semana: [Natal].",
      out: "7 dias de conteúdo com tema e formato (reel, carrossel, story)\nLegenda pronta para cada post\nChamada para o direct no fim de cada legenda",
    },
  ];

  const btns = document.querySelectorAll("[data-demo]");
  const elIn = document.getElementById("demoIn");
  const elOut = document.getElementById("demoOut");
  const elTitle = document.getElementById("demoTitle");
  if (!btns.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let job = 0;

  function type(el, text, id, speed) {
    return new Promise((resolve) => {
      if (reduce) { el.textContent = text; return resolve(); }
      let i = 0;
      (function step() {
        if (id !== job) return resolve();
        el.textContent = text.slice(0, i);
        i += 2;
        if (i <= text.length + 1) setTimeout(step, speed); else resolve();
      })();
    });
  }

  async function show(n) {
    const id = ++job;
    const ex = examples[n];
    btns.forEach((b, i) => { b.classList.toggle("is-active", i === n); b.setAttribute("aria-pressed", String(i === n)); });
    elTitle.textContent = ex.title;
    elIn.textContent = ""; elOut.textContent = "";
    await type(elIn, ex.in, id, 14);
    if (id !== job) return;
    await new Promise((r) => setTimeout(r, reduce ? 0 : 350));
    await type(elOut, ex.out, id, 12);
  }

  btns.forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.demo))));

  // Começa quando a seção aparece na tela
  const section = document.getElementById("demo");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { show(0); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(section);
  } else show(0);
})();

/* ---------- 8. FAQ: abre um de cada vez ---------- */
(function faq() {
  const items = document.querySelectorAll(".faq__item");
  items.forEach((it) =>
    it.addEventListener("toggle", () => {
      if (it.open) items.forEach((o) => { if (o !== it) o.open = false; });
    })
  );
})();

/* ---------- 9. Fallback de imagens (se alguma foto não carregar) ---------- */
(function images() {
  document.querySelectorAll("img.js-img").forEach((img) => {
    const fail = () => {
      const fig = img.closest(".photo");
      if (fig) fig.classList.add("is-fallback");
      else img.classList.add("is-broken");
    };
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });
})();

/* ---------- 10. Ano no rodapé ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
