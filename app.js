/* =========================================================
   Chulín · Auditoría de marca — datos y comportamiento
   ========================================================= */

/* ---------- Marcas del sector ----------
   `s` es el slug: el archivo esperado es assets/logos/<s>.svg
   (y si no, .png). Mientras falte, la tarjeta muestra el
   monograma de iniciales.                                   */
/* Tres grupos de comparación, con distinto valor argumental:
   `barrio`        = la competencia real de Chulín (1 o 2 locales).
   `nacional`      = escala mayor: hacia dónde podría crecer la marca.
   `internacional` = la vara gráfica del rubro, sin competir por público. */
const GRUPOS = {
  barrio:        { k:"Barrio",   t:"Pastelerías de barrio", d:"Uno o dos locales · competencia directa" },
  nacional:      { k:"Nacional", t:"Nacionales de escala",  d:"Marcas instaladas · horizonte de crecimiento" },
  internacional: { k:"Internac.", t:"Internacionales",     d:"Referencia de calidad gráfica del rubro" },
  contra:        { k:"Contra",   t:"Contraindicaciones",    d:"Lo que la clienta no quiere ser · se puntúan igual" }
};

const MARCAS = [
  // 15 · Pastelerías de barrio · uno o dos locales
  { s:"betular",          n:"Betular Pâtisserie",    o:"AR", g:"barrio" },
  { s:"despierta-carola", n:"Despiértate Carola",    o:"AR", g:"barrio", nota:"homóloga" },
  { s:"chalu",            n:"Chalu Pastelería",      o:"AR", g:"barrio", nota:"homóloga" },
  { s:"arpegio",          n:"Arpegio Pastelería",    o:"AR", g:"barrio", nota:"homóloga" },
  { s:"tallarica",        n:"Tallarica",             o:"AR", g:"barrio", nota:"homóloga" },
  { s:"demente",          n:"Demente Bakers' House", o:"AR", g:"barrio" },
  { s:"mada",             n:"Mada Patisserie",       o:"AR", g:"barrio", nota:"homóloga" },
  { s:"andys-bakeshop",   n:"Andy's Bake Shop",      o:"AR", g:"barrio", nota:"homóloga" },
  { s:"ophelia-cakes",    n:"Ophelia Cakes",         o:"AR", g:"barrio", nota:"homóloga" },
  { s:"merienda",         n:"Merienda",              o:"AR", g:"barrio" },
  { s:"felufa",           n:"Felufa",                o:"AR", g:"barrio", nota:"café de especialidad" },
  { s:"nemoral",          n:"Nemoral",               o:"AR", g:"barrio" },
  { s:"mutzi",            n:"Mutzi",                 o:"AR", g:"barrio", nota:"homóloga" },
  { s:"brooklyn-bakery",  n:"Brooklyn Bakery",       o:"AR", g:"barrio" },
  { s:"atelier-fuerza",   n:"Atelier Fuerza",        o:"AR", g:"barrio" },
  { s:"maru-botana",      n:"Maru Botana",           o:"AR", g:"barrio" },

  // 5 · Nacionales de mayor escala
  { s:"mamuschka",        n:"Mamuschka",             o:"AR", g:"nacional" },
  { s:"havanna",          n:"Havanna",               o:"AR", g:"nacional" },
  { s:"rapa-nui",         n:"Rapa Nui",              o:"AR", g:"nacional" },
  { s:"nucha",            n:"Nucha",                 o:"AR", g:"nacional" },
  { s:"ninina",           n:"Ninina",                o:"AR", g:"nacional" },

  // 10 · Internacionales
  { s:"laduree",          n:"Ladurée",               o:"FR", g:"internacional" },
  { s:"pierre-herme",     n:"Pierre Hermé",          o:"FR", g:"internacional" },
  { s:"cedric-grolet",    n:"Cédric Grolet",         o:"FR", g:"internacional" },
  { s:"angelina",         n:"Angelina",              o:"FR", g:"internacional" },
  { s:"magnolia",         n:"Magnolia Bakery",       o:"US", g:"internacional" },
  { s:"tartine",          n:"Tartine Bakery",        o:"US", g:"internacional" },
  { s:"levain",           n:"Levain Bakery",         o:"US", g:"internacional" },
  { s:"lune",             n:"Lune Croissanterie",    o:"AU", g:"internacional" },
  { s:"ottolenghi",       n:"Ottolenghi",            o:"UK", g:"internacional" },

  // 4 · Contraindicaciones declaradas por la clienta.
  // Se clasifican como cualquier otra: la calidad gráfica de una marca
  // es independiente de que sirva o no como referencia para este caso.
  { s:"medialunas-del-abuelo", n:"Medialunas del Abuelo", o:"AR", g:"contra", flag:"contra", nota:"franquicia" },
  { s:"dulce-hora",            n:"Dulce Hora",            o:"AR", g:"contra", flag:"contra", nota:"panadería de paso" },
  { s:"costumbres-argentinas", n:"Costumbres Argentinas", o:"AR", g:"contra", flag:"contra", nota:"cadena" },
  { s:"bonafide",              n:"Bonafide",              o:"AR", g:"contra", flag:"contra", nota:"café masivo" }
];

const PORSLUG = Object.fromEntries(MARCAS.map(m => [m.s, m]));

/* ---------- Ejemplos por lámina ----------
   Clasificación PRELIMINAR del estudio. Al cargar los logos
   se confirma o se corrige moviendo el slug de columna.      */
const TIPOLOGIAS = [
  { k:"Logotipo solo",        sub:"Un solo signo: el nombre dibujado",
    ej:["laduree","ottolenghi","rapa-nui"] },
  { k:"Logotipo + monograma", sub:"Firma completa y firma mínima",
    ej:["betular","bonafide","pierre-herme"], pick:true },
  { k:"Logotipo + símbolo",   sub:"Dos signos separables",
    ej:["cedric-grolet","magnolia","arpegio"] },
  { k:"Logosímbolo",          sub:"Nombre y símbolo fundidos en una pieza",
    ej:["maru-botana","brooklyn-bakery","dulce-hora"], alert:true }
];

/* ---------- Abanico cromático ----------
   El color de cada marca no es una decisión nuestra: se midió sobre el
   logotipo a color (tono dominante por área de los píxeles cromáticos).
   `h` es el matiz en grados; las acromáticas no tienen matiz y van
   aparte. El eje es el espectro completo, así los huecos del sector
   quedan a la vista.                                                   */
const ESPECTRO = [
  { s:"nucha",                 c:"#E21D1A", h:1,   sat:0.88 },
  { s:"medialunas-del-abuelo", c:"#703C31", h:10,  sat:0.56 },
  /* Medido da 10° (salmón), pero a esa saturación tan baja la marca lee
     rosa, no naranja. Corregido a criterio; el hex sigue siendo el real. */
  { s:"ophelia-cakes",         c:"#F6CAC1", h:335, sat:0.22 },
  { s:"despierta-carola",      c:"#A24D39", h:11,  sat:0.65 },
  { s:"arpegio",               c:"#462917", h:23,  sat:0.67 },
  { s:"felufa",                c:"#F77A26", h:24,  sat:0.85 },
  { s:"merienda",              c:"#B3913D", h:43,  sat:0.66 },
  { s:"laduree",               c:"#A59362", h:44,  sat:0.41 },
  { s:"tallarica",             c:"#EFD485", h:45,  sat:0.44 },
  { s:"havanna",               c:"#FDD10D", h:49,  sat:0.95 },
  { s:"magnolia",              c:"#A1C5BB", h:163, sat:0.18 },
  { s:"mutzi",                 c:"#30685B", h:166, sat:0.54 },
  { s:"angelina",              c:"#52B8A3", h:168, sat:0.55 },
  { s:"costumbres-argentinas", c:"#58A3D4", h:204, sat:0.58 },
  { s:"brooklyn-bakery",       c:"#2C4690", h:224, sat:0.69 },
  { s:"levain",                c:"#000197", h:240, sat:1.00 },
  { s:"rapa-nui",              c:"#342344", h:271, sat:0.49 },
  { s:"chalu",                 c:"#791E3D", h:340, sat:0.75 },
  { s:"maru-botana",           c:"#CC042E", h:347, sat:0.98 },
  { s:"bonafide",              c:"#E4012C", h:349, sat:1.00 },
  { s:"ottolenghi",            c:"#E4012C", h:349, sat:1.00 },
  { s:"mamuschka",             c:"#FF1730", h:354, sat:0.91 },
  { s:"andys-bakeshop",        c:"#E6121E", h:357, sat:0.92 },
  { s:"dulce-hora",            c:"#D2111A", h:357, sat:0.92 }
];

const ACROMATICAS = ["betular","cedric-grolet","pierre-herme","lune","ninina",
                     "tartine","mada","atelier-fuerza","demente"];

/* Fuera del eje: tiene tantos colores como letras, así que ningún
   matiz la representa. Queda anotada, no medida. */
const MULTICOLOR = ["nemoral"];

/* El eje no arranca en rojo: se gira el origen a los 6° para que la
   lámina abra en tierra y terracota y cierre con el amontonamiento
   rojo, que es el remate del argumento.                            */
const ORIGEN = 6;
const giro = h => ((h - ORIGEN + 360) % 360);

/* Tramos del espectro, en grados ya girados. Nombrarlos en palabras
   evita que la lámina dependa del matiz para poder leerse.        */
const TRAMOS = [
  { d:[0,26],    n:"Tierra y terracota" },
  { d:[26,56],   n:"Ámbar y dorado" },
  { d:[56,144],  n:"Verde amarillo" },
  { d:[144,179], n:"Verde y jade" },
  { d:[179,244], n:"Azul" },
  { d:[244,279], n:"Violeta" },
  { d:[279,324], n:"Magenta" },
  { d:[324,360], n:"Rosa y rojo" }
];





/* ---------- Referencias de estilo ----------
   No son del rubro necesariamente: se eligen por registro, no por
   categoría. `slug` usa el logotipo ya cargado; sin slug, se cita
   la marca por su nombre, compuesto con la tipografía del deck.   */
const REFERENCIAS = [
  { n:"Betular Pâtisserie", o:"Pastelería · AR", slug:"betular",
    si:"Una pastelería argentina sobria, en negro, con monograma que resuelve el formato chico. El registro adulto funciona en el rubro.",
    no:"La distancia de boutique de autor. Chulín es de barrio y eso no se disimula." },
  { n:"Felufa", o:"Café de especialidad · AR", slug:"felufa",
    si:"Una grotesca con oficio y nada más: sin símbolo, un color plano y el descriptor separado abajo. La estructura que necesita Chulín.",
    no:"El naranja saturado, que es el código del café de especialidad y no el del producto fino." },
  { n:"Magnolia Bakery", o:"Pastelería · US", slug:"magnolia",
    si:"Paleta pálida y apagada en un rubro que satura, y un monograma que funciona solo. Dulce sin ser infantil.",
    no:"El rulo vintage del monograma: ornamento que envejece con la moda que lo trajo." }
];

/* ---------- Usos clave: fotos de implantación ----------
   Archivos esperados en assets/usos/.                        */
const USOS = [
  { f:"01", t:"Avatar de Instagram",     d:"Cómo resuelve otra marca el círculo mínimo" },
  { f:"02", t:"Placa de feed",           d:"Firma sobre foto de producto" },
  { f:"03", t:"Sticker de cierre",       d:"Monocromo sobre caja kraft" },
  { f:"04", t:"Caja de torta",           d:"Faja o sticker aplicado, no caja impresa" },
  { f:"05", t:"Box de productos",        d:"Interior, tarjeta y disposición" },
  { f:"06", t:"Bandeja de mesa dulce",   d:"Marca vista en un evento real" },
  { f:"07", t:"Tarjeta y papelería",     d:"Una tinta, tirada corta" },
  { f:"08", t:"Etiqueta obligatoria",    d:"Rótulo legal y octógonos negros sobre el dorso" },
  { f:"09", t:"Marquesina y vidriera",   d:"Frente de local de una pastelería" }
];

/* ---------- Parámetros de rendimiento ----------
   `q` = qué es el parámetro, según Chaves y Belluccia.
   `p` = por qué ese grado en este caso concreto.          */
const PARAMS = [
  { n:"Calidad gráfica genérica", v:5,
    q:"Que el signo alcance las formas óptimas del lenguaje gráfico que adopta, y no sus versiones degradadas.",
    p:"Único parámetro sin ajuste al caso: siempre se exige el máximo. Y si el argumento de venta es la estética del producto, una marca pobre desmiente la promesa antes de que el cliente pruebe nada." },

  { n:"Ajuste tipológico", v:5,
    q:"Que el tipo de signo elegido —logotipo, símbolo, monograma— sea el que el caso necesita. El tipo es, per se, identificante.",
    p:"El avatar circular y el sticker de cierre no admiten seis letras. Errar el tipo deja los dos soportes más frecuentes sin resolver." },

  { n:"Corrección estilística", v:5, key:true,
    q:"Que el estilo inscriba a la entidad en su paradigma institucional y exprese su talante. La retórica es la voz del género.",
    p:"Parámetro dominante del caso: con un nombre opaco el estilo carga con toda la inscripción en el rubro, y además tiene que esquivar las tres contraindicaciones declaradas." },

  { n:"Compatibilidad semántica", v:3,
    q:"Que el signo no haga referencias explícitas a significados contradictorios con la identidad. Es la única condición semántica universal.",
    p:"El nombre es arbitrario, así que no hace falta que el signo aluda a nada: basta con que nada contradiga. Único cuidado: hay producto salado en la oferta." },

  { n:"Suficiencia", v:4,
    q:"Que los signos sean los necesarios y nada más que los necesarios. Denuncia el error por defecto y también el exceso.",
    p:"Hay que cubrir firma completa y firma mínima, pero el riesgo real del micro es sobreequiparse: símbolo, mascota, guarda y patrón producen ruido, no identidad." },

  { n:"Versatilidad", v:4,
    q:"Que el signo se adapte con naturalidad a todos los niveles de discurso de la entidad, sin versiones forzadas.",
    p:"Debe sostener desde una caja de cumpleaños infantil hasta una mesa dulce de casamiento. Alto, pero no extremo: el discurso de Chulín es bastante uniforme." },

  { n:"Vigencia", v:5,
    q:"Que el lenguaje con que está construido el signo siga vigente durante toda la vida útil de la organización.",
    p:"Hay un cambio de carrera apostado acá. Y el código pastel-manuscrita está en tendencia, que es justamente lo que lo vuelve perecedero." },

  { n:"Reproducibilidad", v:5, key:true,
    q:"Que el signo resista todos los soportes materiales que el caso exige, sin aplicaciones imperfectas.",
    p:"El condicionante duro. Con presupuesto acotado la primera tanda es sello, sticker y faja: tiene que rendir a una tinta sobre papel madera antes que a todo color." },

  { n:"Legibilidad", v:5,
    q:"Que los rasgos esenciales del signo se reconozcan en las condiciones reales de lectura: tamaño, distancia, luz, movimiento.",
    p:"Alta no por lectura distante —no hay vía pública— sino por reducción extrema: el avatar y el sticker son la condición de lectura cotidiana." },

  { n:"Inteligibilidad", v:4,
    q:"Que el sentido del signo se decodifique sin duda ni confusión. Es enemiga del “¿qué me estarán queriendo decir?”.",
    p:"Si el monograma sale por la “Ch”, que se lea como “Ch” y no como una forma ambigua. Si sale por la tilde, que no parezca un error de impresión." },

  { n:"Pregnancia", v:5, key:true,
    q:"La capacidad de una forma de grabarse en la memoria. Depende de la cohesión interna y de la evidencia de su lógica compositiva.",
    p:"Sin presupuesto de pauta, la implantación depende del boca en boca y de la repetición sobre el packaging. La pregnancia hace el trabajo que no hará la inversión publicitaria." },

  { n:"Vocatividad", v:3,
    q:"La capacidad del signo para atraer la mirada. No confundir con pregnancia: un signo puede ser muy recordable y nada llamativo.",
    p:"No hay góndola ni vía pública, y la identidad pide voz baja. Donde sí debe hacerse ver —la mesa dulce— se resuelve por tamaño y repetición en el soporte, no por estridencia." },

  { n:"Singularidad", v:4,
    q:"El grado en que el signo distingue a su dueño de los demás. Tiene límite inferior y también superior: singularizar de más desidentifica.",
    p:"Media alta, no máxima: la singularidad ya la aporta el nombre. “Chulín” es una palabra infrecuente y no se confunde con ninguna del rubro, así que el signo no tiene que buscar distinción por su cuenta. Le alcanza con no parecerse a las pastelerías de barrio que comparten su mismo código, y eso se resuelve con sobriedad, no con un gesto raro." },

  { n:"Declinabilidad", v:5,
    q:"Que el signo aporte elementos para codificar otros mensajes y crear sistema. Carece de límite superior.",
    p:"Descriptor variable, cajas y bandejas de distintos formatos, boxes de composición variable y paso futuro a cafetería: todo pide que el signo dé de sí sin romperse." }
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
           '<img alt="Logotipo de '+m.n+'" src="assets/logos/'+slug+'.png" ' +
             'draggable="false" data-step="0" data-slug="'+slug+'">' +
           '<span class="logo-falta"><b>'+iniciales(m.n)+'</b><i>falta logo</i></span>' +
         '</span>';
}

/* Versión a color, solo para el abanico cromático: el resto de la
   presentación usa la monocroma, que compara formas y no colores.
   Si falta el archivo a color, cae en la monocroma de siempre. */
function logoColorHTML(slug){
  const m = PORSLUG[slug];
  if(!m) return "";
  return '<span class="logo mini" data-slug="'+slug+'">' +
           '<img alt="Logotipo de '+m.n+'" src="assets/logos/color/'+slug+'.png" ' +
             'draggable="false" onerror="this.onerror=null;this.src=\'assets/logos/'+slug+'.png\'">' +
         '</span>';
}

/* Cascada de extensiones; al agotarse, muestra el marcador. */
document.addEventListener("error", ev => {
  const img = ev.target;
  if(!(img instanceof HTMLImageElement) || !img.dataset.slug) return;
  const paso = parseInt(img.dataset.step || "0", 10);
  const exts = ["png","svg","jpg","webp"];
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
  const faltan = total - conLogo.size;
  el.textContent = faltan === 0 ? total + " marcas" : total + " marcas · faltan " + faltan + " logos";
  el.classList.toggle("todo", faltan === 0);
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
/* Cinco escalones más el pool. El orden es también el del clic:
   sin → muy alta → alta → media → baja → muy baja → sin. */
const CICLO = ["sin","muy-alta","alta","media","baja","muy-baja"];
const NIVELES = [
  ["muy-alta", "Muy alta"],
  ["alta",     "Alta"],
  ["media",    "Media"],
  ["baja",     "Baja"],
  ["muy-baja", "Muy baja"]
];
/* Clasificación del estudio: es el estado con el que abre la lámina.
   Se puede seguir moviendo todo; lo que mueva cada uno queda guardado
   en su navegador, y "Volver al orden del estudio" regresa acá.      */
const PREASIGNADO = {
  "betular":"muy-alta", "mamuschka":"muy-alta", "cedric-grolet":"muy-alta",
  "magnolia":"muy-alta", "costumbres-argentinas":"muy-alta",

  "ophelia-cakes":"alta", "atelier-fuerza":"alta", "nucha":"alta",
  "ninina":"alta", "laduree":"alta", "pierre-herme":"alta",

  "chalu":"media", "arpegio":"media", "mada":"media", "andys-bakeshop":"media",
  "merienda":"media", "mutzi":"media", "brooklyn-bakery":"media",
  "rapa-nui":"media", "tartine":"media", "levain":"media", "lune":"media",
  "bonafide":"media",

  "demente":"baja", "nemoral":"baja", "maru-botana":"baja",
  "havanna":"baja", "ottolenghi":"baja",

  "despierta-carola":"muy-baja", "tallarica":"muy-baja", "angelina":"muy-baja",
  "medialunas-del-abuelo":"muy-baja", "dulce-hora":"muy-baja"
};

let estado = {};
let primeraPintada = true;

function cargar(){
  try{
    const guardado = localStorage.getItem(LS_KEY);
    estado = guardado ? (JSON.parse(guardado) || {}) : Object.assign({}, PREASIGNADO);
  }catch(e){ estado = Object.assign({}, PREASIGNADO); }
}
function guardar(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(estado)); }catch(e){}
}

function contarTiers(){
  CICLO.forEach(k => {
    const b = document.querySelector('[data-level="'+k+'"] .cnt');
    const z = document.getElementById("b-"+k);
    if(b && z) b.textContent = z.children.length;
  });
}

function pintarMarcas(){
  CICLO.forEach(k => { const z = document.getElementById("b-"+k); if(z) z.innerHTML = ""; });

  MARCAS.forEach((m, i) => {
    const nivel = estado[m.s] || "sin";
    const zona = document.getElementById("b-"+nivel);
    if(!zona) return;

    const el = document.createElement("div");
    el.className = "tile";
    el.tabIndex = 0;
    el.dataset.slug = m.s;
    if(m.flag) el.dataset.flag = m.flag;
    if(m.g) el.dataset.grupo = m.g;
    /* Las homólogas se marcan aparte: son contra quiénes se mide de
       verdad la singularidad, y conviene verlas de un golpe. */
    if(m.nota === "homóloga") el.dataset.homologa = "1";
    if(primeraPintada) el.style.animationDelay = Math.min(i*14, 360) + "ms";
    else el.style.animation = "none";
    el.title = m.n + " · " + m.o + (m.nota ? " · " + m.nota : "") +
               "\nArrastrala a un nivel, o hacele clic para bajar un escalón.";
    el.innerHTML =
      logoHTML(m.s, "mini") +
      '<span class="tn">'+m.n+'</span>' +
      '<span class="tg" aria-hidden="true"></span>';

    zona.appendChild(el);
  });

  primeraPintada = false;
  contarTiers();
}

/* ---------- Mover una marca de nivel ---------- */
function moverA(slug, nivel){
  if(nivel === "sin") delete estado[slug]; else estado[slug] = nivel;
  guardar(); pintarMarcas(); pintarGrafico();
}

/* ---------- Arrastrar con puntero (mouse, lápiz y touch) ----------
   No usamos la API de drag & drop del navegador: con pointer events
   el mismo código sirve en escritorio y en pantalla táctil, y el
   fantasma que sigue al dedo se dibuja como queremos.              */
const UMBRAL = 5;   // px antes de considerar que es un arrastre y no un clic

function iniciarArrastre(){
  const tiers = document.getElementById("tiers");
  if(!tiers) return;

  let activo = null;

  /* Red de seguridad: si por lo que sea quedó un fantasma suelto
     (el navegador se llevó el pointerup, por ejemplo), lo barremos
     antes de empezar el siguiente arrastre. */
  function barrerFantasmas(){
    document.querySelectorAll(".tile.fantasma").forEach(f => f.remove());
    document.querySelectorAll(".tier.recibiendo").forEach(t => t.classList.remove("recibiendo"));
    document.querySelectorAll(".tile.origen").forEach(t => t.classList.remove("origen"));
    document.body.classList.remove("arrastrando");
  }

  function terminar(a){
    a.tile.classList.remove("origen");
    a.fantasma?.remove();
    a.zona?.classList.remove("recibiendo");
    document.body.classList.remove("arrastrando");
    try{ a.tile.releasePointerCapture(a.id); }catch(e){}
  }

  tiers.addEventListener("pointerdown", ev => {
    const tile = ev.target.closest(".tile");
    if(!tile || ev.button === 2) return;
    if(activo){ terminar(activo); activo = null; }
    barrerFantasmas();
    ev.preventDefault();
    const r = tile.getBoundingClientRect();
    activo = {
      tile, slug: tile.dataset.slug, id: ev.pointerId,
      x0: ev.clientX, y0: ev.clientY,
      dx: ev.clientX - r.left, dy: ev.clientY - r.top,
      w: r.width, h: r.height,
      arrastrando: false, fantasma: null, zona: null
    };
    try{ tile.setPointerCapture(ev.pointerId); }catch(e){}
  });

  /* move y up van en window, no en #tiers: si el puntero sale de la
     lámina o el navegador retira la captura, el arrastre igual cierra. */
  window.addEventListener("pointermove", ev => {
    if(!activo || ev.pointerId !== activo.id) return;

    if(!activo.arrastrando){
      if(Math.hypot(ev.clientX - activo.x0, ev.clientY - activo.y0) < UMBRAL) return;
      activo.arrastrando = true;
      const f = activo.tile.cloneNode(true);
      f.className = "tile fantasma";
      f.style.width = activo.w + "px";
      f.style.height = activo.h + "px";
      document.body.appendChild(f);
      activo.fantasma = f;
      activo.tile.classList.add("origen");
      document.body.classList.add("arrastrando");
    }

    activo.fantasma.style.transform =
      "translate(" + (ev.clientX - activo.dx) + "px," + (ev.clientY - activo.dy) + "px)";

    activo.fantasma.style.visibility = "hidden";
    const bajo = document.elementFromPoint(ev.clientX, ev.clientY);
    activo.fantasma.style.visibility = "";
    const zona = bajo && bajo.closest(".tier");
    if(zona !== activo.zona){
      activo.zona?.classList.remove("recibiendo");
      zona?.classList.add("recibiendo");
      activo.zona = zona;
    }
  });

  function soltar(ev){
    if(!activo || (ev && ev.pointerId !== undefined && ev.pointerId !== activo.id)) return;
    const a = activo; activo = null;
    terminar(a);

    if(!a.arrastrando){
      // Fue un clic: baja un escalón y vuelve a empezar.
      const actual = estado[a.slug] || "sin";
      moverA(a.slug, CICLO[(CICLO.indexOf(actual) + 1) % CICLO.length]);
      return;
    }
    const destino = a.zona && a.zona.dataset.level;
    if(destino && destino !== (estado[a.slug] || "sin")) moverA(a.slug, destino);
  }

  window.addEventListener("pointerup", soltar);
  window.addEventListener("pointercancel", soltar);
  /* Si el navegador arranca un arrastre nativo (la imagen del logo) o
     retira la captura, cerramos igual para no dejar el fantasma colgado. */
  window.addEventListener("dragstart", ev => { ev.preventDefault(); if(activo) soltar(ev); });
  window.addEventListener("blur", () => { if(activo) soltar(null); });
  tiers.addEventListener("lostpointercapture", ev => { if(activo && ev.pointerId === activo.id) soltar(ev); });

  /* Teclado: 1 alta, 2 media, 3 baja, 0 sin clasificar. */
  tiers.addEventListener("keydown", ev => {
    const tile = ev.target.closest(".tile");
    if(!tile) return;
    const mapa = { "1":"muy-alta", "2":"alta", "3":"media", "4":"baja", "5":"muy-baja", "0":"sin" };
    if(mapa[ev.key]){ ev.preventDefault(); moverA(tile.dataset.slug, mapa[ev.key]); }
    else if(ev.key === "Enter" || ev.key === " "){
      ev.preventDefault();
      const actual = estado[tile.dataset.slug] || "sin";
      moverA(tile.dataset.slug, CICLO[(CICLO.indexOf(actual) + 1) % CICLO.length]);
    }
  });
}

function conteos(){
  const c = {};
  NIVELES.forEach(([k]) => c[k] = 0);
  MARCAS.forEach(m => { const n = estado[m.s]; if(c[n] !== undefined) c[n]++; });
  return c;
}

function pintarGrafico(){
  const cont = document.getElementById("barsQ");
  if(!cont) return;
  const c = conteos();
  const vals = NIVELES.map(([k]) => c[k]);
  const total = vals.reduce((a,b) => a+b, 0);
  const max = Math.max(1, ...vals);
  const filas = NIVELES.map(([k,label]) => [k, "Calidad " + label.toLowerCase()]);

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

/* ---------- Abanico cromático ----------
   Eje x = matiz, 0 a 360. Las fichas se apilan hacia arriba cuando
   caen en el mismo tramo, así la altura de cada grupo es la cantidad
   de marcas y los huecos del espectro quedan vacíos de verdad.     */
function pintarAbanico(){
  const cont = document.getElementById("abanico");
  if(!cont) return;

  /* Enjambre: la posición manda, pero si dos marcas comparten matiz la
     segunda sube de fila; agotadas las filas, corre apenas a la derecha.
     El corrimiento es de un ancho de ficha, así un amontonamiento se ve
     como lo que es —una mancha densa— sin falsear el tramo.            */
  const PASO  = 3.4;          // ancho de ficha, en % del eje
  const FILAS = 4;            // pila máxima antes de correr al costado
  const filas = new Array(FILAS).fill(-Infinity);

  const fichas = ESPECTRO.map(m => ({ ...m, r: giro(m.h) }))
    .sort((a,b) => a.r - b.r)
    .map(m => {
      let x = (m.r / 360) * 100;
      let f = filas.findIndex(ult => x - ult >= PASO);
      if(f === -1){
        f = filas.indexOf(Math.min(...filas));
        x = filas[f] + PASO;
      }
      filas[f] = x;
      return { ...m, x, f };
    });
  const altura = Math.max(...fichas.map(f => f.f)) + 1;

  const tramos = TRAMOS.map(t => {
    const n = fichas.filter(m => m.r >= t.d[0] && m.r < t.d[1]).length;
    const ini = (t.d[0]/360)*100, fin = (t.d[1]/360)*100;
    return '<div class="tramo'+(n ? "" : " vacio")+'" style="left:'+ini+'%;width:'+(fin-ini)+'%">' +
             '<b>'+t.n+'</b><i>'+(n ? n + (n===1?" marca":" marcas") : "sin ocupar")+'</i>' +
           '</div>';
  }).join("");

  /* La barra del espectro se dibuja desde el mismo origen girado,
     si no el color de fondo no coincidiría con la posición. */
  const paradas = [];
  for(let i = 0; i <= 24; i++){
    paradas.push("hsl(" + ((ORIGEN + i*15) % 360) + " 85% 55%) " + (i/24*100).toFixed(2) + "%");
  }

  cont.innerHTML =
    '<div class="aban-pista" style="--filas:'+altura+'">' +
      fichas.map(m => {
        const org = m.x < 12 ? "left bottom" : m.x > 88 ? "right bottom" : "center bottom";
        return '<div class="aban-ficha zoomable" style="left:'+m.x+'%;--fila:'+m.f+';--c:'+m.c+';--org:'+org+'">' +
          logoColorHTML(m.s) +
          '<span class="aban-nombre">'+(PORSLUG[m.s]?.n || m.s)+'</span>' +
          '<span class="aban-gota"></span>' +
        '</div>';
      }).join("") +
    '</div>' +
    '<div class="aban-espectro" aria-hidden="true" style="background:linear-gradient(to right,'+paradas.join(",")+')"></div>' +
    '<div class="aban-tramos">'+tramos+'</div>';

  const chip = (s, i, total, color) =>
    '<span class="acrom-chip zoomable" style="--org:' +
      (i < 2 ? "left bottom" : i > total - 3 ? "right bottom" : "center bottom") + '">' +
      (color ? logoColorHTML(s) : logoHTML(s, "mini")) +
      '<span class="aban-nombre">'+(PORSLUG[s]?.n || s)+'</span>' +
    '</span>';

  const ac = document.getElementById("acromaticas");
  if(ac) ac.innerHTML = ACROMATICAS.map((s,i) => chip(s, i, ACROMATICAS.length)).join("");

  /* Acá sí va la versión a color: el dato es justamente que tiene muchos. */
  const mc = document.getElementById("multicolor");
  if(mc) mc.innerHTML = MULTICOLOR.map(s => chip(s, 0, 1, true)).join("");

  const n = document.getElementById("acromCount");
  if(n) n.textContent = ACROMATICAS.length;
}

function pintarReferencias(){
  const cont = document.getElementById("referencias");
  if(!cont) return;
  cont.innerHTML = REFERENCIAS.map((r,i) =>
    '<article class="ref rv d'+(i+3)+'">' +
      (r.slug
        ? logoHTML(r.slug, "mini")
        /* La cita se compone en el registro de la referencia: serif o
           grotesca. Si no, la plaquita contradice lo que dice el texto. */
        : '<span class="ref-nombre '+(r.voz||"serif")+'"><b>'+r.n+'</b>' +
          '<i>logotipo no incluido</i></span>') +
      '<h3>'+r.n+'</h3>' +
      '<p class="sub">'+r.o+'</p>' +
      '<p class="ref-si"><em>Qué tomamos</em>'+r.si+'</p>' +
      '<p class="ref-no"><em>Qué dejamos</em>'+r.no+'</p>' +
    '</article>').join("");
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
  [["paramsA",0,7],["paramsB",7,14]].forEach(([id, desde, hasta]) => {
    const cont = document.getElementById(id);
    if(!cont) return;
    cont.innerHTML = PARAMS.slice(desde, hasta).map((p, j) => {
      const i = desde + j;
      const dots = [1,2,3,4,5].map(n =>
        '<i class="'+(n<=p.v?"on":"")+'" style="transition-delay:'+(j*70 + n*55)+'ms"></i>'
      ).join("");
      const etiqueta = p.v===5 ? "Alto" : p.v===4 ? "Medio-alto" : "Medio";
      return '<div class="param'+(p.key?" key":"")+'">' +
        '<span class="idx">'+String(i+1).padStart(2,"0")+'</span>' +
        '<span class="pnm">'+p.n+
          '<span class="pv"><span class="pvl">'+etiqueta+'</span><span class="dots">'+dots+'</span></span>' +
        '</span>' +
        '<span class="pq"><em>Qué es</em>'+p.q+'</span>' +
        '<span class="pp"><em>Por qué acá</em>'+p.p+'</span>' +
      '</div>';
    }).join("");
  });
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
  slide.querySelectorAll(".params").forEach(p => setTimeout(() => p.classList.add("lit"), 260));
  if(slide.querySelector("#barsQ")) pintarGrafico();
}

function init(){
  cargar();
  pintarMarcas();
  iniciarArrastre();
  pintarSeccion("tipologias", TIPOLOGIAS, [
    ["Único signo no opcional: toda institución necesita una forma de escribir su nombre.",
     "Máxima economía y máxima reproducibilidad.",
     "Límite: no resuelve el avatar circular ni el sticker chico."],
    ["El monograma cubre los formatos donde el nombre completo no entra.",
     "Secundario en jerarquía, <b>primario en frecuencia de uso</b>.",
     "Obliga a diseñarlo con el mismo cuidado que al logotipo."],
    ["Dos signos que funcionan juntos pero también por separado.",
     "El símbolo gana autonomía con los años; antes de eso, siempre acompañado.",
     "Más piezas que mantener coherentes y más tiempo hasta que rinda."],
    ["Nombre y símbolo fundidos: no se pueden usar por separado.",
     "Buena presencia en una pieza, rígido en todas las demás.",
     "Es la forma del sello y del escudo, el gesto que lee a franquicia."]
  ]);
  pintarAbanico();
  pintarReferencias();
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
    estado = Object.assign({}, PREASIGNADO); guardar(); pintarMarcas(); pintarGrafico();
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
