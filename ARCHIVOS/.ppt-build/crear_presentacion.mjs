import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const ROOT = "C:/Users/chave/Downloads/Prototipo de Plataforma web interactiva 3D - Quinua";
const BUILD = path.join(ROOT, ".ppt-build");
const OUTPUT = path.join(ROOT, "ppt-output", "Quinua_3D_Design_Thinking_v4_draft.pptx");
const W = 1280;
const H = 720;
const FONT = "Arial";

const C = {
  bg: "#FBFAFF",
  ink: "#211536",
  terracotta: "#B85D43",
  rust: "#984C38",
  gold: "#F59E0B",
  blue: "#6D28D9",
  green: "#16A34A",
  muted: "#6B6475",
  line: "#E8E1F2",
  white: "#FFFFFF",
  purple: "#7C3AED",
  purpleDark: "#24113D",
  lavender: "#F3E8FF",
};

async function readBlob(filePath) {
  const bytes = await fs.readFile(filePath);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function addShape(slide, geometry, position, fill = "none", line = { style: "solid", fill: "none", width: 0 }) {
  return slide.shapes.add({ geometry, position, fill, line });
}

function text(slide, value, position, style = {}, options = {}) {
  const shape = addShape(slide, "textbox", position, "none");
  shape.text = value;
  shape.text.style = {
    fontFamily: FONT,
    fontSize: style.fontSize ?? 20,
    color: style.color ?? C.ink,
    bold: style.bold ?? false,
    italic: style.italic ?? false,
  };
  if (options.align) shape.text.paragraphFormat = { alignment: options.align };
  return shape;
}

function rule(slide, left, top, width, color = C.line, height = 2) {
  return addShape(slide, "rect", { left, top, width, height }, color);
}

function pill(slide, label, left, top, width, color, textColor = C.white) {
  const s = addShape(slide, "roundRect", { left, top, width, height: 30 }, color, { style: "solid", fill: color, width: 0 });
  s.borderRadius = "rounded-full";
  s.text = label;
  s.text.style = { fontFamily: FONT, fontSize: 13, bold: true, color: textColor };
  return s;
}

async function image(slide, filePath, position, fit = "contain", options = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/png";
  const item = slide.images.add({
    blob: await readBlob(filePath),
    contentType,
    fit,
    position,
    geometry: options.geometry ?? "rect",
    ...(options.borderRadius ? { borderRadius: options.borderRadius } : {}),
    ...(options.alt ? { alt: options.alt } : {}),
  });
  return item;
}

function base(slide, section, number, accent = C.terracotta) {
  slide.background.fill = C.bg;
  text(slide, section.toUpperCase(), { left: 64, top: 26, width: 420, height: 22 }, { fontSize: 12, bold: true, color: accent });
  rule(slide, 64, 54, 1152, accent, 3);
  text(slide, String(number).padStart(2, "0"), { left: 1160, top: 26, width: 56, height: 22 }, { fontSize: 13, bold: true, color: C.muted }, { align: "right" });
}

function title(slide, value, subtitle = "") {
  text(slide, value, { left: 64, top: 78, width: 760, height: 72 }, { fontSize: 36, bold: true, color: C.ink });
  if (subtitle) text(slide, subtitle, { left: 66, top: 160, width: 820, height: 42 }, { fontSize: 17, color: C.muted });
}

function metric(slide, value, label, left, top, width, accent) {
  text(slide, value, { left, top, width, height: 62 }, { fontSize: 42, bold: true, color: accent });
  text(slide, label, { left, top: top + 60, width, height: 54 }, { fontSize: 16, color: C.ink });
}

function notes(slide, value) {
  slide.speakerNotes.text = value;
  slide.speakerNotes.setVisible(false);
}

async function main() {
  const img = {
    stage: "C:/Users/chave/AppData/Local/Temp/codex-clipboard-f61797f4-f32a-4af1-bcf8-91c9c09f4e58.png",
    form1Freq: path.join(BUILD, "form1-original-media/image2.png"),
    form1Limits: path.join(BUILD, "form1-original-media/image3.png"),
    form1_3d: path.join(BUILD, "form1-original-media/image4.png"),
    form1AR: path.join(BUILD, "form1-original-media/image5.png"),
    form1Audio: path.join(BUILD, "form1-original-media/image6.png"),
    form1Maps: path.join(BUILD, "form1-original-media/image8.png"),
    form2Ease: path.join(ROOT, "docx-qa/form2-media/image4.png"),
    form2Difficulties: path.join(ROOT, "docx-qa/form2-media/image8.png"),
    form2AR: path.join(ROOT, "docx-qa/form2-media/image11.png"),
    form2Artisans: path.join(ROOT, "docx-qa/form2-media/image15.png"),
    form2Culture: path.join(ROOT, "docx-qa/form2-media/image17.png"),
    form2Recommend: path.join(ROOT, "docx-qa/form2-media/image19.png"),
    home: path.join(ROOT, "Capturas_prototipo/1.jpeg"),
    catalog: path.join(ROOT, "Capturas_prototipo/2.jpeg"),
    artisans: path.join(ROOT, "Capturas_prototipo/3.jpeg"),
    piece: path.join(ROOT, "Capturas_prototipo/4.jpeg"),
    audio: path.join(ROOT, "Capturas_prototipo/5.jpeg"),
    explore: path.join(ROOT, "Capturas_prototipo/6.jpeg"),
    detail: path.join(ROOT, "Capturas_prototipo/7.jpeg"),
  };

  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  // 1. Cover
  {
    const s = presentation.slides.add();
    s.background.fill = C.bg;
    addShape(s, "rect", { left: 0, top: 0, width: 560, height: H }, C.ink);
    text(s, "QUINUA 3D", { left: 70, top: 56, width: 300, height: 30 }, { fontSize: 15, bold: true, color: C.gold });
    text(s, "De la necesidad cultural\na un prototipo funcional", { left: 70, top: 154, width: 470, height: 170 }, { fontSize: 42, bold: true, color: C.white });
    text(s, "Presentación del informe bajo las cinco etapas del Design Thinking", { left: 72, top: 360, width: 400, height: 64 }, { fontSize: 19, color: "#D7E0DA" });
    rule(s, 72, 456, 150, C.terracotta, 4);
    text(s, "Cerámica tradicional · Quinua · Ayacucho", { left: 72, top: 480, width: 420, height: 30 }, { fontSize: 15, color: "#D7E0DA" });
    await image(s, img.home, { left: 630, top: 70, width: 510, height: 580 }, "contain", { geometry: "roundRect", borderRadius: "rounded-2xl", alt: "Captura móvil de la portada de Quinua 3D" });
    text(s, "Prototipo web interactivo", { left: 890, top: 660, width: 250, height: 22 }, { fontSize: 13, bold: true, color: C.muted }, { align: "right" });
    notes(s, "Fuente: informe Tesis_Quinua_3D_IEEE_formulario2_completo.docx y captura real del prototipo en Capturas_prototipo/1.jpeg.");
  }

  // 2. Context, problem, objective
  {
    const s = presentation.slides.add(); base(s, "Punto de partida", 2, C.purple); title(s, "Contexto, problema y objetivo", "La propuesta nace de una brecha visual, cultural y territorial.");
    text(s, "Quinua tiene una tradición cerámica reconocida, pero la consulta digital suele reducir la pieza a una fotografía y una descripción breve.", { left: 70, top: 228, width: 480, height: 82 }, { fontSize: 24, bold: true, color: C.ink });
    text(s, "El proyecto busca que una persona pueda apreciar la forma, conocer la historia, escuchar los idiomas y ubicar el taller desde un enlace directo.", { left: 70, top: 340, width: 450, height: 86 }, { fontSize: 20, color: C.muted });
    pill(s, "PROBLEMA", 70, 474, 112, C.purple);
    text(s, "Fotos planas + narrativa fragmentada + poca conexión con el artesano", { left: 70, top: 518, width: 450, height: 50 }, { fontSize: 18, bold: true, color: C.ink });
    await image(s, img.form1Limits, { left: 645, top: 220, width: 540, height: 300 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica del diagnóstico sobre limitaciones de plataformas tradicionales" });
    text(s, "Evidencia del diagnóstico inicial", { left: 760, top: 550, width: 300, height: 24 }, { fontSize: 15, bold: true, color: C.rust }, { align: "center" });
    notes(s, "Fuente: informe, diagnóstico cuantitativo previo y Figura 6 sobre limitaciones de las plataformas tradicionales.");
  }

  // 3. Methodology map
  {
    const s = presentation.slides.add(); base(s, "Ruta de trabajo", 3, C.purple); title(s, "Cinco etapas: de la evidencia a la comprobación", "El alcance distingue el diagnóstico, el prototipo funcional y la prueba post-prototipo.");
    const stages = [
      ["01. EMPATIZAR", "Diagnóstico", "Formulario 1 a 17 personas antes de usar el prototipo.\nIdentifica necesidades visuales, culturales y territoriales.", C.purple],
      ["02. DEFINIR", "Desafío", "Superar la fotografía plana y conectar la pieza con su historia, sus idiomas, el artesano y Quinua.", C.purpleDark],
      ["03. IDEAR", "Solución", "Visor 3D, audio y transcripciones en quechua, español e inglés, fichas, artesanos, Maps y AR opcional.", C.purple],
      ["04. PROTOTIPAR", "Sistema actual", "React + TypeScript + Vite + model-viewer.\nEnlace directo, sin login, diseño responsive y activos locales optimizados.", C.purpleDark],
      ["05. VALIDAR", "Resultados piloto", "Formulario 2 post-prototipo (n = 9).\n88,9% entendió el ingreso; se detectaron mejoras en controles 3D y compatibilidad AR.", C.green],
    ];
    stages.forEach(([label, heading, body, accent], i) => {
      const x = 64 + i * 232;
      addShape(s, "roundRect", { left: x, top: 222, width: 214, height: 362 }, C.white, { style: "solid", fill: C.line, width: 1 });
      rule(s, x, 222, 214, accent, 5);
      text(s, label, { left: x + 18, top: 252, width: 178, height: 22 }, { fontSize: 12, bold: true, color: accent });
      text(s, heading, { left: x + 18, top: 290, width: 178, height: 30 }, { fontSize: 22, bold: true, color: C.ink });
      text(s, body, { left: x + 18, top: 342, width: 178, height: 142 }, { fontSize: 15, color: C.muted });
      rule(s, x + 18, 516, 178, C.line, 1);
      text(s, i === 0 ? "Evidencia inicial" : i === 4 ? "Evidencia observada" : "Producto de etapa", { left: x + 18, top: 536, width: 178, height: 20 }, { fontSize: 12, bold: true, color: accent });
    });
    text(s, "ISO/IEC 25010 e ISO 9241-11 orientan criterios del informe; todavía no se declara una certificación ni una validación formal bajo ISO.", { left: 82, top: 622, width: 1110, height: 24 }, { fontSize: 13, color: C.muted }, { align: "center" });
    notes(s, "Fuente: informe Tesis_Quinua_3D_IEEE.docx, secciones 3.5, 4.1, 4.2 y 5.1-5.2, contrastado con el sistema actual en src/ y README.md. Se reemplaza el esquema preliminar para distinguir lo implementado de lo propuesto.");
  }

  // 4. Empathize
  {
    const s = presentation.slides.add(); base(s, "01 · Empatizar", 4, C.purple); title(s, "Empatizar: comprender a las personas y al territorio", "La primera etapa identifica qué información hace falta para acercarse a una pieza de Quinua.");
    addShape(s, "roundRect", { left: 64, top: 218, width: 500, height: 414 }, C.white, { style: "solid", fill: C.line, width: 1 });
    await image(s, img.form1Freq, { left: 84, top: 236, width: 460, height: 238 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica del Formulario 1 sobre frecuencia de consulta de artesanías" });
    pill(s, "EVIDENCIA PRE-PROTOTIPO", 92, 500, 208, C.purple);
    text(s, "El interés por la artesanía existe, pero la experiencia digital todavía debe acercar la pieza y su historia.", { left: 92, top: 548, width: 420, height: 58 }, { fontSize: 17, bold: true, color: C.ink });
    addShape(s, "roundRect", { left: 620, top: 218, width: 560, height: 414 }, C.lavender, { style: "solid", fill: C.line, width: 1 });
    text(s, "Lo que se necesitaba escuchar", { left: 652, top: 248, width: 480, height: 36 }, { fontSize: 25, bold: true, color: C.ink });
    await image(s, img.form1Audio, { left: 654, top: 300, width: 250, height: 170 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica del Formulario 1 sobre el valor del audio trilingüe" });
    text(s, "• Conocer la historia y el significado\n• Apreciar detalles que una foto no muestra\n• Reconocer al artesano y su taller\n• Acceder a quechua, español e inglés", { left: 932, top: 306, width: 210, height: 164 }, { fontSize: 16, color: C.ink });
    rule(s, 652, 512, 486, C.purple, 2);
    text(s, "Salida de la etapa", { left: 654, top: 538, width: 170, height: 25 }, { fontSize: 14, bold: true, color: C.purple });
    text(s, "Necesidades de información, accesibilidad y vínculo territorial.", { left: 830, top: 536, width: 300, height: 42 }, { fontSize: 17, bold: true, color: C.ink });
    notes(s, "Fuente: Formulario 1 y análisis diagnóstico del informe. La gráfica se incorpora como evidencia visual del punto de partida.");
  }

  // 5. Define
  {
    const s = presentation.slides.add(); base(s, "02 · Definir", 5, C.purple); title(s, "Definir: precisar el desafío de diseño", "El diagnóstico convierte opiniones dispersas en requisitos concretos.");
    addShape(s, "roundRect", { left: 64, top: 218, width: 530, height: 414 }, C.purpleDark, { style: "solid", fill: C.purpleDark, width: 0 });
    text(s, "DESAFÍO CENTRAL", { left: 94, top: 252, width: 220, height: 24 }, { fontSize: 14, bold: true, color: "#D8B4FE" });
    text(s, "¿Cómo mostrar la cerámica de Quinua de manera más completa, comprensible y conectada con su origen?", { left: 94, top: 292, width: 430, height: 132 }, { fontSize: 29, bold: true, color: C.white });
    text(s, "La fotografía plana no resuelve por sí sola la dimensión, los detalles, la narrativa cultural ni la confianza para contactar al taller.", { left: 94, top: 458, width: 420, height: 82 }, { fontSize: 18, color: "#E9D5FF" });
    pill(s, "REQUISITOS DE DISEÑO", 94, 562, 190, C.purple);
    addShape(s, "roundRect", { left: 630, top: 218, width: 550, height: 196 }, C.white, { style: "solid", fill: C.line, width: 1 });
    await image(s, img.form1_3d, { left: 648, top: 236, width: 230, height: 160 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica del Formulario 1 sobre utilidad esperada del modelo 3D" });
    text(s, "La forma debe poder explorarse, no solo observarse.", { left: 908, top: 266, width: 230, height: 70 }, { fontSize: 22, bold: true, color: C.ink });
    addShape(s, "roundRect", { left: 630, top: 438, width: 550, height: 194 }, C.lavender, { style: "solid", fill: C.line, width: 1 });
    await image(s, img.form1AR, { left: 648, top: 456, width: 230, height: 158 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica del Formulario 1 sobre influencia de la realidad aumentada" });
    text(s, "La escala y la interacción pueden reforzar la comprensión de la pieza.", { left: 908, top: 482, width: 230, height: 88 }, { fontSize: 19, bold: true, color: C.ink });
    text(s, "VISUAL  ·  CULTURAL  ·  TERRITORIAL", { left: 908, top: 592, width: 240, height: 20 }, { fontSize: 12, bold: true, color: C.purple });
    notes(s, "Fuente: informe, diagnóstico del Formulario 1 y matriz de requisitos de la propuesta.");
  }

  // 6. Ideate
  {
    const s = presentation.slides.add(); base(s, "03 · Idear", 6, C.purple); title(s, "Idear: traducir el diagnóstico en una experiencia", "La solución combina información técnica, patrimonio oral y contacto directo.");
    await image(s, img.piece, { left: 64, top: 218, width: 300, height: 195 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Captura real del visor 3D del prototipo" });
    addShape(s, "roundRect", { left: 64, top: 404, width: 300, height: 228 }, C.purpleDark, { style: "solid", fill: C.purpleDark, width: 0 });
    text(s, "PROPUESTA DE VALOR", { left: 88, top: 434, width: 220, height: 22 }, { fontSize: 13, bold: true, color: "#D8B4FE" });
    text(s, "Experiencia digital\ninteractiva", { left: 88, top: 468, width: 230, height: 64 }, { fontSize: 25, bold: true, color: C.white });
    text(s, "Una plataforma que transforma la apreciación cultural en una experiencia tecnológica inmersiva.", { left: 88, top: 558, width: 230, height: 52 }, { fontSize: 15, color: "#E9D5FF" });
    const featureCards = [
      ["3D", "Visor 3D ligero", "Ver la forma real", "Girar, acercar y observar textura y detalles en escala real."],
      ["A", "Audio + trilingüe", "Entender la historia", "Acceso cultural y patrimonio oral en quechua, español e inglés."],
      ["M", "Ficha del taller + Maps", "Conocer el origen", "Conexión directa con la geografía de Quinua y sus artesanos."],
      ["AR", "“Ver en tu mesa”", "Probar la escala", "Exploración espacial cuando el dispositivo sea compatible."],
    ];
    featureCards.forEach(([icon, heading, tag, body], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 402 + col * 398;
      const y = 218 + row * 207;
      addShape(s, "roundRect", { left: x, top: y, width: 374, height: 182 }, C.white, { style: "solid", fill: C.line, width: 1 });
      addShape(s, "roundRect", { left: x + 22, top: y + 22, width: 42, height: 42 }, C.lavender, { style: "solid", fill: C.lavender, width: 0 });
      text(s, icon, { left: x + 22, top: y + 33, width: 42, height: 18 }, { fontSize: icon.length > 1 ? 12 : 17, bold: true, color: C.purple }, { align: "center" });
      pill(s, tag, x + 228, y + 28, 118, C.lavender, C.purple);
      text(s, heading, { left: x + 22, top: y + 92, width: 320, height: 28 }, { fontSize: 20, bold: true, color: C.purple });
      rule(s, x + 22, y + 127, 322, C.line, 1);
      text(s, body, { left: x + 22, top: y + 142, width: 322, height: 32 }, { fontSize: 14, color: C.ink });
    });
    notes(s, "Fuente: informe, requisitos funcionales priorizados y decisiones de diseño derivadas del diagnóstico.");
  }

  // 7. Prototype
  {
    const s = presentation.slides.add(); base(s, "04 · Prototipar", 7, C.purple); title(s, "Prototipar: hacer visible y usable la propuesta", "La solución se convirtió en un recorrido web directo, responsive y orientado a la cultura local.");
    const cards = [
      [img.home, "Inicio", "Presentación trilingüe y Obelisco"],
      [img.catalog, "Catálogo", "Piezas para explorar"],
      [img.piece, "Pieza", "Modelo 3D y acciones"],
      [img.audio, "Voz", "Audios y transcripciones"],
    ];
    cards.forEach(([file, label, desc], i) => {
      const x = 64 + i * 292;
      addShape(s, "roundRect", { left: x, top: 218, width: 260, height: 380 }, C.white, { style: "solid", fill: C.line, width: 1 });
      image(s, file, { left: x + 14, top: 234, width: 232, height: 280 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: `Captura móvil: ${label}` });
      text(s, label, { left: x + 16, top: 530, width: 220, height: 26 }, { fontSize: 20, bold: true, color: C.ink });
      text(s, desc, { left: x + 16, top: 560, width: 226, height: 34 }, { fontSize: 14, color: C.muted });
    });
    notes(s, "Fuente: capturas reales del prototipo en Capturas_prototipo/1.jpeg, 2.jpeg, 4.jpeg y 5.jpeg. La diapositiva documenta el recorrido que vieron los participantes.");
  }

  // 8. Validate
  {
    const s = presentation.slides.add(); base(s, "05 · Validar", 8, C.purple); title(s, "Validar: observar la experiencia después del uso", "El Formulario 2 evaluó la experiencia real de nueve participantes frente al prototipo.");
    text(s, "Se midió", { left: 72, top: 220, width: 200, height: 30 }, { fontSize: 24, bold: true, color: C.ink });
    text(s, "• Acceso y comprensión inicial\n• Interacción con el modelo 3D\n• Realidad aumentada\n• Información cultural y transcripciones\n• Artesanos y ubicación en Maps", { left: 72, top: 270, width: 360, height: 190 }, { fontSize: 20, color: C.ink });
    await image(s, img.form2Ease, { left: 500, top: 216, width: 330, height: 250 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica Formulario 2 sobre facilidad de uso" });
    await image(s, img.form2Difficulties, { left: 850, top: 216, width: 330, height: 250 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica Formulario 2 sobre dificultades" });
    text(s, "La evaluación no busca generalizar a toda la población. Sirve para detectar qué funciona y qué debe corregirse antes de una validación más amplia.", { left: 500, top: 505, width: 650, height: 70 }, { fontSize: 20, bold: true, color: C.green });
    notes(s, "Fuente: Formulario 2 y sección 3.4.2 del informe. Se reportan resultados descriptivos de n = 9 y se distingue la prueba formativa de una validación formal futura.");
  }

  // 9. Form 2 key results
  {
    const s = presentation.slides.add(); base(s, "Resultados post-prototipo", 9, C.purple); title(s, "Resultados: la propuesta se entiende y se reconoce como culturalmente pertinente", "Los indicadores más fuertes aparecen en claridad, artesanos, promoción cultural y recomendación.");
    metric(s, "88,9%", "entendió fácilmente la plataforma al ingresar", 72, 224, 260, C.green);
    metric(s, "100%", "identificó claramente a los artesanos y talleres", 390, 224, 300, C.terracotta);
    metric(s, "100%", "valoró con 5/5 su aporte a la cultura de Quinua", 748, 224, 330, C.gold);
    metric(s, "8,67/10", "promedio de recomendación del prototipo", 72, 410, 310, C.blue);
    await image(s, img.form2Culture, { left: 430, top: 400, width: 330, height: 220 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica Formulario 2 sobre promoción cultural" });
    await image(s, img.form2Recommend, { left: 810, top: 400, width: 360, height: 220 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Gráfica Formulario 2 sobre recomendación" });
    notes(s, "Fuente: Formulario 2, gráficas de promoción cultural y recomendación. Valores reportados en la sección 3.4.2 del informe.");
  }

  // 10. Conclusions and next steps
  {
    const s = presentation.slides.add(); base(s, "Cierre", 10, C.purpleDark); title(s, "Conclusiones y próximos pasos", "El prototipo conecta tecnología, memoria cultural y territorio. La validación orienta la siguiente versión.");
    await image(s, img.detail, { left: 70, top: 220, width: 400, height: 390 }, "contain", { geometry: "roundRect", borderRadius: "rounded-xl", alt: "Captura móvil de la ficha de pieza con Maps" });
    text(s, "LO QUE SE LOGRÓ", { left: 550, top: 228, width: 260, height: 24 }, { fontSize: 14, bold: true, color: C.purple });
    text(s, "Una plataforma accesible desde un enlace directo, con piezas 3D, audios, transcripciones, artesanos y ubicación en Quinua.", { left: 550, top: 264, width: 580, height: 76 }, { fontSize: 24, bold: true, color: C.ink });
    text(s, "SIGUIENTE RONDA", { left: 550, top: 390, width: 220, height: 24 }, { fontSize: 14, bold: true, color: C.purple });
    text(s, "• Mejorar los controles táctiles del visor 3D\n• Reforzar las instrucciones de uso\n• Aumentar la compatibilidad de realidad aumentada\n• Validar con más artesanos y usuarios finales\n• Aplicar una evaluación formal de usabilidad", { left: 550, top: 426, width: 560, height: 160 }, { fontSize: 20, color: C.ink });
    rule(s, 550, 620, 560, C.gold, 3);
    text(s, "Quinua 3D: mirar la pieza, escuchar su historia y acercarse al taller.", { left: 550, top: 638, width: 560, height: 28 }, { fontSize: 17, bold: true, color: C.ink });
    notes(s, "Fuente: conclusiones y recomendaciones del informe, complementadas con la captura real del prototipo móvil.");
  }

  await fs.mkdir(BUILD, { recursive: true });
  await fs.mkdir(path.dirname(OUTPUT), { recursive: true });
  for (const [index, slide] of presentation.slides.items.entries()) {
    const png = await presentation.export({ slide, format: "png", scale: 1 });
    await fs.writeFile(path.join(BUILD, `v4-slide-${String(index + 1).padStart(2, "0")}.png`), new Uint8Array(await png.arrayBuffer()));
  }
  const montage = await presentation.export({ format: "webp", montage: true });
  await fs.writeFile(path.join(BUILD, "v4-deck-montage.webp"), new Uint8Array(await montage.arrayBuffer()));
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUTPUT);
  console.log(OUTPUT);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
