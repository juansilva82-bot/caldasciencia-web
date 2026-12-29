/**
 * Demanda empresarial y cruce oferta–demanda del Catálogo de Capacidades.
 * - Registro de necesidades de empresas (con la lista de interés del buscador).
 * - Motor de coincidencias necesidad × capacidad (puntaje 0–100).
 * - Matriz oferta–demanda por sector y nodo, brechas y capacidades más pedidas.
 * - Panel del equipo (clave) con el detalle y descarga en CSV.
 * Backend: Apps Script propio (CC_CONFIG.demandaUrl). Sin URL funciona en modo demostración (este navegador).
 */
"use strict";

window.CC_DEM = (function () {
  const CFG = window.CC_CONFIG || {};
  const URL = (CFG.demandaUrl || "").trim(), DEMO = !URL;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const I = () => window.CC_CAP_ITEMS, CAP = () => window.CC_CAPACIDADES;
  const itemId = it => it.n + ":" + it.t;

  const SECT_PROD = {
    "Agroindustria y café": ["agro"], "Alimentos y bebidas": ["agro", "manu"], "Metalmecánica y manufactura": ["manu"],
    "Construcción e infraestructura": ["manu", "amb"], "Salud y servicios médicos": ["salud"], "Software y TIC": ["tic"],
    "Comercio y logística": ["tic", "emp"], "Turismo": ["amb", "soc"], "Energía y servicios públicos": ["amb", "manu"],
    "Educación": ["soc"], "Sector público": ["soc", "amb", "tic"], "Otro": []
  };
  const TAM = ["Micro", "Pequeña", "Mediana", "Grande", "Startup o emprendimiento", "Entidad pública", "Organización social"];
  const URG = ["Menos de 3 meses", "De 3 a 6 meses", "De 6 a 12 meses", "Más de 12 meses"];
  const INV = ["Sí, con recursos propios", "Sí, buscando cofinanciación", "Necesito financiación externa", "Aún no lo sé"];
  const MUN = ["Manizales", "Villamaría", "Chinchiná", "Neira", "Palestina", "Aguadas", "Anserma", "Aranzazu", "Belalcázar", "Filadelfia", "La Dorada", "La Merced", "Manzanares", "Marmato", "Marquetalia", "Marulanda", "Norcasia", "Pácora", "Pensilvania", "Riosucio", "Risaralda", "Salamina", "Samaná", "San José", "Supía", "Victoria", "Viterbo", "Fuera de Caldas"];
  const STOP = new Set("para como esta este estos estas desde donde entre sobre tener tiene tienen queremos quiero necesito necesitamos nuestra nuestro nuestros empresa empresas hacer mejor mejorar mayor menos mucho muchos poder puede pueden porque cuando todo todos tambien solo solucion soluciones proceso procesos producto productos servicio servicios".split(" "));
  const stem = w => w.length > 6 ? w.slice(0, 6) : w;
  const toks = s => [...new Set(norm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !STOP.has(w)).map(stem))];

  /* ---------- Motor de coincidencias ---------- */
  function puntaje(n, it) {
    if ((n.marcadas || []).includes(itemId(it))) return 100;
    let p = 0;
    const areas = new Set([...(n.areas || []), ...((SECT_PROD[n.sector] || []))]);
    if ((n.areas || []).some(a => it.s.includes(a))) p += 35; else if ([...areas].some(a => it.s.includes(a))) p += 20;
    if ((n.tipos || []).length) { if (n.tipos.includes(it.k)) p += 20; } else p += 8;
    const tn = toks(n.reto), ti = new Set(toks([it.t, it.d, it.s.map(x => I().sectores[x]).join(" ")].join(" ")));
    const hits = tn.filter(w => ti.has(w)).length;
    p += Math.min(35, hits * 9);
    return Math.min(99, p);
  }
  function coincidencias(n, min = 45) {
    return I().items.map(it => ({ it, p: puntaje(n, it) })).filter(x => x.p >= min).sort((a, b) => b.p - a.p);
  }

  /* ---------- Servidor ---------- */
  const DK = "cc.dem.demo";
  async function call(body) {
    if (DEMO) {
      const db = ls.get(DK, []);
      if (body.action === "dem_registrar") { const r = Object.assign({ id: "N-" + String(db.length + 1).padStart(4, "0"), fecha: new Date().toISOString() }, body.necesidad); db.push(r); ls.set(DK, db); return { ok: true, id: r.id }; }
      if (body.action === "dem_resumen") return { ok: true, necesidades: db.map(publico) };
      if (body.action === "dem_lista") return body.clave === "demo" ? { ok: true, necesidades: db } : { ok: false, error: "En el modo de demostración la clave es «demo»." };
      return { ok: false, error: "Acción no válida" };
    }
    const r = await fetch(URL, { method: "POST", body: JSON.stringify(body) });
    return r.json();
  }
  const publico = n => ({ id: n.id, fecha: n.fecha, origen: n.origen, sector: n.sector, tamano: n.tamano, municipio: n.municipio, areas: n.areas, tipos: n.tipos, urgencia: n.urgencia, inversion: n.inversion, coincide: n.coincide });

  /* ---------- Formulario ---------- */
  let F = null;
  const blank = () => ({ empresa: "", sector: "", tamano: "", municipio: "", reto: "", areas: [], tipos: [], urgencia: "", inversion: "", marcadas: [], nombre: "", cargo: "", correo: "", telefono: "", autoriza: false });
  const origen = () => { const m = location.hash.match(/[?&]origen=([\w-]+)/) || location.search.match(/[?&]origen=([\w-]+)/); return m ? m[1] : (ls.get("cc.dem.origen", "") || "web"); };
  const chip = (name, k, t, on) => `<label class="dm-chip"><input type="checkbox" name="${name}" value="${k}"${on ? " checked" : ""}><span>${esc(t)}</span></label>`;
  const sel = (name, opts, v, req) => `<select name="${name}"${req ? " required" : ""}><option value="">Seleccione…</option>${opts.map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>`;

  function formHTML() {
    const S = I().sectores, T = I().tipos;
    F = Object.assign(blank(), ls.get("cc.dem.borrador", {}), { marcadas: ls.get("cc.cap.mi", []) });
    const marc = F.marcadas.map(id => I().items.find(it => itemId(it) === id)).filter(Boolean);
    return `<form class="dm-form card" id="dmForm" novalidate>
      <div class="dm-step"><span>1</span><h3>Su organización</h3></div>
      <div class="dm-grid">
        <label class="w2">Empresa u organización *<input name="empresa" required maxlength="140" value="${esc(F.empresa)}"></label>
        <label>Sector productivo *${sel("sector", Object.keys(SECT_PROD), F.sector, 1)}</label>
        <label>Tamaño *${sel("tamano", TAM, F.tamano, 1)}</label>
        <label>Municipio *${sel("municipio", MUN, F.municipio, 1)}</label>
      </div>
      <div class="dm-step"><span>2</span><h3>Su necesidad</h3></div>
      <label class="dm-full">¿Qué quiere resolver? *<textarea name="reto" required maxlength="1200" rows="4" placeholder="Ejemplo: queremos automatizar el empaque y reducir los defectos de calidad en la línea de producción.">${esc(F.reto)}</textarea></label>
      <fieldset><legend>Áreas en las que busca apoyo</legend><div class="dm-chips">${Object.entries(S).map(([k, t]) => chip("areas", k, t, F.areas.includes(k))).join("")}</div></fieldset>
      <fieldset><legend>Qué tipo de apoyo necesita</legend><div class="dm-chips">${Object.entries(T).map(([k, [t]]) => chip("tipos", k, t, F.tipos.includes(k))).join("")}</div></fieldset>
      <div class="dm-grid">
        <label>¿Para cuándo lo necesita?${sel("urgencia", URG, F.urgencia)}</label>
        <label class="w2">¿Está dispuesto a invertir?${sel("inversion", INV, F.inversion)}</label>
      </div>
      ${marc.length ? `<div class="dm-marc"><b>Capacidades que marcó en el buscador (${marc.length})</b><span>${marc.map(it => esc(it.t)).join(" · ")}</span></div>` : `<p class="dm-hint">Consejo: marque «+ Me interesa» en las capacidades del buscador y quedarán incluidas en su registro.</p>`}
      <div class="dm-step"><span>3</span><h3>Datos de contacto</h3></div>
      <div class="dm-grid">
        <label>Nombre *<input name="nombre" required maxlength="100" value="${esc(F.nombre)}" autocomplete="name"></label>
        <label>Cargo<input name="cargo" maxlength="100" value="${esc(F.cargo)}" autocomplete="organization-title"></label>
        <label>Correo *<input name="correo" type="email" required maxlength="120" value="${esc(F.correo)}" autocomplete="email"></label>
        <label>Teléfono<input name="telefono" type="tel" maxlength="30" value="${esc(F.telefono)}" autocomplete="tel"></label>
      </div>
      <label class="dm-auth"><input type="checkbox" name="autoriza"${F.autoriza ? " checked" : ""} required><span>Autorizo el tratamiento de mis datos para conectar a mi organización con las universidades, centros y laboratorios del Catálogo de Capacidades Tecnológicas Territoriales de Caldas, conforme a la Ley 1581 de 2012. La información pública se presenta solo de forma agregada. *${CFG.politicaDatosUrl ? ` <a href="${esc(CFG.politicaDatosUrl)}" target="_blank" rel="noopener">Política de datos</a>` : ""}</span></label>
      <p class="dm-err" id="dmErr" role="alert" hidden></p>
      <div class="dm-acts"><button class="btn lime" type="submit">Registrar y ver mis coincidencias</button>${DEMO ? `<span class="dm-demo">Modo demostración: los registros se guardan solo en este navegador.</span>` : ""}</div>
    </form>
    <div id="dmRes"></div>`;
  }
  function leer(f) {
    const fd = new FormData(f), o = blank();
    ["empresa", "sector", "tamano", "municipio", "reto", "urgencia", "inversion", "nombre", "cargo", "correo", "telefono"].forEach(k => o[k] = String(fd.get(k) || "").trim());
    o.areas = fd.getAll("areas"); o.tipos = fd.getAll("tipos"); o.autoriza = !!fd.get("autoriza"); o.marcadas = ls.get("cc.cap.mi", []);
    return o;
  }
  function resultadosHTML(n, R, id) {
    const C = CAP(), nodo = x => C.nodos.find(z => z.id === x) || {};
    const top = R.slice(0, 8), porNodo = {};
    top.forEach(({ it }) => { porNodo[it.n] = (porNodo[it.n] || 0) + 1; });
    return `<div class="dm-res card">
      <span class="dm-ok">✓ Registro ${esc(id || "")} recibido</span>
      <h3>${top.length ? `Estas ${top.length} capacidades responden a su necesidad` : "Vamos a buscar la capacidad que necesita"}</h3>
      ${top.length ? `<ol class="dm-list">${top.map(({ it, p }) => `<li><span class="dm-p" style="--p:${p}"><b>${p}</b></span><div><b>${esc(it.t)}</b><small>${esc(nodo(it.n).corto || it.n)} · ${esc(I().tipos[it.k][0])}</small></div></li>`).join("")}</ol>
      <p class="dm-next">El equipo del catálogo pondrá en contacto a su organización con ${Object.keys(porNodo).length === 1 ? "el nodo" : "los nodos"} ${Object.keys(porNodo).map(x => esc(nodo(x).corto)).join(", ")}.</p>` : `<p>Su necesidad queda registrada. El equipo del catálogo la revisará con las universidades y centros de Caldas y le escribirá.</p>`}
      <button class="btn ghost" type="button" data-dm="otra">Registrar otra necesidad</button></div>`;
  }
  function bindForm(root) {
    const f = root.querySelector("#dmForm"); if (!f) return;
    f.addEventListener("input", () => { const o = leer(f); delete o.marcadas; ls.set("cc.dem.borrador", Object.assign(o, { autoriza: false })); });
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const o = leer(f), err = root.querySelector("#dmErr"), falt = [];
      if (!o.empresa) falt.push("empresa"); if (!o.sector) falt.push("sector"); if (!o.tamano) falt.push("tamaño"); if (!o.municipio) falt.push("municipio");
      if (o.reto.length < 15) falt.push("necesidad (al menos una frase)"); if (!o.nombre) falt.push("nombre");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.correo)) falt.push("correo válido"); if (!o.autoriza) falt.push("autorización de datos");
      if (falt.length) { err.hidden = false; err.textContent = "Falta: " + falt.join(", ") + "."; return; }
      err.hidden = true;
      const R = coincidencias(o);
      o.coincide = R.slice(0, 8).map(x => [itemId(x.it), x.p]); o.origen = origen();
      const b = f.querySelector("button[type=submit]"); b.disabled = true; b.textContent = "Registrando…";
      let j; try { j = await call({ action: "dem_registrar", necesidad: o }); } catch (x) { j = { ok: false, error: "No se pudo conectar con el servidor. Intente de nuevo." }; }
      b.disabled = false; b.textContent = "Registrar y ver mis coincidencias";
      if (!j || !j.ok) { err.hidden = false; err.textContent = (j && j.error) || "No se pudo registrar."; return; }
      ls.set("cc.dem.borrador", {}); ls.set("cc.cap.mi", []);
      f.hidden = true; const res = root.querySelector("#dmRes"); res.innerHTML = resultadosHTML(o, R, j.id); res.scrollIntoView({ behavior: "smooth", block: "start" });
      cargarMatriz(root);
    });
    root.querySelector("#dmRes").addEventListener("click", e => { if (e.target.closest("[data-dm=otra]")) { root.querySelector("#dmRes").innerHTML = ""; const nf = document.createElement("div"); f.replaceWith(nf); nf.outerHTML = formHTML().split('<div id="dmRes">')[0]; bindForm(root); } });
  }

  /* ---------- Matriz oferta–demanda ---------- */
  let NEC = [], VISTA = "cruce";
  function matrizHTML() {
    return `<div class="dm-mx card">
      <div class="dm-tabs" role="tablist">
        <button type="button" data-v="cruce" role="tab">Cruce oferta–demanda</button>
        <button type="button" data-v="oferta" role="tab">Oferta por sector y nodo</button>
        <button type="button" data-v="demanda" role="tab">Demanda por sector y nodo</button>
      </div>
      <div id="dmMx"></div>
    </div>`;
  }
  function tabla(rows, cols, val, max, cls, title) {
    return `<div class="dm-tw"><table class="dm-t"><thead><tr><th></th>${cols.map(c => `<th><span>${esc(c.t)}</span></th>`).join("")}<th>Total</th></tr></thead><tbody>
      ${rows.map(r => { const v = cols.map(c => val(r, c)), tot = v.reduce((a, b) => a + b, 0); return `<tr><th>${esc(r.t)}</th>${v.map((x, i) => `<td class="${cls}" style="--a:${max ? Math.min(1, x / max) : 0}" title="${esc(title(r, cols[i], x))}">${x || ""}</td>`).join("")}<td class="tot">${tot || "–"}</td></tr>`; }).join("")}
    </tbody></table></div>`;
  }
  function renderMx() {
    const box = document.getElementById("dmMx"); if (!box) return;
    document.querySelectorAll(".dm-tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.v === VISTA));
    const S = Object.entries(I().sectores).map(([k, t]) => ({ k, t })), C = CAP();
    const N = [...C.nodos].sort((a, b) => (b.ancla ? 1 : 0) - (a.ancla ? 1 : 0) || a.corto.localeCompare(b.corto, "es")).map(n => ({ k: n.id, t: n.corto }));
    const of = (s, n) => I().items.filter(it => it.n === n.k && it.s.includes(s.k)).length;
    const itemsDe = id => I().items.find(it => itemId(it) === id);
    const areasDe = x => new Set([...(x.areas || []), ...(x.areas && x.areas.length ? [] : (SECT_PROD[x.sector] || []))]);
    const dem = (s, n) => NEC.filter(x => areasDe(x).has(s.k) && (x.coincide || []).some(([id, p]) => { const it = itemsDe(id); return it && p >= 50 && it.n === n.k && it.s.includes(s.k); })).length;
    const nEmp = NEC.length;
    if (VISTA === "oferta") {
      const mx = Math.max(1, ...S.flatMap(s => N.map(n => of(s, n))));
      box.innerHTML = `<p class="dm-lead">Cuántas capacidades ofrece cada nodo en cada sector. Celda más intensa = más capacidades.</p>${tabla(S, N, of, mx, "of", (s, n, x) => `${n.t} · ${s.t}: ${x} capacidades`)}`;
      return;
    }
    if (!nEmp) { box.innerHTML = `<div class="dm-empty"><b>La matriz de demanda se llena con cada empresa que registra su necesidad.</b><span>Registre la primera arriba, o abra la pestaña «Oferta por sector y nodo» para ver lo que ya ofrece el territorio.</span></div>`; return; }
    if (VISTA === "demanda") {
      const mx = Math.max(1, ...S.flatMap(s => N.map(n => dem(s, n))));
      box.innerHTML = `<p class="dm-lead">Cuántas necesidades de empresas, en cada área que pidieron, encuentran una capacidad de cada nodo (coincidencia de 50 o más).</p>${tabla(S, N, dem, mx, "de", (s, n, x) => `${n.t} · ${s.t}: ${x} necesidades`)}`;
      return;
    }
    // Cruce: por sector, demanda vs oferta, brechas y capacidades más pedidas
    const dS = s => NEC.filter(x => areasDe(x).has(s.k)).length;
    const oS = s => I().items.filter(it => it.s.includes(s.k)).length;
    const sinMatch = NEC.filter(x => !(x.coincide || []).some(([, p]) => p >= 50)).length;
    const cuenta = {}; NEC.forEach(x => (x.coincide || []).forEach(([id, p]) => { if (p >= 50) cuenta[id] = (cuenta[id] || 0) + 1; }));
    const top = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id, c]) => [itemsDe(id), c]).filter(x => x[0]);
    const mxD = Math.max(1, ...S.map(dS)), mxO = Math.max(1, ...S.map(oS));
    const brecha = S.map(s => ({ s, d: dS(s), o: oS(s) })).filter(x => x.d > 0).sort((a, b) => b.d / (b.o || 0.5) - a.d / (a.o || 0.5));
    box.innerHTML = `<div class="dm-k"><div><b>${nEmp}</b><span>necesidades registradas</span></div><div><b>${new Set(NEC.map(x => x.sector)).size}</b><span>sectores productivos</span></div><div><b>${Object.keys(cuenta).length}</b><span>capacidades con demanda</span></div><div><b>${nEmp - sinMatch}</b><span>necesidades con al menos una coincidencia fuerte</span></div></div>
      <div class="dm-bars">${S.map(s => { const d = dS(s), o = oS(s); return `<div class="dm-bar"><span class="l">${esc(s.t)}</span><span class="b"><i class="d" style="width:${d / mxD * 100}%"></i></span><b class="v d">${d}</b><span class="b"><i class="o" style="width:${o / mxO * 100}%"></i></span><b class="v o">${o}</b></div>`; }).join("")}
        <div class="dm-leg"><span><i class="d"></i>Necesidades de empresas</span><span><i class="o"></i>Capacidades ofrecidas</span></div></div>
      <div class="dm-two">
        <div><h4>Capacidades más pedidas</h4>${top.length ? `<ol class="dm-top">${top.map(([it, c]) => `<li><b>${esc(it.t)}</b><small>${esc((CAP().nodos.find(n => n.id === it.n) || {}).corto)} · ${c} ${c === 1 ? "necesidad" : "necesidades"}</small></li>`).join("")}</ol>` : "<p>Aún sin coincidencias fuertes.</p>"}</div>
        <div><h4>Dónde conviene fortalecer la oferta</h4>${brecha.length ? `<ol class="dm-top">${brecha.slice(0, 5).map(x => `<li><b>${esc(x.s.t)}</b><small>${x.d} ${x.d === 1 ? "necesidad" : "necesidades"} frente a ${x.o} capacidades</small></li>`).join("")}</ol>` : ""}${sinMatch ? `<p class="dm-hint">${sinMatch} ${sinMatch === 1 ? "necesidad aún no encuentra" : "necesidades aún no encuentran"} una capacidad en el catálogo: son la agenda para sumar nuevos nodos y servicios.</p>` : ""}</div>
      </div>`;
  }
  async function cargarMatriz() {
    try { const j = await call({ action: "dem_resumen" }); NEC = (j && j.ok && j.necesidades) || []; } catch (e) { NEC = []; }
    renderMx();
  }

  /* ---------- Panel del equipo ---------- */
  function panelHTML() {
    return `<details class="dm-panel card"><summary>Acceso del equipo del catálogo</summary>
      <form id="dmLog" class="dm-log"><label>Clave<input type="password" name="clave" autocomplete="current-password" required></label><button class="btn" type="submit">Ver necesidades</button>${DEMO ? `<span class="dm-demo">Demostración: clave «demo».</span>` : ""}</form>
      <div id="dmAdm"></div></details>`;
  }
  function bindPanel(root) {
    const f = root.querySelector("#dmLog"); if (!f) return;
    let L = [], fNodo = "";
    const C = CAP(), nodo = id => (C.nodos.find(n => n.id === id) || {}).corto || id, itemsDe = id => I().items.find(it => itemId(it) === id);
    const pinta = () => {
      const V = L.filter(x => !fNodo || (x.coincide || []).some(([id, p]) => p >= 50 && (itemsDe(id) || {}).n === fNodo));
      root.querySelector("#dmAdm").innerHTML = `<div class="dm-admbar"><label>Ver necesidades que coinciden con<select id="dmNodo"><option value="">Todos los nodos</option>${C.nodos.map(n => `<option value="${n.id}"${fNodo === n.id ? " selected" : ""}>${esc(n.corto)}</option>`).join("")}</select></label><span>${V.length} de ${L.length}</span><button class="btn ghost" type="button" id="dmCsv">Descargar CSV</button></div>
        <div class="dm-tw"><table class="dm-t adm"><thead><tr><th>ID</th><th>Fecha</th><th>Empresa</th><th>Sector</th><th>Necesidad</th><th>Mejores coincidencias</th><th>Contacto</th><th>Origen</th></tr></thead><tbody>
        ${V.map(x => `<tr><td>${esc(x.id)}</td><td>${esc(String(x.fecha || "").slice(0, 10))}</td><td><b>${esc(x.empresa)}</b><br><small>${esc(x.tamano)} · ${esc(x.municipio)}</small></td><td>${esc(x.sector)}</td><td>${esc(x.reto)}<br><small>${esc(x.urgencia || "")}${x.inversion ? " · " + esc(x.inversion) : ""}</small></td><td>${(x.coincide || []).slice(0, 4).map(([id, p]) => { const it = itemsDe(id); return it ? `<div><b>${p}</b> ${esc(it.t)} <small>(${esc(nodo(it.n))})</small></div>` : ""; }).join("")}</td><td>${esc(x.nombre)}${x.cargo ? "<br><small>" + esc(x.cargo) + "</small>" : ""}<br><a href="mailto:${esc(x.correo)}">${esc(x.correo)}</a>${x.telefono ? "<br>" + esc(x.telefono) : ""}</td><td>${esc(x.origen || "")}</td></tr>`).join("") || `<tr><td colspan="8">Sin necesidades con ese filtro.</td></tr>`}
        </tbody></table></div>`;
      root.querySelector("#dmNodo").onchange = e => { fNodo = e.target.value; pinta(); };
      root.querySelector("#dmCsv").onclick = () => {
        const H = ["ID", "Fecha", "Origen", "Empresa", "Sector", "Tamaño", "Municipio", "Necesidad", "Áreas", "Tipos", "Urgencia", "Inversión", "Coincidencias", "Nombre", "Cargo", "Correo", "Teléfono"];
        const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
        const rows = V.map(x => [x.id, x.fecha, x.origen, x.empresa, x.sector, x.tamano, x.municipio, x.reto, (x.areas || []).map(a => I().sectores[a]).join("; "), (x.tipos || []).map(t => (I().tipos[t] || [t])[0]).join("; "), x.urgencia, x.inversion, (x.coincide || []).map(([id, p]) => { const it = itemsDe(id); return it ? `${it.t} (${nodo(it.n)}, ${p})` : ""; }).join("; "), x.nombre, x.cargo, x.correo, x.telefono].map(q).join(","));
        const blob = new Blob(["\ufeff" + [H.map(q).join(",")].concat(rows).join("\r\n")], { type: "text/csv;charset=utf-8" });
        const a = document.createElement("a"); a.href = URL_.createObjectURL(blob); a.download = "necesidades_empresas_catalogo_caldas.csv"; document.body.appendChild(a); a.click(); a.remove();
      };
    };
    f.addEventListener("submit", async e => {
      e.preventDefault(); const k = new FormData(f).get("clave");
      let j; try { j = await call({ action: "dem_lista", clave: k }); } catch (x) { j = { ok: false, error: "No se pudo conectar." }; }
      if (!j.ok) { root.querySelector("#dmAdm").innerHTML = `<p class="dm-err">${esc(j.error || "Clave incorrecta.")}</p>`; return; }
      L = j.necesidades || []; pinta();
    });
  }
  const URL_ = window.URL;

  function mount(root) {
    const a = root.querySelector("#dmFormBox"), b = root.querySelector("#dmMxBox"), c = root.querySelector("#dmPanelBox");
    if (!a || !I()) return;
    const o = origen(); if (o && o !== "web") ls.set("cc.dem.origen", o);
    a.innerHTML = formHTML(); b.innerHTML = matrizHTML(); c.innerHTML = panelHTML();
    bindForm(root); bindPanel(root);
    root.querySelector(".dm-tabs").addEventListener("click", e => { const t = e.target.closest("[data-v]"); if (!t) return; VISTA = t.dataset.v; renderMx(); });
    cargarMatriz();
  }
  function refrescarMarcadas() {
    const f = document.getElementById("dmForm"); if (!f || f.hidden) return;
    const box = f.querySelector(".dm-marc, .dm-hint"); const M = ls.get("cc.cap.mi", []).map(id => I().items.find(it => itemId(it) === id)).filter(Boolean);
    const html = M.length ? `<div class="dm-marc"><b>Capacidades que marcó en el buscador (${M.length})</b><span>${M.map(it => esc(it.t)).join(" · ")}</span></div>` : `<p class="dm-hint">Consejo: marque «+ Me interesa» en las capacidades del buscador y quedarán incluidas en su registro.</p>`;
    if (box) box.outerHTML = html;
  }
  return { mount, puntaje, coincidencias, refrescarMarcadas };
})();
