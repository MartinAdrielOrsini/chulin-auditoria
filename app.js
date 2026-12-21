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
  internacional: { k:"Interna­cional", t:"Internacionales",  d:"Referencia de calidad gráfica del rubro" }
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
  { s:"dominique-ansel",  n:"Dominique Ansel",       o:"US", g:"internacional" },
  { s:"magnolia",         n:"Magnolia Bakery",       o:"US", g:"internacional" },
  { s:"tartine",          n:"Tartine Bakery",        o:"US", g:"internacional" },
  { s:"levain",           n:"Levain Bakery",         o:"US", g:"internacional" },
  { s:"lune",             n:"Lune Croissanterie",    o:"AU", g:"internacional" },
  { s:"ottolenghi",       n:"Ottolenghi",            o:"UK", g:"internacional" }
];

/* Fuera de los tres grupos y fuera de la clasificación: las cadenas que
   la clienta nombró como contraindicación. No se puntúan ni se cuentan;
   están para marcar el borde del territorio. */
const CONTRA = [
  { s:"medialunas-del-abuelo", n:"Medialunas del Abuelo", o:"AR", flag:"contra",
    por:"Franquicia · precio y volumen" },
  { s:"dulce-hora",            n:"Dulce Hora",            o:"AR", flag:"contra",
    por:"Panadería de paso, no pastelería" },
  { s:"costumbres-argentinas", n:"Costumbres Argentinas", o:"AR", flag:"contra",
    por:"Nostalgia genérica, marca de cadena" },
  { s:"bonafide",              n:"Bonafide",              o:"AR", flag:"contra",
    por:"Café masivo, dulce como accesorio" }
];

const PORSLUG = Object.fromEntries(MARCAS.concat(CONTRA).map(m => [m.s, m]));

/* ---------- Ejemplos por lámina ----------
   Clasificación PRELIMINAR del estudio. Al cargar los logos
   se confirma o se corrige moviendo el slug de columna.      */
const TIPOLOGIAS = [
  { k:"Logotipo solo",            sub:"Claro, simple, reproducible",
    ej:["laduree","havanna","ottolenghi"] },
  { k:"Logotipo + monograma",     sub:"Firma completa y firma mínima",
    ej:["demente","levain","tallarica"], pick:true },
  { k:"Logotipo + símbolo figurativo", sub:"Carácter narrativo",
    ej:["rapa-nui","mamuschka","nucha"], alert:true }
];

const CROMATICO = [
  { k:"Pasteles",         sub:"Dulzura, infancia, celebración",
    sw:["#F3C9D4","#F7DCC4","#CFE0D8","#D9D2EA"],
    ej:["maru-botana","magnolia","despierta-carola"] },
  { k:"Cálidos saturados",sub:"Volumen, promoción, escala",
    sw:["#C8312B","#E8A317","#7A4A1E","#2E6B35"],
    ej:["havanna","rapa-nui","mamuschka"], alert:true },
  { k:"Neutros cálidos",  sub:"Materia, oficio, producto fino",
    sw:["#F2EBE1","#D7C3AE","#A5714F","#1C1713"],
    ej:["tartine","ottolenghi","atelier-fuerza"], pick:true }
];

const TIPO_MARCARIO = [
  { k:"Logotipo tipográfico retocado", sub:"Singularidad con reproducibilidad total",
    ej:["laduree","ottolenghi","tartine"], pick:true },
  { k:"Monograma de reducción",        sub:"Resuelve el avatar y el sticker",
    ej:["demente","levain","cedric-grolet"], pick:true },
  { k:"Descriptor variable",           sub:"Separable, crece con el negocio",
    ej:["chalu","atelier-fuerza","merienda"] }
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
  { f:"08", t:"Etiqueta obligatoria",    d:"Datos legales conviviendo con la marca" },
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

  { n:"Singularidad", v:5,
    q:"El grado en que el signo distingue a su dueño de los demás. Tiene límite inferior y también superior: singularizar de más desidentifica.",
    p:"Sector saturado y en tendencia, con homólogas directas identificadas. Matiz: el nombre ya aporta singularidad denominativa, así que el signo no necesita gritar para ser distinto." },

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
    if(m.g) el.dataset.grupo = m.g;
    if(primeraPintada) el.style.animationDelay = Math.min(i*12, 320) + "ms";
    else el.style.animation = "none";
    el.title = "Clic para cambiar de nivel";
    el.innerHTML =
      logoHTML(m.s, "mini") +
      '<span class="nm">'+m.n+
        '<span class="or">'+m.o+(m.nota ? " · "+m.nota : "")+(m.flag==="contra" ? " · contraindicación" : "")+'</span>' +
      '</span>' +
      '<span class="gr">'+(GRUPOS[m.g] ? GRUPOS[m.g].k : "")+'</span>';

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

/* Las contraindicaciones no se clasifican: se muestran y se leen. */
function pintarContra(){
  const cont = document.getElementById("contraRow");
  if(!cont) return;
  cont.innerHTML = CONTRA.map(m =>
    '<div class="contra-card">' +
      logoHTML(m.s) +
      '<span class="cn">'+m.n+'<span class="cp">'+m.por+'</span></span>' +
    '</div>'
  ).join("");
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
  pintarContra();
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
