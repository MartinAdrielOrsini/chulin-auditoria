/* =========================================================
   Chulín · Auditoría de marca — datos y comportamiento
   ========================================================= */

/* ---------- Marcas del sector ----------
   `s` es el slug: el archivo esperado es assets/logos/<s>.svg
   (y si no, .png). Mientras falte, la tarjeta muestra el
   monograma de iniciales.                                   */
const MARCAS = [
  // Nacionales · pastelería y panadería de autor
  { s:"betular",              n:"Betular Pâtisserie",      o:"AR" },
  { s:"arpegio",              n:"Arpegio Pastelería",      o:"AR", nota:"homóloga" },
  { s:"tini-migliore",        n:"Tini Migliore",           o:"AR", nota:"homóloga" },
  { s:"chalu",                n:"Chalu Pastelería y Café", o:"AR" },
  { s:"despierta-carola",     n:"Despierta Carola",        o:"AR" },
  { s:"cocu",                 n:"Cocu Boulangerie",        o:"AR" },
  { s:"ninina",               n:"Ninina",                  o:"AR" },
  { s:"atelier-fuerza",       n:"Atelier Fuerza",          o:"AR" },
  { s:"salvaje",              n:"Salvaje Bakery",          o:"AR" },
  { s:"le-ble",               n:"Le Blé",                  o:"AR" },
  { s:"nucha",                n:"Nucha",                   o:"AR" },
  { s:"pani",                 n:"Pani",                    o:"AR" },
  { s:"maru-botana",          n:"Maru Botana",             o:"AR" },
  { s:"mamuschka",            n:"Mamuschka",               o:"AR" },
  { s:"rapa-nui",             n:"Rapa Nui",                o:"AR" },
  { s:"havanna",              n:"Havanna",                 o:"AR" },
  { s:"las-violetas",         n:"Las Violetas",            o:"AR" },
  { s:"compania-chocolates",  n:"Compañía de Chocolates",  o:"AR" },

  // Nacionales · cadenas (contraindicación declarada)
  { s:"medialunas-del-abuelo",n:"Medialunas del Abuelo",   o:"AR", flag:"contra" },
  { s:"dulce-hora",           n:"Dulce Hora",              o:"AR", flag:"contra" },
  { s:"costumbres-argentinas",n:"Costumbres Argentinas",   o:"AR", flag:"contra" },
  { s:"bonafide",             n:"Bonafide",                o:"AR", flag:"contra" },

  // Internacionales
  { s:"laduree",              n:"Ladurée",                 o:"FR" },
  { s:"pierre-herme",         n:"Pierre Hermé",            o:"FR" },
  { s:"cedric-grolet",        n:"Cédric Grolet",           o:"FR" },
  { s:"angelina",             n:"Angelina",                o:"FR" },
  { s:"fauchon",              n:"Fauchon",                 o:"FR" },
  { s:"dominique-ansel",      n:"Dominique Ansel Bakery",  o:"US" },
  { s:"milk-bar",             n:"Milk Bar",                o:"US" },
  { s:"magnolia",             n:"Magnolia Bakery",         o:"US" },
  { s:"tartine",              n:"Tartine Bakery",          o:"US" },
  { s:"levain",               n:"Levain Bakery",           o:"US" },
  { s:"lune",                 n:"Lune Croissanterie",      o:"AU" },
  { s:"gails",                n:"Gail's Bakery",           o:"UK" },
  { s:"ottolenghi",           n:"Ottolenghi",              o:"UK" },
  { s:"princi",               n:"Princi",                  o:"IT" }
];

const PORSLUG = Object.fromEntries(MARCAS.map(m => [m.s, m]));

/* ---------- Ejemplos por lámina ----------
   Clasificación PRELIMINAR del estudio. Al cargar los logos
   se confirma o se corrige moviendo el slug de columna.      */
const TIPOLOGIAS = [
  { k:"Logotipo solo",            sub:"Claro, simple, reproducible",
    ej:["laduree","havanna","ottolenghi"] },
  { k:"Logotipo + monograma",     sub:"Firma completa y firma mínima",
    ej:["levain","princi","gails"], pick:true },
  { k:"Logotipo + símbolo figurativo", sub:"Carácter narrativo",
    ej:["rapa-nui","mamuschka","medialunas-del-abuelo"], alert:true }
];

const CROMATICO = [
  { k:"Pasteles",         sub:"Dulzura, infancia, celebración",
    sw:["#F3C9D4","#F7DCC4","#CFE0D8","#D9D2EA"],
    ej:["maru-botana","magnolia","despierta-carola"] },
  { k:"Cálidos saturados",sub:"Volumen, promoción, cadena",
    sw:["#C8312B","#E8A317","#7A4A1E","#2E6B35"],
    ej:["medialunas-del-abuelo","dulce-hora","bonafide"], alert:true },
  { k:"Neutros cálidos",  sub:"Materia, oficio, producto fino",
    sw:["#F2EBE1","#D7C3AE","#A5714F","#1C1713"],
    ej:["tartine","ottolenghi","atelier-fuerza"], pick:true }
];

const TIPO_MARCARIO = [
  { k:"Logotipo tipográfico retocado", sub:"Singularidad con reproducibilidad total",
    ej:["laduree","ottolenghi","tartine"], pick:true },
  { k:"Monograma de reducción",        sub:"Resuelve el avatar y el sticker",
    ej:["levain","princi","gails"], pick:true },
  { k:"Descriptor variable",           sub:"Separable, crece con el negocio",
    ej:["chalu","cocu","atelier-fuerza"] }
];

/* ---------- Usos clave: fotos de implantación ----------
   Archivos esperados en assets/usos/.                        */
const USOS = [
  { f:"01", t:"Avatar de Instagram",      d:"Círculo mínimo, el soporte más frecuente" },
  { f:"02", t:"Placa de feed",            d:"Marca sobre foto de producto" },
  { f:"03", t:"Sticker de cierre",        d:"Monocromo sobre caja kraft" },
  { f:"04", t:"Caja de torta",            d:"Faja o sticker, no caja impresa" },
  { f:"05", t:"Box de productos",         d:"Interior y tarjeta de agradecimiento" },
  { f:"06", t:"Bandeja de mesa dulce",    d:"Superficie amplia, exposición pública" },
  { f:"07", t:"Tarjeta y papelería",      d:"Una tinta, tirada corta" },
  { f:"08", t:"Etiqueta obligatoria",     d:"Convive con la marca" },
  { f:"09", t:"Marquesina y vidriera",    d:"Escenario cafetería, a futuro" }
];

/* ---------- Parámetros de rendimiento ---------- */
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
   Carga de imágenes con fallback en cascada
   svg → png → jpg → marcador de pendiente
   ========================================================= */
let faltantes = new Set();
let conLogo = new Set();

const MENORES = new Set(["de","del","la","las","el","los","y","and","the","&"]);
function iniciales(nombre){
  const p = nombre.replace(/[^\p{L}\p{N} ]/gu,"").trim().split(/\s+/)
                  .filter(w => !MENORES.has(w.toLowerCase()));
  if(p.length >= 2) return (p[0][0] + p[1][0]).toUpperCase();
  return p[0].slice(0,2).toUpperCase();
}

function logoHTML(slug, clase){
  const m = PORSLUG[slug];
  if(!m) return "";
  return '<span class="logo '+(clase||"")+'" data-slug="'+slug+'">' +
           '<img alt="Logotipo de '+m.n+'" src="assets/logos/'+slug+'.svg" ' +
             'data-step="0" data-slug="'+slug+'">' +
           '<span class="logo-falta"><b>'+iniciales(m.n)+'</b><i>falta logo</i></span>' +
         '</span>';
}

/* Cascada de extensiones; al agotarse, muestra el marcador. */
document.addEventListener("error", ev => {
  const img = ev.target;
  if(!(img instanceof HTMLImageElement) || !img.dataset.slug) return;
  const paso = parseInt(img.dataset.step || "0", 10);
  const exts = ["svg","png","jpg","webp"];
  if(paso + 1 < exts.length){
    img.dataset.step = paso + 1;
    img.src = "assets/logos/" + img.dataset.slug + "." + exts[paso+1];
  } else {
    img.closest(".logo")?.classList.add("sin-logo");
    faltantes.add(img.dataset.slug);
    actualizarContador();
  }
}, true);

function actualizarContador(){
  const el = document.getElementById("logoCount");
  if(!el) return;
  const total = MARCAS.length;
  el.textContent = conLogo.size + " de " + total + " logotipos cargados";
  el.classList.toggle("todo", conLogo.size === total);
}

/* Un logo que carga bien se cuenta una sola vez por slug */
document.addEventListener("load", ev => {
  const img = ev.target;
  if(!(img instanceof HTMLImageElement) || !img.dataset.slug) return;
  img.closest(".logo")?.classList.remove("sin-logo");
  conLogo.add(img.dataset.slug);
  faltantes.delete(img.dataset.slug);
  actualizarContador();
}, true);

/* =========================================================
   Clasificación de marcas
   ========================================================= */
const CICLO = ["sin","alta","media","baja"];
let estado = {};
let primeraPintada = true;

function cargar(){
  try{ estado = JSON.parse(localStorage.getItem(LS_KEY)) || {}; }catch(e){ estado = {}; }
}
function guardar(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(estado)); }catch(e){}
}

function pintarMarcas(){
  CICLO.forEach(k => { const z = document.getElementById("b-"+k); if(z) z.innerHTML = ""; });

  MARCAS.forEach((m, i) => {
    const nivel = estado[m.s] || "sin";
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
      logoHTML(m.s, "mini") +
      '<span class="nm">'+m.n+
        '<span class="or">'+m.o+(m.nota ? " · "+m.nota : "")+(m.flag==="contra" ? " · contraindicación" : "")+'</span>' +
      '</span>';

    el.addEventListener("click", () => {
      const actual = estado[m.s] || "sin";
      const sig = CICLO[(CICLO.indexOf(actual) + 1) % CICLO.length];
      if(sig === "sin") delete estado[m.s]; else estado[m.s] = sig;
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
  MARCAS.forEach(m => { const n = estado[m.s]; if(c[n] !== undefined) c[n]++; });
  return c;
}

function pintarGrafico(){
  const cont = document.getElementById("barsQ");
  if(!cont) return;
  const c = conteos();
  const total = c.alta + c.media + c.baja;
  const max = Math.max(1, c.alta, c.media, c.baja);
  const filas = [["alta","Calidad alta"],["media","Calidad media"],["baja","Calidad baja"]];

  cont.innerHTML = filas.map(([k,label]) => {
    const w = (c[k]/max)*100;
    return '<div class="bar-row" data-k="'+k+'">' +
      '<span class="lbl">'+label+'</span>' +
      '<span class="bar-track"><span class="bar-fill" style="--w:'+w+'%;width:'+w+'%"></span></span>' +
      '<span class="val">'+c[k]+'</span>' +
    '</div>';
  }).join("") +
  '<div class="bar-row" style="border-top:1px solid var(--rule);padding-top:11px;margin-top:4px">' +
    '<span class="lbl">Clasificadas</span>' +
    '<span class="bar-track"><span class="bar-fill" style="--w:'+((total/MARCAS.length)*100)+'%;width:'+((total/MARCAS.length)*100)+'%;background:var(--ink-faint)"></span></span>' +
    '<span class="val">'+total+"/"+MARCAS.length+'</span>' +
  '</div>';
}

/* =========================================================
   Láminas con ejemplos de marcas
   ========================================================= */
function tarjetaEjemplos(item){
  const logos = item.ej.map(s =>
    '<figure class="ejemplo">' + logoHTML(s) +
      '<figcaption>'+(PORSLUG[s] ? PORSLUG[s].n : s)+'</figcaption>' +
    '</figure>'
  ).join("");
  return '<div class="ejemplos">'+logos+'</div>';
}

function pintarSeccion(id, datos, extra){
  const cont = document.getElementById(id);
  if(!cont) return;
  cont.innerHTML = datos.map((d,i) => {
    const sw = d.sw ? '<div class="sw">'+d.sw.map(c=>'<i style="--c:'+c+'"></i>').join("")+'</div>' : "";
    const nota = d.pick ? '<p class="ex ok">Territorio propuesto para Chulín</p>'
               : d.alert ? '<p class="ex alert">Descartado para este caso</p>' : "";
    return '<article class="rv d'+(i+3)+(d.pick?" pick":"")+'">' +
      '<h3>'+d.k+'</h3>' +
      '<p class="sub">'+d.sub+'</p>' + sw +
      tarjetaEjemplos(d) +
      (extra && extra[i] ? '<ul>'+extra[i].map(t=>'<li>'+t+'</li>').join("")+'</ul>' : "") +
      nota +
    '</article>';
  }).join("");
}

function pintarUsos(){
  const cont = document.getElementById("usosGrid");
  if(!cont) return;
  cont.innerHTML = USOS.map((u,i) =>
    '<figure class="uso rv d'+Math.min(i+2,7)+'">' +
      '<span class="uso-img">' +
        '<img alt="'+u.t+'" src="assets/usos/'+u.f+'.jpg" data-uso="1" loading="lazy">' +
        '<span class="uso-falta"><b>'+u.f+'</b><i>pendiente</i></span>' +
      '</span>' +
      '<figcaption><b>'+u.t+'</b><span>'+u.d+'</span></figcaption>' +
    '</figure>'
  ).join("");
}

/* Fallback propio para las fotos de usos */
document.addEventListener("error", ev => {
  const img = ev.target;
  if(img instanceof HTMLImageElement && img.dataset.uso){
    img.closest(".uso-img")?.classList.add("sin-img");
  }
}, true);

/* =========================================================
   Gráficos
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
      '<span class="pv">' +
        '<span class="pvl">'+etiqueta+'</span>' +
        '<span class="dots">'+dots+'</span>' +
      '</span>' +
    '</div>';
  }).join("");
}

/* =========================================================
   Animaciones y navegación
   ========================================================= */
function animarNumero(el){
  if(el.dataset.done) return;
  el.dataset.done = "1";
  if(el.dataset.literal){ el.textContent = el.dataset.literal; return; }
  const fin = parseInt(el.dataset.count, 10);
  const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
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

function init(){
  cargar();
  pintarMarcas();
  pintarSeccion("tipologias", TIPOLOGIAS, [
    ["Único signo no opcional: toda institución necesita una forma de escribir su nombre.",
     "Máxima economía y máxima reproducibilidad.",
     "Límite: no resuelve el avatar circular ni el sticker chico."],
    ["El monograma cubre los formatos donde el nombre completo no entra.",
     "Secundario en jerarquía, <b>primario en frecuencia de uso</b>.",
     "Obliga a diseñarlo con el mismo cuidado que al logotipo."],
    ["Torta, cupcake, batidor, rodillo: el repertorio del sector.",
     "Describe la actividad y cede identificación propia al género.",
     "Además excluiría los productos salados de la oferta."]
  ]);
  pintarSeccion("cromatico", CROMATICO, [
    ["El código más usado y el más previsible del rubro.",
     "Buena empatía inmediata, <b>singularidad casi nula</b>.",
     "Contradice el precio: lo tierno se lee barato."],
    ["Territorio de la panificación masiva y la franquicia.",
     "Alta vocatividad, baja jerarquía percibida.",
     "Contraindicación declarada por la comitente."],
    ["Crudo, kraft, hueso, tostado, tinta.",
     "Excelente rendimiento a una tinta y sobre papel madera.",
     "Calidez sin azúcar: el registro adulto del rubro."]
  ]);
  pintarSeccion("tipomarcario", TIPO_MARCARIO, [
    ["Familia existente de calidad con ajustes de espaciado, proporción y remates.",
     "Decisión de autor sobre la tilde y el encuentro de la “Ch”.",
     "Singularidad suficiente con costo compatible."],
    ["El avatar circular y el sticker de cierre no admiten seis letras.",
     "Camino principal: la “Ch”. Alternativo: la tilde como signo.",
     "Descartados el ícono de torta y la mascota."],
    ["Arranca como “Chulín · Pastelería”.",
     "Separable y removible, no fundido al logotipo.",
     "Incorpora “café” cuando abra el local."]
  ]);
  pintarUsos();
  pintarSoportes();
  pintarParams();
  pintarGrafico();
  actualizarContador();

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

  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if(!e.isIntersecting) return;
      activar(e.target);
      const i = slides.indexOf(e.target);
      puntos.forEach((p,j) => p.classList.toggle("on", j === i));
      hudSec.textContent = e.target.dataset.sec || "";
      hudNum.textContent = e.target.dataset.num || "";
    });
  }, { threshold:.4 });
  slides.forEach(s => io.observe(s));

  function ir(delta){
    const actual = slides.findIndex(s => {
      const r = s.getBoundingClientRect();
      return r.top >= -window.innerHeight*.5 && r.top < window.innerHeight*.5;
    });
    const d = slides[Math.max(0, Math.min(slides.length-1, (actual<0?0:actual) + delta))];
    if(d) d.scrollIntoView({behavior:"smooth"});
  }

  document.addEventListener("keydown", ev => {
    if(["INPUT","TEXTAREA"].includes(ev.target.tagName)) return;
    if(["ArrowDown","PageDown"].includes(ev.key) || (ev.key === " " && !ev.shiftKey)){ ev.preventDefault(); ir(1); }
    else if(["ArrowUp","PageUp"].includes(ev.key) || (ev.key === " " && ev.shiftKey)){ ev.preventDefault(); ir(-1); }
    else if(ev.key === "Home"){ ev.preventDefault(); slides[0].scrollIntoView({behavior:"smooth"}); }
    else if(ev.key === "End"){ ev.preventDefault(); slides[slides.length-1].scrollIntoView({behavior:"smooth"}); }
  });

  document.getElementById("resetBtn")?.addEventListener("click", () => {
    estado = {}; guardar(); pintarMarcas(); pintarGrafico();
  });

  document.getElementById("exportBtn")?.addEventListener("click", () => {
    const filas = MARCAS.map(m => ({
      marca:m.n, slug:m.s, origen:m.o,
      calidad: estado[m.s] || "sin clasificar",
      contraindicacion: m.flag === "contra",
      logoCargado: !faltantes.has(m.s)
    }));
    const blob = new Blob([JSON.stringify({ proyecto:"Chulín · Auditoría de marca", fecha:new Date().toISOString().slice(0,10), marcas:filas }, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chulin-auditoria-calidad-grafica.json";
    a.click(); URL.revokeObjectURL(a.href);
  });

  const helpBtn = document.getElementById("helpBtn"), help = document.getElementById("help");
  helpBtn?.addEventListener("click", () => { help.hidden = !help.hidden; });

  if(slides[0]) activar(slides[0]);
}

document.addEventListener("DOMContentLoaded", init);
