(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mxn = n => "$" + Math.round(n).toLocaleString("es-MX");
  const byId = id => PRODUCTOS.find(p => p.id === id);
  const wa = text => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(text)}`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  function cuota(precio, engPct, meses) {
    const plazo = CREDITO.plazos.find(p => p.meses === meses) || CREDITO.plazos.at(-1);
    const eng = precio * engPct;
    const total = (precio - eng) * (1 + plazo.factor);
    return { eng, total, mensual: total / meses };
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- Datos del negocio ---------- */
  $$("[data-negocio]").forEach(el => el.textContent = NEGOCIO[el.dataset.negocio] || "");
  $("#year").textContent = new Date().getFullYear();
  const saludo = `Hola ${NEGOCIO.nombre}, quiero información.`;
  ["#waFloat", "#waFooter", "#waContacto"].forEach(s => $(s).href = wa(saludo));
  $("#mapLink").href = NEGOCIO.mapa;

  /* ---------- Ilustraciones en hero/tiles ---------- */
  $$("[data-art]").forEach(el => {
    const p = byId(el.dataset.art);
    if (p) el.innerHTML = deviceArt(p, +el.dataset.color || 0);
  });
  $$("[data-desde]").forEach(el => {
    const p = byId(el.dataset.desde);
    if (p) el.textContent = mxn(cuota(p.precio, 0.2, 24).mensual);
  });

  /* ---------- Navegación ---------- */
  const nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("no-scroll", open);
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", false);
    document.body.classList.remove("no-scroll");
  }));
  window.addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 10), { passive: true });

  /* ---------- Búsqueda ---------- */
  const search = $("#search"), sInput = $("#searchInput"), sRes = $("#searchResults");
  $("#searchBtn").addEventListener("click", () => {
    search.classList.toggle("is-open");
    if (search.classList.contains("is-open")) setTimeout(() => sInput.focus(), 150);
  });
  sInput.addEventListener("input", () => {
    const q = sInput.value.trim().toLowerCase();
    if (!q) { sRes.innerHTML = ""; return; }
    const hits = PRODUCTOS.filter(p => (p.nombre + " " + p.marca + " " + p.cat).toLowerCase().includes(q)).slice(0, 6);
    sRes.innerHTML = hits.length
      ? hits.map(p => `<li><button data-open="${p.id}"><span>${p.nombre}</span><small>${mxn(p.precio)}</small></button></li>`).join("")
      : `<li class="muted">Sin resultados para “${sInput.value}”</li>`;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { search.classList.remove("is-open"); closeModal(); closeDrawer(); }
  });

  /* ---------- Catálogo ---------- */
  const grid = $("#grid");
  let filtro = { cat: "todos", marca: "", orden: "" };

  const marcas = [...new Set(PRODUCTOS.map(p => p.marca))].sort();
  $("#brandFilter").insertAdjacentHTML("beforeend", marcas.map(m => `<option>${m}</option>`).join(""));

  function card(p) {
    const ahorro = p.antes ? `<span class="card__save">Ahorra ${mxn(p.antes - p.precio)}</span>` : "";
    return `<article class="card reveal" data-id="${p.id}">
      ${p.etiqueta ? `<span class="card__tag">${p.etiqueta}</span>` : ""}
      <div class="card__art">${deviceArt(p, 0)}</div>
      <div class="card__dots">${p.colores.map((c, i) => `<button style="--c:${c[1]}" data-ci="${i}" aria-label="${c[0]}" class="${i === 0 ? "on" : ""}"></button>`).join("")}</div>
      <h3>${p.nombre}</h3>
      <p class="card__lema">${p.lema}</p>
      <p class="card__price">${mxn(p.precio)} ${p.antes ? `<s>${mxn(p.antes)}</s>` : ""}</p>
      ${p.precio >= 2000 ? `<p class="card__monthly">o desde ${mxn(cuota(p.precio, 0.2, 24).mensual)}/mes</p>` : `<p class="card__monthly">&nbsp;</p>`}
      ${ahorro}
      <div class="card__ctas"><button class="btn btn--sm" data-open="${p.id}">Ver más</button></div>
    </article>`;
  }

  function renderGrid() {
    let list = PRODUCTOS.filter(p => (filtro.cat === "todos" || p.cat === filtro.cat) && (!filtro.marca || p.marca === filtro.marca));
    if (filtro.orden === "asc") list = [...list].sort((a, b) => a.precio - b.precio);
    if (filtro.orden === "desc") list = [...list].sort((a, b) => b.precio - a.precio);
    grid.innerHTML = list.map(card).join("");
    $("#gridEmpty").hidden = list.length > 0;
    observe(grid);
  }

  function setCat(cat) {
    filtro.cat = cat;
    $$(".tab").forEach(t => t.classList.toggle("is-active", t.dataset.cat === cat));
    renderGrid();
  }

  $$(".tab").forEach(t => t.addEventListener("click", () => setCat(t.dataset.cat)));
  $$("[data-filter]").forEach(a => a.addEventListener("click", () => setCat(a.dataset.filter)));
  $("#brandFilter").addEventListener("change", e => { filtro.marca = e.target.value; renderGrid(); });
  $("#sortBy").addEventListener("change", e => { filtro.orden = e.target.value; renderGrid(); });

  grid.addEventListener("click", e => {
    const dot = e.target.closest("[data-ci]");
    if (!dot) return;
    const cardEl = dot.closest(".card");
    const p = byId(cardEl.dataset.id);
    $(".card__art", cardEl).innerHTML = deviceArt(p, +dot.dataset.ci);
    $$("[data-ci]", cardEl).forEach(d => d.classList.toggle("on", d === dot));
  });

  /* ---------- Ficha de producto ---------- */
  const modal = $("#modal");
  let actual = null, colorSel = 0;

  function paintModal() {
    const p = actual;
    $("#mArt").innerHTML = deviceArt(p, colorSel);
    $("#mColorName").textContent = p.colores[colorSel][0];
    $$("#mColors button").forEach((b, i) => b.classList.toggle("on", i === colorSel));
    $("#mBuy").href = wa(`Hola, me interesa apartar el ${p.nombre} en color ${p.colores[colorSel][0]} (${mxn(p.precio)}). ¿Lo tienen disponible?`);
  }

  function openModal(id) {
    const p = byId(id);
    if (!p) return;
    actual = p; colorSel = 0;
    $("#mTag").textContent = p.etiqueta || p.marca;
    $("#mName").textContent = p.nombre;
    $("#mLema").textContent = p.lema;
    $("#mPrice").innerHTML = `${mxn(p.precio)} ${p.antes ? `<s>${mxn(p.antes)}</s>` : ""}`;
    $("#mMonthly").textContent = p.precio >= 2000 ? `o desde ${mxn(cuota(p.precio, 0.2, 24).mensual)} al mes con crédito Intercel` : "";
    $("#mCredit").hidden = p.precio < 2000;
    $("#mColors").innerHTML = p.colores.map((c, i) => `<button style="--c:${c[1]}" aria-label="${c[0]}" data-mc="${i}"></button>`).join("");
    $("#mSpecs").innerHTML = p.specs.map(s => `<li>${s}</li>`).join("");
    paintModal();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    search.classList.remove("is-open");
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!drawer.classList.contains("is-open")) document.body.classList.remove("no-scroll");
  }

  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openModal(o.dataset.open); }
  });
  $$("[data-close]").forEach(b => b.addEventListener("click", closeModal));
  $("#mColors").addEventListener("click", e => {
    const b = e.target.closest("[data-mc]");
    if (b) { colorSel = +b.dataset.mc; paintModal(); }
  });
  $("#mCredit").addEventListener("click", () => {
    closeModal();
    $("#cEquipo").value = actual.id;
    updateCredit();
    $("#credito").scrollIntoView({ behavior: "smooth" });
  });
  $("#mSave").addEventListener("click", () => {
    addToBag(actual.id, colorSel);
    toast(`${actual.nombre} agregado a tu lista`);
  });

  /* ---------- Mi lista ---------- */
  const drawer = $("#drawer");
  let bag = store.get("intercel-lista", []);

  function addToBag(id, ci) {
    bag.push({ id, ci });
    store.set("intercel-lista", bag);
    renderBag();
  }
  function renderBag() {
    const items = bag.map((b, i) => ({ ...b, i, p: byId(b.id) })).filter(x => x.p);
    $("#bagCount").hidden = !items.length;
    $("#bagCount").textContent = items.length;
    $("#bagList").innerHTML = items.length ? items.map(x => `
      <li>
        <div class="mini">${deviceArt(x.p, x.ci)}</div>
        <div><b>${x.p.nombre}</b><small>${x.p.colores[x.ci][0]}</small><span>${mxn(x.p.precio)}</span></div>
        <button class="link" data-rm="${x.i}">Quitar</button>
      </li>`).join("") : `<li class="muted">Tu lista está vacía. Agrega equipos para cotizarlos juntos.</li>`;
    const total = items.reduce((s, x) => s + x.p.precio, 0);
    $("#bagTotal").textContent = mxn(total);
    const txt = "Hola, quiero cotizar:\n" + items.map(x => `• ${x.p.nombre} (${x.p.colores[x.ci][0]}) – ${mxn(x.p.precio)}`).join("\n") + `\nTotal: ${mxn(total)}`;
    $("#bagSend").href = wa(txt);
    $("#bagSend").classList.toggle("is-disabled", !items.length);
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("is-open")) document.body.classList.remove("no-scroll");
  }
  $("#bagBtn").addEventListener("click", () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });
  $$("[data-close-drawer]").forEach(b => b.addEventListener("click", closeDrawer));
  $("#bagList").addEventListener("click", e => {
    const b = e.target.closest("[data-rm]");
    if (!b) return;
    bag.splice(+b.dataset.rm, 1);
    store.set("intercel-lista", bag);
    renderBag();
  });

  /* ---------- Crédito ---------- */
  const cEquipo = $("#cEquipo"), cEng = $("#cEnganche");
  let plazo = 12, frecuencia = "mensual";
  const financiables = PRODUCTOS.filter(p => p.precio >= 2000);
  cEquipo.innerHTML = ["celulares", "tablets", "accesorios"].map(cat => {
    const items = financiables.filter(p => p.cat === cat);
    if (!items.length) return "";
    return `<optgroup label="${cat[0].toUpperCase() + cat.slice(1)}">${items.map(p => `<option value="${p.id}">${p.nombre} – ${mxn(p.precio)}</option>`).join("")}</optgroup>`;
  }).join("");
  cEng.min = CREDITO.engancheMin * 100;
  $("#cPlazos").innerHTML = CREDITO.plazos.map(p => `<button data-m="${p.meses}" class="${p.meses === plazo ? "is-active" : ""}">${p.meses} meses</button>`).join("");

  function updateCredit() {
    const p = byId(cEquipo.value);
    const pct = +cEng.value / 100;
    const r = cuota(p.precio, pct, plazo);
    const div = { semanal: 52 / 12, quincenal: 2, mensual: 1 }[frecuencia];
    const pagos = Math.round(plazo * div);
    $("#cEngancheLbl").textContent = `${cEng.value}% · ${mxn(r.eng)}`;
    $("#cFreqLbl").textContent = `Pago ${frecuencia}`;
    $("#cPago").textContent = mxn(r.total / pagos);
    $("#cPrecio").textContent = mxn(p.precio);
    $("#cEng").textContent = mxn(r.eng);
    $("#cNum").textContent = `${pagos} pagos ${frecuencia === "quincenal" ? "quincenales" : frecuencia + "es"}`;
    $("#cTotal").textContent = mxn(r.total + r.eng);
    if ($("#cArt").dataset.id !== p.id) {
      $("#cArt").innerHTML = deviceArt(p, 0);
      $("#cArt").dataset.id = p.id;
    }
    cEng.style.setProperty("--fill", ((cEng.value - cEng.min) / (cEng.max - cEng.min) * 100) + "%");
    $("#cSolicitar").href = wa(`Hola, quiero solicitar crédito para el ${p.nombre}.\nEnganche: ${mxn(r.eng)}\nPlazo: ${plazo} meses\nPago ${frecuencia}: ${mxn(r.total / pagos)}`);
  }
  cEquipo.addEventListener("change", updateCredit);
  cEng.addEventListener("input", updateCredit);
  $("#cPlazos").addEventListener("click", e => {
    const b = e.target.closest("[data-m]"); if (!b) return;
    plazo = +b.dataset.m;
    $$("#cPlazos button").forEach(x => x.classList.toggle("is-active", x === b));
    updateCredit();
  });
  $("#cFrecuencia").addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    frecuencia = b.dataset.f;
    $$("#cFrecuencia button").forEach(x => x.classList.toggle("is-active", x === b));
    updateCredit();
  });
  updateCredit();

  /* ---------- Planes ---------- */
  $("#plans").innerHTML = PLANES.map(pl => `
    <article class="plan reveal ${pl.destacado ? "plan--hot" : ""}">
      ${pl.destacado ? `<span class="plan__badge">El más elegido</span>` : ""}
      <h3>${pl.nombre}</h3>
      <p class="plan__gb">${pl.datos}</p>
      <p class="plan__price"><span>${mxn(pl.precio)}</span>/mes</p>
      <ul>
        <li>${pl.extra}</li>
        ${pl.redes ? "<li>WhatsApp, Facebook, Instagram y X ilimitados</li>" : ""}
        <li>Comparte datos y usa hotspot</li>
      </ul>
      <a class="btn btn--block ${pl.destacado ? "" : "btn--ghost"}" target="_blank" rel="noopener" href="${wa(`Hola, me interesa contratar el ${pl.nombre} de ${mxn(pl.precio)} al mes.`)}">Contratar</a>
    </article>`).join("");

  /* ---------- Recargas ---------- */
  let montoSel = RECARGAS[3];
  $("#amounts").innerHTML = RECARGAS.map((r, i) => `
    <button class="amount ${r === montoSel ? "is-active" : ""}" data-i="${i}">
      <b>${mxn(r.monto)}</b><span>${r.datos}</span><small>${r.vigencia}</small>
    </button>`).join("");
  function paintSummary() {
    $("#topupSummary").innerHTML = `<div><small>Recarga</small><b>${mxn(montoSel.monto)}</b></div>
      <ul><li>${montoSel.datos} para navegar</li><li>Redes sociales ilimitadas</li><li>Vigencia ${montoSel.vigencia}</li></ul>`;
  }
  paintSummary();
  $("#amounts").addEventListener("click", e => {
    const b = e.target.closest("[data-i]"); if (!b) return;
    montoSel = RECARGAS[+b.dataset.i];
    $$(".amount").forEach(x => x.classList.toggle("is-active", x === b));
    paintSummary();
  });
  const fmtTel = v => v.replace(/\D/g, "").slice(0, 10).replace(/^(\d{2})(\d{0,4})(\d{0,4}).*/, (m, a, b, c) => [a, b, c].filter(Boolean).join(" "));
  ["#tNumero", "#tNumero2"].forEach(s => $(s).addEventListener("input", e => e.target.value = fmtTel(e.target.value)));
  $("#topupForm").addEventListener("submit", e => {
    e.preventDefault();
    const n1 = $("#tNumero").value.replace(/\D/g, ""), n2 = $("#tNumero2").value.replace(/\D/g, "");
    const msg = $("#tMsg");
    if (n1.length !== 10) { msg.textContent = "El número debe tener 10 dígitos."; return; }
    if (n1 !== n2) { msg.textContent = "Los números no coinciden."; return; }
    msg.textContent = "";
    window.open(wa(`Hola, quiero una recarga de ${mxn(montoSel.monto)} al número ${fmtTel(n1)}.`), "_blank", "noopener");
  });

  /* ---------- Ofertas ---------- */
  $("#offers").innerHTML = OFERTAS.map(o => `
    <article class="offer offer--${o.tono} reveal">
      <h3>${o.titulo}</h3><p>${o.texto}</p>
      <a class="link" href="${o.link}">${o.cta} <span>›</span></a>
    </article>`).join("");
  $("#dealsRail").innerHTML = PRODUCTOS.filter(p => p.antes)
    .sort((a, b) => (b.antes - b.precio) / b.antes - (a.antes - a.precio) / a.antes)
    .map(p => `<button class="deal" data-open="${p.id}">
      <span class="deal__pct">-${Math.round((1 - p.precio / p.antes) * 100)}%</span>
      <div class="deal__art">${deviceArt(p, 0)}</div>
      <b>${p.nombre}</b><span>${mxn(p.precio)} <s>${mxn(p.antes)}</s></span>
    </button>`).join("");

  /* ---------- Contacto ---------- */
  $("#contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const nombre = $("#fNombre").value.trim(), tel = $("#fTel").value.replace(/\D/g, "");
    const out = $("#fMsgOut");
    if (!nombre) { out.textContent = "Escribe tu nombre."; return; }
    if (tel.length < 10) { out.textContent = "Escribe un teléfono de 10 dígitos."; return; }
    out.textContent = "";
    window.open(wa(`Hola, soy ${nombre} (${tel}). Me interesa: ${$("#fInteres").value}.\n${$("#fMsg").value.trim()}`), "_blank", "noopener");
    e.target.reset();
    toast("¡Gracias! Te respondemos en breve.");
  });

  /* ---------- Animaciones al hacer scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observe(root = document) {
    $$(".reveal:not(.in)", root).forEach(el => io ? io.observe(el) : el.classList.add("in"));
  }

  renderGrid();
  renderBag();
  observe();
})();
