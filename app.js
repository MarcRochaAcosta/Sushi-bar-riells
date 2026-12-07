const $ = s => document.querySelector(s);
const eur = n => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const norm = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

const TXT = {
  es: { saltar:"Ir a la carta", casa:"Los rolls de la casa", carta:"Carta", barcos:"Barcos", local:"El local", titulo:"Sushi para llevar en Riells",
    intro:"Elige tus platos, mira el total y haz el pedido. Nigiri, rolls, barcos, wok y plancha.", ver:"Ver la carta", grupo:"Sushi para compartir",
    btitulo:"¿Cuántos sois?", bintro:"Cada punto es una pieza. Toca una bandeja para añadirla.", buscar:"Busca un plato o su número",
    alergia:"Si tienes alguna alergia o intolerancia, consulta al personal antes de pedir.", pedido:"Tu pedido",
    aviso:"Este pedido todavía no se ha enviado. Cópialo y complétalo en la página de pedidos o enséñalo en el local.",
    copiar:"Copiar pedido", online:"Ir a la página de pedidos", copiado:"Pedido copiado", fallo:"No se ha podido copiar. Haz una captura de pantalla.",
    ver_pedido:"Ver pedido", dibujos:"Las imágenes son orientativas y algunas son fotos de ejemplo. Los platos sin foto muestran un dibujo.", ejemplo:"Foto de ejemplo, el plato real puede ser distinto.", ficha:"Ver", nada:"No hay platos con esa búsqueda. Prueba con otro nombre o número.", piezas:"piezas", anadir:"Añadir", mapa:"Cómo llegar", llamar:"Llamar", vacio:"Aún no has añadido nada." },
  ca: { saltar:"Anar a la carta", casa:"Els rolls de la casa", carta:"Carta", barcos:"Barques", local:"El local", titulo:"Sushi per emportar a Riells",
    intro:"Tria els plats, mira el total i fes la comanda. Nigiri, rolls, barques, wok i planxa.", ver:"Veure la carta", grupo:"Sushi per compartir",
    btitulo:"Quants sou?", bintro:"Cada punt és una peça. Toca una safata per afegir-la.", buscar:"Cerca un plat o el seu número",
    alergia:"Si tens alguna al·lèrgia o intolerància, consulta el personal abans de demanar.", pedido:"La teva comanda",
    aviso:"Aquesta comanda encara no s'ha enviat. Copia-la i completa-la a la pàgina de comandes o ensenya-la al local.",
    copiar:"Copiar la comanda", online:"Anar a la pàgina de comandes", copiado:"Comanda copiada", fallo:"No s'ha pogut copiar. Fes una captura de pantalla.",
    ver_pedido:"Veure la comanda", dibujos:"Les imatges són orientatives i algunes són fotos d'exemple. Els plats sense foto mostren un dibuix.", ejemplo:"Foto d'exemple, el plat real pot ser diferent.", ficha:"Veure", nada:"No hi ha plats amb aquesta cerca. Prova un altre nom o número.", piezas:"peces", anadir:"Afegir", mapa:"Com arribar-hi", llamar:"Trucar", vacio:"Encara no has afegit res." }
};

const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
                set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
let lang = store.get("lang", "es") === "ca" ? "ca" : "es";
const t = k => TXT[lang][k];

const DISHES = new Map();
MENU.forEach(c => c.items.forEach(([num, name, price, note, zh]) => {
  const id = c.id + ":" + (num || name);
  DISHES.set(id, { id, num, name, price, note, zh, cat: c });
}));
const cart = new Map(Object.entries(store.get("cart", {})).filter(([id, q]) => DISHES.has(id) && q > 0));

function change(id, delta) {
  const q = (cart.get(id) || 0) + delta;
  q > 0 ? cart.set(id, q) : cart.delete(id);
  store.set("cart", Object.fromEntries(cart));
  renderCart();
}
const label = d => (d.num ? d.num + ". " : "") + d.name + (d.note && /piezas/.test(d.note) ? ` (${d.note})` : "");
const total = () => [...cart].reduce((s, [id, q]) => s + DISHES.get(id).price * q, 0);

function renderCart() {
  const count = [...cart.values()].reduce((a, b) => a + b, 0);
  $("#open").hidden = !count;
  $("#open").textContent = `${t("ver_pedido")} (${count}): ${eur(total())}`;
  $("#total").textContent = eur(total());
  $("#copy").disabled = !count;
  const lines = [...cart].map(([id, q]) => {
    const d = DISHES.get(id), li = el("li"), box = el("div", "qty");
    const minus = el("button", "", "−"), plus = el("button", "", "+");
    minus.ariaLabel = "− " + d.name; plus.ariaLabel = "+ " + d.name;
    minus.onclick = () => change(id, -1); plus.onclick = () => change(id, 1);
    box.append(minus, el("span", "", q), plus);
    li.append(el("span", "", `${label(d)}: ${eur(d.price * q)}`), box);
    return li;
  });
  $("#lines").replaceChildren(...(lines.length ? lines : [el("li", "", t("vacio"))]));
}

function renderMenu() {
  const q = norm($("#q").value.trim());
  const groups = MENU.map(c => {
    const found = [...DISHES.values()].filter(d => d.cat === c &&
      (!q || (/^\d+$/.test(q) ? d.num === q : norm(d.name + " " + d.note + " " + d.zh).includes(q))));
    if (!found.length) return null;
    const g = el("div", "group"), ul = el("ul", "items");
    g.id = "c-" + c.id;
    found.forEach(d => {
      const li = el("li", "item"), p = el("p", "", d.name), pic = el("button", "pic"), add = el("button", "add", "+");
      const extra = [d.note, d.zh].filter(Boolean).join(" / ");
      if (extra) p.append(el("small", "", extra));
      add.ariaLabel = `${t("anadir")} ${d.name}`;
      add.onclick = () => change(d.id, 1);
      pic.type = "button"; picture(pic, d, "lg"); pic.ariaLabel = `${t("ficha")} ${d.name}`;
      pic.onclick = () => openDish(d);
      if (d.num) pic.append(el("span", "n", d.num));
      li.append(pic, p, el("span", "price", eur(d.price)), add);
      li.onclick = e => { if (!e.target.closest("button")) openDish(d); };
      ul.append(li);
    });
    g.append(el("h3", "", c[lang]), ul);
    return g;
  }).filter(Boolean);
  $("#list").replaceChildren(...(groups.length ? groups : [el("p", "note", t("nada"))]));
}

// Foto real si existe; si no hay o no carga, queda el dibujo.
function picture(box, d, size) {
  box.innerHTML = ART(d.cat.id, d.name, d.num, d.note);
  const id = PHOTOS[d.id], stock = STOCK[d.id];
  if (!id && !stock) return;
  const img = new Image();
  img.className = "photo"; img.alt = d.name; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
  img.onerror = () => img.remove();
  img.src = id ? `https://lite-es1.palmnet.co/img/${id}/${size}.webp`
    : `https://images.unsplash.com/photo-${stock[0]}?auto=format&fit=crop&q=75&w=${size === "lg" ? 480 : 1000}`;
  box.append(img);
}

function openDish(d) {
  picture($("#dart"), d, "xxl");
  $("#dn").textContent = d.name;
  const stock = !PHOTOS[d.id] && STOCK[d.id], credit = $("#dcredit");
  credit.hidden = !stock;
  if (stock) {
    const a = el("a", "", [stock[1], "Unsplash"].filter(Boolean).join(" / "));
    a.href = (stock[2] ? "https://unsplash.com/@" + stock[2] : "https://unsplash.com/") + "?utm_source=sushi_bar_w&utm_medium=referral";
    a.target = "_blank"; a.rel = "noopener";
    credit.replaceChildren(t("ejemplo") + " ", a);
  }
  $("#dtext").textContent = DESC[d.id]?.[lang === "ca" ? 1 : 0] || "";
  $("#dd").textContent = [d.num && "Nº " + d.num, d.zh, eur(d.price)].filter(Boolean).join(" / ");
  $("#dadd").textContent = t("anadir") + " +";
  $("#dadd").onclick = () => { change(d.id, 1); $("#dish").close(); };
  $("#dish").showModal();
}

function renderStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("#lang").textContent = lang === "es" ? "Català" : "Castellano";
  $("#cats").replaceChildren(...MENU.map(c => {
    const b = el("button", "", c[lang]);
    b.type = "button"; b.dataset.id = c.id;
    b.onclick = () => { if ($("#q").value) { $("#q").value = ""; renderMenu(); } $("#c-" + c.id).scrollIntoView(); };
    return b;
  }));
  $("#boats").replaceChildren(...[...DISHES.values()].filter(d => d.cat.id === "barcos")
    .sort((a, b) => parseInt(a.note) - parseInt(b.note)).map(d => {
      const li = el("li"), b = el("button", "boat"), dots = el("span", "dots"), n = parseInt(d.note);
      dots.ariaHidden = "true";
      for (let i = 0; i < n; i++) dots.append(el("i"));
      b.type = "button"; b.onclick = () => change(d.id, 1);
      const pic = el("span", "boatpic"); picture(pic, d, "lg");
      b.append(pic, dots, el("b", "", d.name), el("span", "", `${n} ${t("piezas")}, ${eur(d.price)}. ${t("anadir")} +`));
      li.append(b); return li;
    }));
  $("#house").replaceChildren(...["rolls:130", "rolls:136", "rolls:138", "rolls:134"].map(id => {
    const d = DISHES.get(id), li = el("li"), b = el("button"), pic = el("span", "shot"), txt = el("span", "txt");
    b.type = "button"; b.onclick = () => openDish(d);
    picture(pic, d, "xxl");
    txt.append(el("b", "", d.name), el("span", "", d.note), el("strong", "", eur(d.price)));
    b.append(pic, txt); li.append(b); return li;
  }));
  const info = [el("p", "", CONFIG.direccion)];
  if (CONFIG.horario) info.push(el("p", "", CONFIG.horario));
  const link = (text, href) => { const a = el("a", "btn", text); a.href = href; return a; };
  info.push(link(t("mapa"), "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Sushi Bar W, " + CONFIG.direccion)));
  if (CONFIG.telefono) info.push(" ", link(`${t("llamar")} ${CONFIG.telefono}`, "tel:" + CONFIG.telefono.replace(/\s/g, "")));
  $("#info").replaceChildren(...info);
  renderMenu(); renderCart(); spy();
}

function spy() {
  let current;
  document.querySelectorAll(".group").forEach(g => { if (g.getBoundingClientRect().top < 160) current = g.id.slice(2); });
  current ??= MENU[0].id;
  const nav = $("#cats");
  nav.querySelectorAll("button").forEach(b => {
    const on = b.dataset.id === current;
    if (on && b.ariaCurrent !== "true") nav.scrollTo({ left: b.offsetLeft - nav.offsetLeft - 40 });
    b.ariaCurrent = on;
  });
}

picture($("#heroart"), DISHES.get("barcos:155"), "xl");
const heroImg = $("#heroart img"); if (heroImg) heroImg.loading = "eager";
const belt = ["nigiri:71","maki:82","frito:18","rolls:131","temaki:101","aperitivo:7","arroz:49","sashimi:25"]
  .map(id => `<span><img alt="" referrerpolicy="no-referrer" src="https://lite-es1.palmnet.co/img/${PHOTOS[id]}/lg.webp"></span>`).join("");
$("#belt").innerHTML = belt + belt;
$("#dclose").onclick = () => $("#dish").close();
$("#dish").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };

addEventListener("scroll", spy, { passive: true });
$("#q").oninput = renderMenu;
$("#lang").onclick = () => { lang = lang === "es" ? "ca" : "es"; store.set("lang", lang); renderStatic(); };
$("#open").onclick = () => { $("#msg").textContent = ""; $("#cart").showModal(); };
$("#close").onclick = () => $("#cart").close();
$("#cart").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
$("#online").href = CONFIG.pedidoOnline;
$("#copy").onclick = async () => {
  const text = [...cart].map(([id, q]) => `${q} x ${label(DISHES.get(id))}`).join("\n") + `\nTotal: ${eur(total())}`;
  try { await navigator.clipboard.writeText(text); $("#msg").textContent = t("copiado"); }
  catch { $("#msg").textContent = t("fallo"); }
};
renderStatic();
