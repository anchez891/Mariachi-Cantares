/* ===== CONFIGURACIÓN ===== */
const WHATSAPP_NUMBER = "584264155469"; // Número de WhatsApp (formato internacional, sin +)

const PAQUETES = [
  { id: "p1", musicos: 4, canciones: 8,  precio: 50 },
  { id: "p2", musicos: 4, canciones: 12, precio: 55 },
  { id: "p3", musicos: 5, canciones: 12, precio: 65, tag: "Más pedido" },
  { id: "p4", musicos: 6, canciones: 12, precio: 75 }
];

// Géneros que se muestran en Paquetes (sin corridos ni clásicos)
const GENEROS = [
  { t: "Rancheras",            d: "Los temas que todos cantan a coro." },
  { t: "Boleros y románticas", d: "Para dedicar a quien más quieres." },
  { t: "Cumpleaños",           d: "Las Mañanitas y canciones para festejar." },
  { t: "Música venezolana",    d: "Temas de nuestra tierra, a petición." },
  { t: "Tu canción favorita",  d: "Dinos qué quieres escuchar y la preparamos." }
];

// TODO / IMG: Eventos
const EVENTOS = [
  { t: "Serenatas",            d: "Sorprende a tu pareja, mamá o amigos en su ventana.", img: "./assets/eventos/serenata.jfif" },
  { t: "Cumpleaños",           d: "Un festejo que se recuerda desde la primera canción.", img: "./assets/eventos/cumple.jfif" },
  { t: "15 años, Bodas y aniversarios", d: "Música con cariño para los momentos más importantes.", img: "./assets/eventos/15.jfif" },
  { t: "Fechas especiales",    d: "Día de las Madres, de los Padres, San Valentín y más.", img: "./assets/eventos/especiales.jfif" },
  { t: "Fiestas y reuniones",  d: "Ambiente de fiesta para familias y empresas.",        img: "./assets/eventos/reunion.jfif" },
  { t: "Eventos privados",     d: "Cuéntanos tu idea y la armamos a tu medida.",          img: "./assets/eventos/privado.jpeg" }
];

// TODO: reemplaza estos textos de ejemplo por comentarios reales de tus clientes.
const COMENTARIOS = [
  { n: "Cliente Adriana", q: "Le agradecemos por la excelente atención y el gran talento musical.", img: "./assets/comentarios/cliente 1.jpeg" },
  { n: "Cliente 2", q: "Excelente servicio y música maravillosa. Recomendado 100%.",       img: "./assets/comentarios/cliente2.jpeg" },
  { n: "Cliente 3", q: "Muy amables y con un sonido hermoso.",                  img: "./assets/comentarios/cliente1.jpeg" }
];

/* ===== RENDER DE SECCIONES ===== */
const $ = (s, r = document) => r.querySelector(s);
const imgBlock = (src, cls = "") =>
  `<div class="ph ${cls}"><img src="${src}" alt="" loading="lazy" onerror="this.remove()"></div>`;

$("#generosGrid").innerHTML = GENEROS.map(g => `
  <div class="col-12 col-sm-6 col-lg-4"><div class="genero">
    <h4>${g.t}</h4><p>${g.d}</p>
  </div></div>`).join("");

// TODO / IMG: Eventos
$("#eventosGrid").innerHTML = EVENTOS.map(e => `
  <div class="col-sm-6 col-lg-4"><article class="card-m">
    ${imgBlock(e.img)}
    <div class="body"><h3>${e.t}</h3><p>${e.d}</p></div>
  </article></div>`).join("");

// TODO / IMG: Comentarios (imágenes cuadradas con bordes redondeados)
$("#comentariosGrid").innerHTML = COMENTARIOS.map(c => `
  <div class="col-md-6 col-lg-4"><article class="card-m">
    ${imgBlock(c.img, "sq")}
    <div class="body"><p class="quote">“${c.q}”</p><div class="who">${c.n}</div></div>
  </article></div>`).join("");

const nombrePaquete = p => `${p.musicos} músicos - ${p.canciones} canciones`;

$("#paquetesGrid").innerHTML = PAQUETES.map(p => `
  <div class="col-12 col-sm-6 col-xl-3"><article class="card-m pack ${p.tag ? "featured" : ""}">
    ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
    <div class="players">${p.musicos} músicos</div>
    <div class="songs">${p.canciones} canciones</div>
    <div class="price">$${p.precio}</div>
    <button class="btn btn-red mt-3 w-100" data-promo="${p.id}">Reservar este paquete</button>
  </article></div>`).join("");

$("#promo").innerHTML = `<option value="">Selecciona una promoción</option>` +
  PAQUETES.map(p => `<option value="${p.id}">${nombrePaquete(p)}: $${p.precio}</option>`).join("");

/* ===== NAVEGACIÓN SPA POR HASH ===== */
const VISTAS = [...document.querySelectorAll(".view")].map(v => v.id);

function mostrarVista() {
  const id = location.hash.slice(1);
  const vista = VISTAS.includes(id) ? id : "inicio";
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === vista));
  document.querySelectorAll("[data-view]").forEach(a => a.classList.toggle("active", a.dataset.view === vista));
  window.scrollTo({ top: 0, behavior: "instant" });
  $("#mobileCta").classList.toggle("d-none", vista === "reservar");
  const menu = $("#menu");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide(); // cierra menú móvil
}
window.addEventListener("hashchange", mostrarVista);
mostrarVista();

// Botón "Reservar este paquete": preselecciona y va al formulario
document.addEventListener("click", e => {
  const b = e.target.closest("[data-promo]");
  if (!b) return;
  $("#promo").value = b.dataset.promo;
  location.hash = "reservar";
});

/* ===== RESERVA POR WHATSAPP ===== */
const form = $("#reservaForm");
const hoy = new Date(); hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
$("#fecha").min = hoy.toISOString().slice(0, 10); // no permite fechas pasadas

form.addEventListener("submit", e => {
  e.preventDefault();
  form.classList.add("was-validated");
  if (!form.checkValidity()) return;

  const p = PAQUETES.find(x => x.id === $("#promo").value);
  const [y, m, d] = $("#fecha").value.split("-");
  const mensaje =
`¡Hola, Mariachi Cantares! Quiero reservar una serenata.

*Promoción:* ${nombrePaquete(p)} ($${p.precio})
*Fecha:* ${d}/${m}/${y}
*Hora:* ${$("#hora").value}
*Nombre:* ${$("#nombre").value.trim()}
*Dirección:* ${$("#direccion").value.trim()}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
});
