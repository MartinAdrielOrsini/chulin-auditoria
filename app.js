/* =========================================================
   Chulín · Auditoría de marca — comportamiento
   ========================================================= */

/* ---------- 1. Marcas del sector ----------
   36 marcas reales del rubro, nacionales e internacionales,
   más cuatro cadenas incluidas como referencia de
   contraindicación declarada por la comitente.
   El nivel de calidad lo asigna el diseñador en la lámina.   */
const MARCAS = [
  // --- Nacionales: pastelería y panadería de autor
  { n:"Betular Pâtisserie",      o:"AR" },
  { n:"Arpegio Pastelería",      o:"AR", nota:"homóloga" },
  { n:"Tini Migliore",           o:"AR", nota:"homóloga" },
  { n:"Chalu Pastelería y Café", o:"AR" },
  { n:"Despierta Carola",        o:"AR" },
  { n:"Cocu Boulangerie",        o:"AR" },
  { n:"Ninina",                  o:"AR" },
  { n:"Atelier Fuerza",          o:"AR" },
  { n:"Salvaje Bakery",          o:"AR" },
  { n:"Le Blé",                  o:"AR" },
  { n:"Nucha",                   o:"AR" },
  { n:"Pani",                    o:"AR" },
  { n:"Maru Botana",             o:"AR" },
  { n:"Mamuschka",               o:"AR" },
  { n:"Rapa Nui",                o:"AR" },
  { n:"Havanna",                 o:"AR" },
  { n:"Las Violetas",            o:"AR" },
  { n:"Compañía de Chocolates",  o:"AR" },

  // --- Nacionales: cadenas (contraindicación declarada)
  { n:"Medialunas del Abuelo",   o:"AR", flag:"contra" },
  { n:"Dulce Hora",              o:"AR", flag:"contra" },
  { n:"Costumbres Argentinas",   o:"AR", flag:"contra" },
  { n:"Bonafide",                o:"AR", flag:"contra" },

  // --- Internacionales
  { n:"Ladurée",                 o:"FR" },
  { n:"Pierre Hermé",            o:"FR" },
  { n:"Cédric Grolet",           o:"FR" },
  { n:"Angelina",                o:"FR" },
  { n:"Fauchon",                 o:"FR" },
  { n:"Dominique Ansel Bakery",  o:"US" },
  { n:"Milk Bar",                o:"US" },
  { n:"Magnolia Bakery",         o:"US" },
  { n:"Tartine Bakery",          o:"US" },
  { n:"Levain Bakery",           o:"US" },
  { n:"Lune Croissanterie",      o:"AU" },
  { n:"Gail's Bakery",           o:"UK" },
  { n:"Ottolenghi",              o:"UK" },
  { n:"Princi",                  o:"IT" }
];

/* ---------- 2. Parámetros de rendimiento ----------
   Grado exigible a este caso, derivado del perfil.
   5 = alto · 4 = medio-alto · 3 = medio                      */
const PARAMS = [
  { n:"Calidad gráfica genérica", v:5, d:"Único parámetro sin ajuste al caso" },
  { n:"Ajuste tipológico",        v:5, d:"Logotipo retocado + monograma de reducción" },
  { n:"Corrección estilística",   v:5, d:"Parámetro dominante: el nombre es opaco", key:true },
  { n:"Compatibilidad semántica", v:3, d:"Nombre arbitrario: basta con no contradecir" },
  { n:"Suficiencia",              v:4, d:"Riesgo de sobreequipar un micro" },
  { n:"Versatilidad",             v:4, d:"De la caja infantil a la marquesina" },
  { n:"Vigencia",                 v:5, d:"Hay un cambio de carrera apostado" },
  { n:"Reproducibilidad",         v:5, d:"Una tinta, kraft, sello, sticker", key:true },
  { n:"Legibilidad",              v:5, d:"Por reducción extrema, no por distancia" },
  { n:"Inteligibilidad",          v:4, d:"Que la “Ch” se lea como “Ch”" },
  { n:"Pregnancia",               v:5, d:"Reemplaza a la inversión publicitaria", key:true },
  { n:"Vocatividad",              v:3, d:"Voz baja: no hay góndola ni vía pública" },
  { n:"Singularidad",             v:5, d:"Sector saturado; el nombre ya ayuda" },
  { n:"Declinabilidad",           v:5, d:"Descriptor variable y paso a cafetería" }
];

/* ---------- 3. Jerarquía de soportes ----------
   Estimación del estudio, no medición de mercado.           */
const SOPORTES = [
  { n:"Avatar y feed",        v:100 },
  { n:"Sticker / faja",       v:92 },
  { n:"Caja y box",           v:80 },
  { n:"Bandeja mesa dulce",   v:58 },
  { n:"Tarjeta",              v:40 },
  { n:"Etiqueta obligatoria", v:34 },
  { n:"Local (a futuro)",     v:12 }
];

const LS_KEY = "chulin-auditoria-v1";

/* =========================================================
   Clasificación de marcas
   ========================================================= */
const CICLO = ["sin","alta","media","baja"];
let estado = {};
let primeraPintada = true;

function cargar(){
  try{ estado = JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
  catch(e){ estado = {}; }
}
function guardar(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(estado)); }catch(e){}
}
function iniciales(nombre){
  const limpio = nombre.replace(/[^\p{L}\p{N} ]/gu,"").trim().split(/\s+/);
  return (limpio[0][0] + (limpio[1] ? limpio[1][0] : "")).toUpperCase();
}

function pintarMarcas(){
  CICLO.forEach(k => { const z = document.getElementById("b-"+k); if(z) z.innerHTML = ""; });

  MARCAS.forEach((m, i) => {
    const nivel = estado[m.n] || "sin";
    const zona = document.getElementById("b-"+nivel);
    if(!zona) return;

    const el = document.createElement("button");
    el.className = "brand";
    el.type = "button";
    if(m.flag) el.dataset.flag = m.flag;
    if(primeraPintada) el.style.animationDelay = Math.min(i*12, 320) + "ms";
    else el.style.animation = "none";
    el.title = "Clic para cambiar de nivel";
    el.innerHTML =
      '<span class="mono">'+iniciales(m.n)+'</span>' +
      '<span class="nm">'+m.n+
        '<span class="or">'+m.o+(m.nota ? " · "+m.nota : "")+(m.flag==="contra" ? " · contraindicación" : "")+'</span>' +
      '</span>';

    el.addEventListener("click", () => {
      const actual = estado[m.n] || "sin";
      const siguiente = CICLO[(CICLO.indexOf(actual) + 1) % CICLO.length];
      if(siguiente === "sin") delete estado[m.n]; else estado[m.n] = siguiente;
      guardar(); pintarMarcas(); pintarGrafico();
    });

    zona.appendChild(el);
  });

  primeraPintada = false;

  CICLO.forEach(k => {
    const b = document.querySelector('.bucket[data-level="'+k+'"] .cnt');
    const z = document.getElementById("b-"+k);
    if(b && z) b.textContent = z.children.length;
  });
}

function conteos(){
  const c = { alta:0, media:0, baja:0 };
  MARCAS.forEach(m => { const n = estado[m.n]; if(c[n] !== undefined) c[n]++; });
  return c;
}

function pintarGrafico(){
  const cont = document.getElementById("barsQ");
  if(!cont) return;
  const c = conteos();
  const total = c.alta + c.media + c.baja;
  const max = Math.max(1, c.alta, c.media, c.baja);
  const filas = [["alta","Calidad alta"],["media","Calidad media"],["baja","Calidad baja"]];

  cont.innerHTML = filas.map(([k,label]) =>
    '<div class="bar-row" data-k="'+k+'">' +
      '<span class="lbl">'+label+'</span>' +
      '<span class="bar-track"><span class="bar-fill" style="--w:'+((c[k]/max)*100)+'%;width:'+((c[k]/max)*100)+'%"></span></span>' +
      '<span class="val">'+c[k]+'</span>' +
    '</div>'
  ).join("") +
  '<div class="bar-row" style="border-top:1px solid var(--rule);padding-top:11px;margin-top:4px">' +
    '<span class="lbl">Clasificadas</span>' +
    '<span class="bar-track"><span class="bar-fill" style="--w:'+((total/MARCAS.length)*100)+'%;width:'+((total/MARCAS.length)*100)+'%;background:var(--ink-faint)"></span></span>' +
    '<span class="val">'+total+"/"+MARCAS.length+'</span>' +
  '</div>';
}

/* =========================================================
   Gráficos estáticos
   ========================================================= */
function pintarSoportes(){
  const cont = document.getElementById("barsS");
  if(!cont) return;
  cont.innerHTML = SOPORTES.map(s =>
    '<div class="bar-row">' +
      '<span class="lbl">'+s.n+'</span>' +
      '<span class="bar-track"><span class="bar-fill" style="--w:'+s.v+'%"></span></span>' +
      '<span class="val" style="font-size:11px;color:var(--ink-faint)">'+(s.v>=85?"Muy alta":s.v>=55?"Alta":s.v>=30?"Media":"Baja")+'</span>' +
    '</div>'
  ).join("");
}

function pintarParams(){
  const cont = document.getElementById("params");
  if(!cont) return;
  cont.innerHTML = PARAMS.map((p,i) => {
    const dots = [1,2,3,4,5].map(n =>
      '<i class="'+(n<=p.v?"on":"")+'" style="transition-delay:'+((i%7)*45 + n*55)+'ms"></i>'
    ).join("");
    const etiqueta = p.v===5 ? "Alto" : p.v===4 ? "Medio-alto" : "Medio";
    return '<div class="param'+(p.key?" key":"")+'">' +
      '<span class="idx">'+String(i+1).padStart(2,"0")+'</span>' +
      '<span class="nm">'+p.n+'<em>'+p.d+'</em></span>' +
      '<span style="display:flex;align-items:center;gap:12px">' +
        '<span style="font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-faint);font-weight:600;min-width:72px;text-align:right">'+etiqueta+'</span>' +
        '<span class="dots">'+dots+'</span>' +
      '</span>' +
    '</div>';
  }).join("");
}

/* =========================================================
   Animaciones de entrada
   ========================================================= */
function animarNumero(el){
  if(el.dataset.done) return;
  el.dataset.done = "1";
  if(el.dataset.literal){ el.textContent = el.dataset.literal; return; }

  const fin = parseInt(el.dataset.count, 10);
  const pre = el.dataset.prefix || "";
  const suf = el.dataset.suffix || "";
  const sep = el.dataset.sep === "1";
  const dur = 1100, t0 = performance.now();

  function paso(t){
    const p = Math.min((t - t0) / dur, 1);
    const val = Math.round(fin * (1 - Math.pow(1 - p, 3)));
    el.textContent = pre + (sep ? val.toLocaleString("es-AR") : val) + suf;
    if(p < 1) requestAnimationFrame(paso);
  }
  requestAnimationFrame(paso);
}

function activar(slide){
  slide.classList.add("in");
  slide.querySelectorAll("[data-count]").forEach(animarNumero);

  const params = slide.querySelector("#params");
  if(params) setTimeout(() => params.classList.add("lit"), 260);

  if(slide.querySelector("#barsQ")) pintarGrafico();
}

/* =========================================================
   Navegación
   ========================================================= */
function init(){
  cargar();
  pintarMarcas();
  pintarSoportes();
  pintarParams();
  pintarGrafico();

  const deck = document.getElementById("deck");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const rail = document.getElementById("rail");
  const hudSec = document.getElementById("hudSec");
  const hudNum = document.getElementById("hudNum");

  slides.forEach((s,i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Ir a la lámina " + (i+1));
    b.addEventListener("click", () => s.scrollIntoView({behavior:"smooth"}));
    rail.appendChild(b);
  });
  const puntos = Array.from(rail.children);

  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if(!e.isIntersecting) return;
      activar(e.target);
      const i = slides.indexOf(e.target);
      puntos.forEach((p,j) => p.classList.toggle("on", j === i));
      hudSec.textContent = e.target.dataset.sec || "";
      hudNum.textContent = e.target.dataset.num || "";
    });
  }, { threshold:.45 });

  slides.forEach(s => io.observe(s));

  function ir(delta){
    const actual = slides.findIndex(s => {
      const r = s.getBoundingClientRect();
      return r.top >= -window.innerHeight*.5 && r.top < window.innerHeight*.5;
    });
    const destino = slides[Math.max(0, Math.min(slides.length-1, (actual<0?0:actual) + delta))];
    if(destino) destino.scrollIntoView({behavior:"smooth"});
  }

  document.addEventListener("keydown", ev => {
    if(ev.target.tagName === "INPUT" || ev.target.tagName === "TEXTAREA") return;
    if(["ArrowDown","PageDown"].includes(ev.key) || (ev.key === " " && !ev.shiftKey)){ ev.preventDefault(); ir(1); }
    else if(["ArrowUp","PageUp"].includes(ev.key) || (ev.key === " " && ev.shiftKey)){ ev.preventDefault(); ir(-1); }
    else if(ev.key === "Home"){ ev.preventDefault(); slides[0].scrollIntoView({behavior:"smooth"}); }
    else if(ev.key === "End"){ ev.preventDefault(); slides[slides.length-1].scrollIntoView({behavior:"smooth"}); }
  });

  // Herramientas
  const reset = document.getElementById("resetBtn");
  if(reset) reset.addEventListener("click", () => {
    estado = {}; guardar(); pintarMarcas(); pintarGrafico();
  });

  const exportar = document.getElementById("exportBtn");
  if(exportar) exportar.addEventListener("click", () => {
    const filas = MARCAS.map(m => ({
      marca: m.n, origen: m.o,
      calidad: estado[m.n] || "sin clasificar",
      contraindicacion: m.flag === "contra"
    }));
    const blob = new Blob([JSON.stringify({ proyecto:"Chulín · Auditoría de marca", fecha:new Date().toISOString().slice(0,10), marcas:filas }, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chulin-auditoria-calidad-grafica.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  const helpBtn = document.getElementById("helpBtn");
  const help = document.getElementById("help");
  if(helpBtn) helpBtn.addEventListener("click", () => { help.hidden = !help.hidden; });

  // Primera lámina visible de entrada
  if(slides[0]) activar(slides[0]);
}

document.addEventListener("DOMContentLoaded", init);
