import { useState, useEffect, useRef } from "react";

const CHAPTERS = [
  { id: 0, part: "Introducción", title: "Por qué este libro existe", content: `Este libro existe porque hay personas que pasan años pensando en emprender. Leen libros. Hacen cursos. Siguen cuentas de negocios. Guardan ideas en el celular. Y nunca empiezan.\n\nNo porque les falte talento. No porque no tengan buenas ideas. Sino porque nadie les mostró un camino claro, simple y real para pasar del pensamiento a la acción.\n\nLo que vas a encontrar en estas páginas no es teoría. Es el mismo sistema que uso para detectar oportunidades, crear productos que venden y validarlos con contenido real.\n\nEl camino más corto entre donde estás y donde querés estar no es el más complicado. Es el más claro. Simple. Directo. Sin humo.\n\nEl único requisito es que dejes de mirar y empieces a construir.` },
  { id: 1, part: "Parte I — La Base Mental", title: "Tu cabeza es el primer negocio", content: `Antes de hablar de productos, precios o redes sociales, hay algo que necesita estar en su lugar. Podés tener la mejor receta del mundo, el packaging más cuidado, la estrategia más clara. Y si en tu cabeza hay una voz que repite "esto no va a funcionar"... esa voz va a ganar.\n\nCuando empezamos a pensar en vender, aparece la cascada. ¿Y si no vendo nada? ¿Y si la gente no lo compra? ¿Y si alguien dice que es caro? ¿Y si me critican?\n\nEsa cascada es la que paraliza a la mayoría. No la falta de talento. No la competencia. El miedo al fracaso frena más sueños que cualquier obstáculo real.\n\nEn vez de preguntarte ¿y si me va mal?, preguntate: ¿Y si me va bien? ¿Y si vendo todo el primer fin de semana? ¿Y si mis clientes quedan encantados y te recomiendan?\n\nSiente diferente, ¿no? El "y si me va mal" te inmoviliza. El "y si me va bien" te mueve. Y en el movimiento está todo.` },
  { id: 2, part: "Parte I — La Base Mental", title: "Cómo decide realmente un cliente", content: `Creemos que la gente compra con la razón. Pero la realidad es que compran con las emociones y justifican con la razón después.\n\nCuando alguien ve tus Cookie Fries, lo primero que piensa no es ¿cuántas calorías tiene? Lo primero que piensa es ¡qué lindo!, ¡qué original!, ¡quiero uno! Y después, si el precio les parece razonable, lo compran.\n\nEsto cambia todo en cómo vas a presentar, fotografiar y describir tu producto.\n\nNo vendés galletas. Vendés una experiencia. Vendés la sensación de probar algo diferente. Vendés el momento de sorpresa cuando alguien lo ve por primera vez. Vendés la foto que van a sacar antes de comerlo.\n\nTu trabajo no es convencer a nadie. Es hacer visible lo que ya desean.` },
  { id: 3, part: "Parte I — La Base Mental", title: "El valor percibido lo cambia todo", content: `Dos productos idénticos pueden tener precios completamente distintos. La diferencia no está en el producto. Está en cómo se presenta, cómo se empaqueta y cómo se comunica.\n\nUna cookie en una bolsa de nylon vale doscientos pesos. La misma cookie en una cajita kraft con papel de seda, una etiqueta linda y un sticker de tu marca vale quinientos. Mismo producto. Diferente valor percibido.\n\nEl valor percibido es la percepción que tiene el cliente sobre lo que recibe. Y esa percepción se construye antes de la primera mordida.\n\nSe construye con la presentación visual del producto, el packaging y los detalles, cómo comunicás en redes, la experiencia de compra, y lo que dicen otros de vos.\n\nCada detalle comunica. Cada decisión de packaging, de fotografía, de texto en tu perfil está construyendo o destruyendo el valor percibido de tu negocio.` },
  { id: 4, part: "Parte II — El Sistema", title: "Qué es el reversionado y por qué funciona", content: `No tenés que inventar algo nuevo. Tenés que tomar algo que ya existe y hacerlo tuyo.\n\nEl reversionado es tomar un producto conocido y agregarle un giro creativo que lo hace diferente, fotografiable y deseable. Las Cookie Fries son el ejemplo perfecto: son cookies, pero presentadas como papas fritas.\n\nEl mercado ya sabe qué son las cookies. El mercado ya sabe qué son las papas fritas. Cuando combinás ambos conceptos, creás algo que inmediatamente genera curiosidad.\n\nEl cerebro humano ama las cosas que reconoce pero con un giro. Demasiado conocido es aburrido. Demasiado extraño da miedo. El punto exacto entre los dos es viral.\n\nEso es exactamente lo que hacen las Cookie Fries.` },
  { id: 5, part: "Parte II — El Sistema", title: "El Método 4P — tu estructura de negocio", content: `Hay cuatro preguntas que definen cualquier negocio exitoso. Las llamo las cuatro P.\n\nProducto: ¿Qué vas a vender? ¿Qué lo hace diferente?\n\nPrecio: ¿Cuánto vale? No cuánto cuesta hacerlo, sino cuánto vale para quien lo compra.\n\nPlaza: ¿Dónde vas a vender? ¿Feria, delivery, local, redes?\n\nPromoción: ¿Cómo vas a contarlo? ¿Qué contenido vas a crear?\n\nCuando las cuatro están alineadas, el negocio fluye. Cuando alguna falla, todo el sistema se resiente.` },
  { id: 6, part: "Parte II — El Sistema", title: "Cómo elegir el producto que realmente vende", content: `No todos los productos son iguales. Algunos se venden solos, otros necesitan explicación, otros directamente no se venden.\n\nUn producto que realmente vende es visual: se ve bien en foto y genera deseo antes de probarlo. Es simple de entender: no necesita explicación larga. Tiene un diferencial claro: no es una cookie más. Tiene costo manejable: el margen permite un precio competitivo. Y es replicable: podés hacerlo en cantidad sin que la calidad baje.\n\nLas Cookie Fries cumplen todos estos puntos. Por eso son el producto con el que vamos a trabajar.` },
  { id: 7, part: "Parte III — Cookie Fries", title: "Por qué Cookie Fries es el producto viral ideal", content: `Cuando diseñé las Cookie Fries, no pensé en la receta primero. Pensé en la foto.\n\n¿Cómo se iba a ver? ¿Qué iba a sentir alguien al verla por primera vez? ¿La iba a querer compartir?\n\nLas Cookie Fries son papas fritas hechas de masa de cookie. Se presentan en el mismo tipo de envase que las papas fritas de McDonald's. Cuando alguien las ve por primera vez, la reacción es siempre la misma: ¿Esto es una cookie?\n\nEsa reacción de sorpresa es oro. Es la que hace que saquen el celular y la fotografíen. Es la que hace que la manden por WhatsApp. Es la que genera el boca a boca orgánico que vale más que cualquier publicidad.\n\nEl producto viral no es el más rico. Es el más sorprendente.` },
  { id: 8, part: "Parte III — Cookie Fries", title: "Cookie Fries — receta, sistema y producción", content: `Ingredientes base para aproximadamente cuatro porciones.\n\nDoscientos gramos de manteca pomada. Ciento cincuenta gramos de azúcar. Un huevo. Una cucharadita de vainilla. Trescientos gramos de harina. Una cucharadita de polvo de hornear. Una pizca de sal. Y chips de chocolate a gusto.\n\nPreparación: primero, cremar la manteca con el azúcar hasta que quede cremoso. Agregar el huevo y la vainilla y mezclar. Incorporar la harina, el polvo de hornear y la sal. Agregar los chips de chocolate. Formar bastones de aproximadamente un centímetro por ocho centímetros. Hornear doce a quince minutos a ciento ochenta grados hasta dorar los bordes.\n\nPresentación: servir en envase tipo cajita de papas fritas. Podés sumar una salsita de chocolate o dulce de leche para mojar.\n\nTip de producción: hacé la masa el día anterior y guardala en la heladera. Al día siguiente horneás directo. La masa fría es más fácil de trabajar y el resultado es mejor.` },
  { id: 9, part: "Parte III — Cookie Fries", title: "De 0 a vender en 7 días con Cookie Fries", content: `Día uno: comprá los ingredientes y probá la receta. Hacé tu primer batch. Fotografiá el proceso. No publiques todavía, solo practicá.\n\nDía dos: trabajá la presentación. Conseguí las cajitas. Practicá el emplatado. Tomá fotos con buena luz natural.\n\nDía tres: creá tu perfil de ventas. Instagram o WhatsApp Business. Nombre, logo simple, descripción clara.\n\nDía cuatro: definí precio y opciones. Calculá tu costo real. Definí precio de venta.\n\nDía cinco: primer contenido viral. Grabá un video mostrando el producto. El momento reveal es clave.\n\nDía seis: activá tu red. Mandá el video a tus contactos. Pediles que lo compartan. Ofrecé precio de lanzamiento.\n\nDía siete: primera venta. Confirmá pedidos. Producí. Entregá con cuidado. Pedí foto o review.` },
  { id: 10, part: "Parte IV — Expandí el Sistema", title: "Cake Tacos — la magia de lo inesperado", content: `Los Cake Tacos son exactamente lo que parecen: tacos hechos de torta.\n\nLa tortilla es un disco de bizcochuelo o masa de crepe. El relleno es crema, dulce de leche, frutas, chocolate. El resultado es un postre que parece comida salada pero es dulce.\n\nLa lógica es la misma que Cookie Fries: tomar un formato conocido y aplicarlo al mundo dulce. La sorpresa genera la foto. La foto genera el alcance.\n\nVentajas para el negocio: es fácil de personalizar porque diferentes rellenos significan diferentes productos. Tiene alto valor percibido. Es muy fotogénico. Se puede vender individual o en combos.\n\nIdeal para sumar al menú una vez que ya tenés rodaje con Cookie Fries.` },
  { id: 11, part: "Parte IV — Expandí el Sistema", title: "Tiramisú Box — experiencia premium", content: `El Tiramisú Box es una versión reformulada del tiramisú clásico, presentada en un vaso o caja individual transparente.\n\nLo que lo hace especial no es la receta. Es la presentación en capas visibles. Cuando el cliente lo sostiene, ve las capas de crema, cacao y bizcochuelo. Es una experiencia visual antes de ser una experiencia de sabor.\n\nPor qué funciona para el negocio: el precio premium está justificado por la presentación. Es ideal para regalo o fechas especiales. Se puede personalizar con mensajes. Tiene larga duración en frío, lo que hace la logística más fácil.\n\nEste producto apunta a un cliente que quiere algo especial. No compite por precio, compite por experiencia.` },
  { id: 12, part: "Parte IV — Expandí el Sistema", title: "Churros Bites — lo clásico en versión nueva", content: `Los Churros Bites son churros en formato bocado: pequeños, sin el palo, servidos en cajita para comer con las manos.\n\nLo que cambia no es el sabor, sigue siendo churro, sino el formato. Más fácil de comer, más fácil de compartir, más fotogénico, más fácil de porcionar y vender.\n\nEs el ejemplo más claro de que no necesitás inventar nada. Solo necesitás mirar qué ya gusta y preguntarte: ¿cómo puedo hacerlo más conveniente, más visual, más compartible?\n\nIdeal para ferias y eventos como formato finger food, para combos con bebidas calientes, para packaging colectivo de cumpleaños, y para pedidos de oficina.` },
  { id: 13, part: "Parte IV — Expandí el Sistema", title: "Cómo crear tus propias reversiones", content: `Ya viste el patrón. Ahora es tu turno de aplicarlo.\n\nEl proceso de reversión tiene tres pasos.\n\nPrimero: elegí el formato prestado. Buscá algo que la gente reconozca inmediatamente. Puede ser un formato de comida salada como papas fritas, tacos o nachos.\n\nSegundo: aplicalo al mundo dulce. El contraste es lo que genera sorpresa.\n\nTercero: hacelo fotogénico. Antes de definir la receta final, definí cómo se va a ver. Si no genera el impulso de sacar el celular, volvé al paso dos.\n\nEjemplos para inspirarte: sushi de brownie, nachos de waffle, hot dog de crepe, empanadas de cookie.` },
  { id: 14, part: "Parte V — Construí tu Negocio", title: "Packaging que vende antes de que muerdan", content: `El packaging no es el envase. Es el primer mensaje que recibe tu cliente.\n\nAntes de probar tu producto, el cliente ya tomó una decisión basada en cómo se ve. Si el packaging es descuidado, el producto sabe peor aunque sea idéntico. Si el packaging es cuidado, el producto sabe mejor.\n\nPrincipios básicos: coherencia, todos tus envases tienen que hablar el mismo idioma visual. Limpieza, menos es más. Identidad, tu color, tu tipografía y tu logo tienen que ser reconocibles. Protección, el packaging tiene que cuidar el producto en el traslado.\n\nPor dónde empezar: cajita kraft más sticker con tu logo ya es un packaging vendedor. No necesitás gastar una fortuna. Necesitás coherencia y cuidado.` },
  { id: 15, part: "Parte V — Construí tu Negocio", title: "Branding desde cero", content: `Tu marca es lo que la gente dice de vos cuando no estás. Es la suma de todas las experiencias que tuvieron con tu negocio.\n\nNo necesitás un diseñador caro para empezar. Necesitás claridad.\n\nLas tres preguntas del branding:\n\nPrimera: ¿Para quién es? Define a tu cliente ideal con precisión. No es para todo el mundo. Cuanto más específico, más poderoso.\n\nSegunda: ¿Qué problema resuelve? No vendés cookies. Resolvés el problema de quiero algo original para regalar o necesito algo diferente para mi evento.\n\nTercera: ¿Cómo querés que se sientan? Cuando alguien recibe tu producto, ¿qué emoción querés que sienta?\n\nCon estas tres respuestas claras, cada decisión de diseño, precio y comunicación se vuelve más fácil.` },
  { id: 16, part: "Parte V — Construí tu Negocio", title: "Precios que dan ganancia y tienen sentido", content: `La fórmula base es: costo de producción multiplicado por tres, igual al precio mínimo sugerido.\n\nPero el precio no es solo un número. Es una señal de posicionamiento.\n\nEjercicio práctico con Cookie Fries: los ingredientes por porción cuestan aproximadamente trescientos pesos. El packaging, cajita más sticker, otros doscientos pesos. Gas y luz prorrateado, unos cincuenta pesos. Tu tiempo, quince minutos por porción, otros ciento cincuenta pesos. Costo total aproximado: setecientos pesos. Precio de venta sugerido: entre mil ochocientos y dos mil doscientos pesos.\n\nEse margen no es codicia. Es lo que te permite reinvertir, crecer y no agotarte.\n\nSi el precio te parece caro, trabajá en el valor percibido, no en bajar el precio.` },
  { id: 17, part: "Parte V — Construí tu Negocio", title: "Qué publicar en redes para vender", content: `Las redes no son una vidriera. Son una conversación.\n\nNo publiques solo fotos del producto con el precio. Eso no vende. Lo que vende es el contenido que genera confianza, deseo y conexión.\n\nLos cinco tipos de contenido que funcionan:\n\nUno: el reveal. Mostrar el producto por primera vez. La reacción de sorpresa. Este es el contenido más viral.\n\nDos: el proceso. Cómo se hace. La gente ama ver cómo se produce lo que consume. Genera confianza.\n\nTres: el testimonio. La foto o video de un cliente feliz vale más que cualquier publicidad que pagues.\n\nCuatro: el antes y después. El packaging cerrado versus abierto. La anticipación funciona.\n\nCinco: la historia. Por qué empezaste. Las personas compran de personas, no de marcas.` },
  { id: 18, part: "Parte V — Construí tu Negocio", title: "El poder de los combos y la venta adicional", content: `Una de las formas más fáciles de aumentar el ticket promedio es ofrecer combos.\n\nCuando alguien ya decidió comprar, está en el mejor momento para comprar más. No es presión. Es ofrecer más valor.\n\nTipos de combos que funcionan: el combo regalo, que incluye Cookie Fries más packaging especial más tarjeta personalizada. El combo degustación, con una porción de Cookie Fries, Churros Bites y salsita. El combo evento, con diez porciones con descuento para cumpleaños o reuniones. Y el combo para compartir, en versión grande para dos o tres personas.\n\nLa regla del treinta por ciento: si ofrecés el combo con un descuento del quince por ciento, el treinta por ciento de tus clientes lo van a elegir. Vendés más y ellos sienten que ganan.` },
  { id: 19, part: "Parte V — Construí tu Negocio", title: "Los errores que frenan el crecimiento", content: `Error uno: esperar a que todo sea perfecto. No existe el momento perfecto. Existe el momento en que decidís empezar.\n\nError dos: bajar el precio ante la primera objeción. Cuando alguien dice "es caro", generalmente significa "no veo el valor todavía". La respuesta no es bajar el precio. Es comunicar mejor el valor.\n\nError tres: querer hacer todo sola. Delegar no es debilidad. Es inteligencia.\n\nError cuatro: no pedir feedback. Tus clientes saben cosas que vos no sabés. Preguntales. Escuchá. Mejorá.\n\nError cinco: compararte con negocios establecidos. Ellos tuvieron años para llegar donde están. Vos estás en el día uno.` },
  { id: 20, part: "Parte V — Construí tu Negocio", title: "Tu plan de los próximos 30 días", content: `Este no es el final del libro. Es el comienzo de tu negocio.\n\nSemana uno, validar: preparar la receta y fotografiar, crear perfil en Instagram o activar WhatsApp Business, publicar las primeras fotos y ofrecer precio de lanzamiento, y hacer la primera venta aunque sea a un familiar o amigo.\n\nSemana dos, sistematizar: definir días de producción y entrega, calcular costos reales y ajustar precios, crear tres tipos de contenido diferentes.\n\nSemana tres, crecer: conseguir tres testimonios o fotos de clientes, sumar un producto complementario, explorar ferias o puntos de venta locales.\n\nSemana cuatro, proyectar: revisar qué funcionó y qué no, establecer meta de ventas para el mes siguiente, planificar el próximo lanzamiento.\n\nEl negocio que imaginás está a treinta días de empezar a existir. Solo necesitás dar el primer paso.` }
];

const QUESTIONS = [
  { id:1, q:"¿Cuál es tu situación actual?", opts:[
    { text:"Nunca vendí nada, soy nueva en esto", val:"nueva" },
    { text:"Vendo algo pero quiero mejorar", val:"intermedia" },
    { text:"Ya tengo un negocio pero no crece", val:"avanzada" }
  ]},
  { id:2, q:"¿Cuál es tu mayor obstáculo?", opts:[
    { text:"No sé por dónde empezar", val:"inicio" },
    { text:"No sé cómo conseguir más clientes", val:"clientes" },
    { text:"No sé cómo cobrar más", val:"precio" }
  ]},
  { id:3, q:"¿Cuánto tiempo tenés disponible?", opts:[
    { text:"Solo fines de semana", val:"poco" },
    { text:"Algunas horas por día", val:"medio" },
    { text:"Me puedo dedicar de lleno", val:"full" }
  ]},
  { id:4, q:"¿Qué canal de ventas preferís?", opts:[
    { text:"Redes sociales (Instagram, TikTok)", val:"redes" },
    { text:"WhatsApp y contactos directos", val:"whatsapp" },
    { text:"Ferias o venta presencial", val:"presencial" }
  ]},
  { id:5, q:"¿Cuál es tu meta principal?", opts:[
    { text:"Generar un ingreso extra rápido", val:"rapido" },
    { text:"Construir un negocio serio a largo plazo", val:"largo" },
    { text:"Independizarme del trabajo en relación de dependencia", val:"independencia" }
  ]}
];

const RESULTS = {
  "nueva_inicio":        { emoji:"🚀", title:"¡Es tu momento de empezar!", text:"Empezá por el principio: entendé el sistema, hacé la receta y lanzá tu primera venta esta semana.", chs:[0,1,7,8,9] },
  "nueva_clientes":      { emoji:"🎯", title:"Primero el producto, luego los clientes", text:"Tu prioridad es tener un producto fotogénico y listo. Después el contenido hace el trabajo solo.", chs:[7,8,17,9] },
  "intermedia_clientes": { emoji:"📱", title:"Necesitás más visibilidad", text:"Tu contenido en redes es la clave. Mostrá lo que hacés de forma que genere deseo y confianza.", chs:[17,4,18,15] },
  "intermedia_precio":   { emoji:"💰", title:"Subí el valor para subir el precio", text:"El precio no es el problema. El valor percibido sí. Trabajá en presentación, packaging y branding.", chs:[3,16,14,15] },
  "avanzada_precio":     { emoji:"⚡", title:"Optimizá tu posicionamiento", text:"Ya tenés experiencia. Posicionáte mejor, subí precios y creá combos que aumenten el ticket.", chs:[16,15,18,19] },
  "default":             { emoji:"✨", title:"Tu plan personalizado", text:"Seguí estos capítulos para construir una base sólida y un negocio que crezca consistentemente.", chs:[0,4,9,17,20] }
};

function getResult(ans) {
  const key = `${ans[1]}_${ans[2]}`;
  return RESULTS[key] || RESULTS["default"];
}

// ── TTS con parámetros optimizados para español latino ──
function useTTS() {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused]     = useState(false);

  // Prioridad de voces: AR > latinoamérica > España femenina > cualquier español
  const getBestVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const score = (v) => {
      const l = v.lang.toLowerCase();
      const n = v.name.toLowerCase();
      if (l === "es-ar") return 100;
      if (l === "es-419") return 90;
      if (l === "es-mx") return 80;
      if (l === "es-us") return 70;
      if (l === "es-cl" || l === "es-co" || l === "es-pe") return 65;
      if (l.startsWith("es") && (n.includes("female") || n.includes("mujer") || n.includes("paulina") || n.includes("mónica") || n.includes("monica") || n.includes("lucia") || n.includes("lucía"))) return 60;
      if (l.startsWith("es")) return 40;
      return 0;
    };
    const sorted = [...voices].sort((a, b) => score(b) - score(a));
    return sorted[0] || null;
  };

  const speak = (text) => {
    window.speechSynthesis.cancel();

    // Dividir en frases cortas para mejor entonación
    const sentences = text.match(/[^.!?\n]+[.!?\n]*/g) || [text];

    const speakNext = (index) => {
      if (index >= sentences.length) { setSpeaking(false); setPaused(false); return; }
      const utt = new SpeechSynthesisUtterance(sentences[index].trim());
      utt.lang  = "es-AR";
      const voice = getBestVoice();
      if (voice) utt.voice = voice;

      // Parámetros para sonar más natural y cálido
      utt.rate  = 0.88;   // un poco más lento = más cálido y claro
      utt.pitch = 1.1;    // tono levemente más alto = femenino/cálido
      utt.volume = 1.0;

      if (index === 0) utt.onstart = () => { setSpeaking(true); setPaused(false); };
      utt.onend = () => speakNext(index + 1);
      utt.onerror = () => { setSpeaking(false); setPaused(false); };
      window.speechSynthesis.speak(utt);
    };

    speakNext(0);
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setPaused(true);
  };

  const resume = () => {
    window.speechSynthesis.resume();
    setPaused(false);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  useEffect(() => {
    // Cargar voces disponibles
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    return () => window.speechSynthesis.cancel();
  }, []);

  return { speak, pause, resume, stop, speaking, paused };
}

export default function App() {
  const [view, setView]         = useState("home");
  const [chapId, setChapId]     = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep]         = useState(1);
  const [answers, setAnswers]   = useState({});
  const [result, setResult]     = useState(null);
  const tts = useTTS();

  const goChapter = (id) => { tts.stop(); setChapId(id); setView("reader"); setMenuOpen(false); };
  const startQuiz = () => { tts.stop(); setView("quiz"); setStep(1); setAnswers({}); setResult(null); };
  const answer = (qId, val) => {
    const a = { ...answers, [qId]: val };
    setAnswers(a);
    if (qId === 5) { setResult(getResult(a)); setStep(6); }
    else setStep(qId + 1);
  };

  const parts = [];
  let lastPart = "";
  CHAPTERS.forEach(ch => {
    if (ch.part !== lastPart) { parts.push({ label: ch.part, items: [] }); lastPart = ch.part; }
    parts[parts.length-1].items.push(ch);
  });

  const S = {
    page:    { minHeight:"100vh", background:"#fdf6f0", fontFamily:"Georgia,serif", color:"#2d1a0e" },
    bar:     { background:"#fff", borderBottom:"2px solid #f5d9c8", padding:"10px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:99 },
    logo:    { display:"flex", alignItems:"center", gap:8 },
    logoI:   { fontSize:26 },
    logoN:   { fontWeight:"bold", fontSize:17, color:"#c9622f" },
    logoS:   { fontSize:11, color:"#aaa", display:"block", fontStyle:"italic" },
    burger:  { background:"none", border:"none", fontSize:22, cursor:"pointer", marginRight:4 },
    topBtns: { display:"flex", gap:8 },
    btn:     { background:"#c9622f", color:"#fff", border:"none", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:13, fontWeight:"bold" },
    btnOut:  { background:"#fff", color:"#c9622f", border:"2px solid #c9622f", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:13, fontWeight:"bold" },
    ov:      { position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:200 },
    sb:      { position:"fixed", left:0, top:0, bottom:0, width:270, background:"#fff", zIndex:300, overflowY:"auto", borderRight:"2px solid #f5d9c8" },
    sbHead:  { padding:"18px 18px 12px", fontSize:16, fontWeight:"bold", color:"#c9622f", borderBottom:"1px solid #f5d9c8" },
    sbPart:  { padding:"10px 18px 3px", fontSize:11, color:"#aaa", textTransform:"uppercase", letterSpacing:1, fontFamily:"sans-serif" },
    sbItem:  { display:"block", width:"100%", textAlign:"left", padding:"7px 18px", background:"none", border:"none", cursor:"pointer", fontSize:13, color:"#2d1a0e", lineHeight:1.4 },
    sbOn:    { background:"#fdf6f0", color:"#c9622f", fontWeight:"bold" },
    hero:    { padding:"50px 22px 30px", textAlign:"center", maxWidth:580, margin:"0 auto" },
    heroEm:  { fontSize:58, display:"block", marginBottom:14 },
    heroT:   { fontSize:30, fontWeight:"bold", color:"#c9622f", marginBottom:8, lineHeight:1.2 },
    heroS:   { fontSize:15, color:"#8b5e3c", marginBottom:28, fontStyle:"italic" },
    heroBts: { display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" },
    cards:   { display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, padding:"10px 22px 40px", maxWidth:580, margin:"0 auto" },
    card:    { background:"#fff", border:"2px solid #f5d9c8", borderRadius:12, padding:18, cursor:"pointer", textAlign:"center" },
    cardEm:  { fontSize:32, display:"block", marginBottom:6 },
    cardT:   { fontSize:15, fontWeight:"bold", color:"#c9622f", marginBottom:3 },
    cardD:   { fontSize:12, color:"#8b5e3c" },
    rdr:     { maxWidth:700, margin:"0 auto", padding:"28px 22px" },
    rPart:   { fontSize:11, color:"#c9622f", textTransform:"uppercase", letterSpacing:1, marginBottom:6, fontFamily:"sans-serif" },
    rTitle:  { fontSize:26, fontWeight:"bold", color:"#2d1a0e", marginBottom:16, lineHeight:1.3 },
    aBar:    { display:"flex", alignItems:"center", gap:10, background:"#fff5f0", border:"1px solid #f5d9c8", borderRadius:10, padding:"10px 14px", marginBottom:22 },
    aTxt:    { fontSize:13, color:"#8b5e3c", flex:1 },
    aBtn:    { background:"#c9622f", color:"#fff", border:"none", borderRadius:7, padding:"6px 14px", cursor:"pointer", fontSize:13, fontWeight:"bold" },
    aBtnSm:  { background:"#fff", color:"#c9622f", border:"1px solid #f5d9c8", borderRadius:7, padding:"6px 10px", cursor:"pointer", fontSize:13 },
    rBody:   { fontSize:16, lineHeight:1.9, color:"#3d2a1a", whiteSpace:"pre-wrap" },
    rNav:    { display:"flex", justifyContent:"space-between", marginTop:36, paddingTop:18, borderTop:"1px solid #f5d9c8" },
    qWrap:   { maxWidth:540, margin:"0 auto", padding:"36px 22px" },
    qTitle:  { fontSize:22, fontWeight:"bold", color:"#c9622f", marginBottom:6 },
    qSub:    { fontSize:14, color:"#8b5e3c", marginBottom:28, fontStyle:"italic" },
    prog:    { display:"flex", gap:5, marginBottom:24 },
    dot:     { width:9, height:9, borderRadius:"50%", background:"#f5d9c8" },
    dotOn:   { background:"#c9622f" },
    qText:   { fontSize:17, fontWeight:"bold", color:"#2d1a0e", marginBottom:18 },
    optBtn:  { display:"block", width:"100%", textAlign:"left", padding:"13px 16px", marginBottom:9, background:"#fff", border:"2px solid #f5d9c8", borderRadius:10, cursor:"pointer", fontSize:14, color:"#2d1a0e" },
    resCard: { background:"#fff", border:"2px solid #f5d9c8", borderRadius:16, padding:26, textAlign:"center" },
    resEm:   { fontSize:50, display:"block", marginBottom:10 },
    resT:    { fontSize:20, fontWeight:"bold", color:"#c9622f", marginBottom:8 },
    resTxt:  { fontSize:14, color:"#3d2a1a", lineHeight:1.7, marginBottom:22 },
    resList: { textAlign:"left", marginBottom:22 },
    resItem: { padding:"7px 0", borderBottom:"1px solid #fdf6f0", fontSize:13, color:"#2d1a0e" }
  };

  const ch = CHAPTERS[chapId];

  return (
    <div style={S.page}>

      {/* HEADER */}
      <header style={S.bar}>
        <div style={S.logo}>
          {view==="reader" && <button style={S.burger} onClick={()=>setMenuOpen(true)}>☰</button>}
          <span style={S.logoI}>🍪</span>
          <div>
            <span style={S.logoN}>La Fábrica Viral</span>
            <span style={S.logoS}>Tu sistema para vender desde cero</span>
          </div>
        </div>
        <div style={S.topBtns}>
          {view!=="reader" && <button style={S.btn}    onClick={()=>goChapter(0)}>📖 Leer</button>}
          {view!=="quiz"   && <button style={S.btnOut} onClick={startQuiz}>🎯 Quiz</button>}
          {view!=="home"   && <button style={{...S.btnOut,borderColor:"#ddd",color:"#bbb"}} onClick={()=>{tts.stop();setView("home");}}>⌂</button>}
        </div>
      </header>

      {/* SIDEBAR */}
      {menuOpen && (
        <>
          <div style={S.ov} onClick={()=>setMenuOpen(false)} />
          <div style={S.sb}>
            <div style={S.sbHead}>📚 Capítulos</div>
            {parts.map(p=>(
              <div key={p.label}>
                <div style={S.sbPart}>{p.label}</div>
                {p.items.map(c=>(
                  <button key={c.id}
                    style={{...S.sbItem,...(chapId===c.id&&view==="reader"?S.sbOn:{})}}
                    onClick={()=>goChapter(c.id)}>
                    {c.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </>
      )}

      {/* HOME */}
      {view==="home" && (
        <>
          <div style={S.hero}>
            <span style={S.heroEm}>🍪</span>
            <h1 style={S.heroT}>La Fábrica Viral</h1>
            <p style={S.heroS}>Cómo crear un negocio que venda todos los días</p>
            <div style={S.heroBts}>
              <button style={{...S.btn,fontSize:15,padding:"11px 24px"}} onClick={()=>goChapter(0)}>📖 Empezar a leer</button>
              <button style={{...S.btnOut,fontSize:15,padding:"11px 24px"}} onClick={startQuiz}>🎯 ¿Por dónde empiezo?</button>
            </div>
          </div>
          <div style={S.cards}>
            {[
              {em:"🧠",t:"Base Mental",  d:"Mentalidad de emprendedora exitosa",ch:1},
              {em:"⚙️",t:"El Sistema",   d:"El método que multiplica ventas",   ch:4},
              {em:"🍟",t:"Cookie Fries", d:"El producto viral paso a paso",     ch:7},
              {em:"🚀",t:"Escalá",       d:"Más productos, más ingresos",       ch:10},
            ].map(i=>(
              <div key={i.ch} style={S.card} onClick={()=>goChapter(i.ch)}>
                <span style={S.cardEm}>{i.em}</span>
                <div style={S.cardT}>{i.t}</div>
                <div style={S.cardD}>{i.d}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* READER */}
      {view==="reader" && (
        <div style={S.rdr}>
          <div style={S.rPart}>{ch.part}</div>
          <h1 style={S.rTitle}>{ch.title}</h1>

          {/* AUDIO BAR */}
          <div style={S.aBar}>
            <span style={S.aTxt}>
              {tts.speaking
                ? (tts.paused ? "⏸ En pausa" : "🔊 Escuchando...")
                : "🎧 Escuchar este capítulo en voz alta"}
            </span>
            {!tts.speaking && (
              <button style={S.aBtn} onClick={()=>tts.speak(ch.title + ". " + ch.content)}>
                ▶ Reproducir
              </button>
            )}
            {tts.speaking && !tts.paused && (
              <button style={S.aBtn} onClick={tts.pause}>⏸ Pausar</button>
            )}
            {tts.speaking && tts.paused && (
              <button style={S.aBtn} onClick={tts.resume}>▶ Continuar</button>
            )}
            {tts.speaking && (
              <button style={S.aBtnSm} onClick={tts.stop}>⏹</button>
            )}
          </div>

          <div style={S.rBody}>{ch.content}</div>

          <div style={S.rNav}>
            {chapId>0
              ? <button style={S.btnOut} onClick={()=>goChapter(chapId-1)}>← {CHAPTERS[chapId-1].title}</button>
              : <span/>}
            {chapId<CHAPTERS.length-1
              ? <button style={S.btn} onClick={()=>goChapter(chapId+1)}>{CHAPTERS[chapId+1].title} →</button>
              : <span style={{color:"#c9622f",fontStyle:"italic"}}>¡Fin del libro! 🎉</span>}
          </div>
        </div>
      )}

      {/* QUIZ */}
      {view==="quiz" && (
        <div style={S.qWrap}>
          <h2 style={S.qTitle}>🎯 ¿Por dónde empiezo?</h2>
          <p style={S.qSub}>5 preguntas para encontrar tu camino personalizado</p>

          {step<=5 && (
            <>
              <div style={S.prog}>
                {[1,2,3,4,5].map(i=><div key={i} style={{...S.dot,...(i<=step?S.dotOn:{})}}/>)}
              </div>
              <div style={S.qText}>{QUESTIONS[step-1].q}</div>
              {QUESTIONS[step-1].opts.map(o=>(
                <button key={o.val} style={S.optBtn}
                  onMouseOver={e=>e.currentTarget.style.borderColor="#c9622f"}
                  onMouseOut={e=>e.currentTarget.style.borderColor="#f5d9c8"}
                  onClick={()=>answer(step,o.val)}>
                  {o.text}
                </button>
              ))}
            </>
          )}

          {step===6 && result && (
            <div style={S.resCard}>
              <span style={S.resEm}>{result.emoji}</span>
              <div style={S.resT}>{result.title}</div>
              <p style={S.resTxt}>{result.text}</p>
              <div style={S.resList}>
                <strong style={{fontSize:12,color:"#aaa",textTransform:"uppercase",letterSpacing:1}}>
                  Tus capítulos recomendados:
                </strong>
                {result.chs.map(id=>(
                  <div key={id} style={S.resItem}>📖 {CHAPTERS[id].title}</div>
                ))}
              </div>
              <button style={{...S.btn,width:"100%",padding:13,fontSize:15}}
                onClick={()=>goChapter(result.chs[0])}>
                Empezar por el primer capítulo →
              </button>
              <button style={{...S.btnOut,width:"100%",padding:11,marginTop:9}}
                onClick={startQuiz}>
                Hacer el quiz de nuevo
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
