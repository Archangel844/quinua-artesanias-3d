from pathlib import Path
from zipfile import ZipFile

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.shared import Inches


ROOT = Path(r"C:\Users\chave\Downloads\Prototipo de Plataforma web interactiva 3D - Quinua")
SOURCE = ROOT / "Tesis_Quinua_3D_IEEE.docx"
OUTPUT = ROOT / "Tesis_Quinua_3D_IEEE_formulario2_completo.docx"
FORM2 = ROOT / "FORMULARIO2.docx"
FORM2_MEDIA = ROOT / "docx-qa" / "form2-media"
CAPTURES = ROOT / "Capturas_prototipo"


def move_before(anchor, element):
    anchor.addprevious(element)


def add_paragraph_before(doc, anchor, text="", style=None, bold=False, align=None):
    p = doc.add_paragraph(style=style)
    if text:
        run = p.add_run(text)
        run.bold = bold
    if align is not None:
        p.alignment = align
    move_before(anchor, p._p)
    return p


def add_caption_before(doc, anchor, title):
    """Create a real Word SEQ caption so later figures renumber automatically."""
    p = doc.add_paragraph(style="FiguraNumero")
    p.add_run("Figura ")

    run = p.add_run()
    begin = OxmlElement("w:fldChar")
    begin.set("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}fldCharType", "begin")
    run._r.append(begin)

    run = p.add_run()
    instr = OxmlElement("w:instrText")
    instr.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
    instr.text = " SEQ Figura \\* ARABIC "
    run._r.append(instr)

    run = p.add_run()
    separate = OxmlElement("w:fldChar")
    separate.set("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}fldCharType", "separate")
    run._r.append(separate)
    p.add_run("0")

    run = p.add_run()
    end = OxmlElement("w:fldChar")
    end.set("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}fldCharType", "end")
    run._r.append(end)

    p.add_run().add_break()
    p.add_run(title)
    move_before(anchor, p._p)
    return p


def add_image_before(doc, anchor, image_path, width=6.5, align=WD_ALIGN_PARAGRAPH.CENTER):
    p = doc.add_paragraph()
    p.alignment = align
    p.add_run().add_picture(str(image_path), width=Inches(width))
    move_before(anchor, p._p)
    return p


def add_note_before(doc, anchor, text):
    p = doc.add_paragraph(text, style="FigureNote")
    move_before(anchor, p._p)
    return p


def add_result_before(doc, anchor, text):
    p = doc.add_paragraph(text, style="Normal")
    move_before(anchor, p._p)
    return p


def extract_form2_media():
    FORM2_MEDIA.mkdir(parents=True, exist_ok=True)
    with ZipFile(FORM2) as zf:
        names = sorted(
            [n for n in zf.namelist() if n.startswith("word/media/") and n.lower().endswith((".png", ".jpg", ".jpeg"))],
            key=lambda n: int(Path(n).stem.replace("image", "")) if Path(n).stem.replace("image", "").isdigit() else n,
        )
        for index, name in enumerate(names, start=1):
            target = FORM2_MEDIA / f"image{index}.png"
            target.write_bytes(zf.read(name))


def main():
    extract_form2_media()
    doc = Document(SOURCE)
    # El documento contiene una entrada del índice con el mismo texto. Se
    # debe usar el encabezado real del cuerpo, no la línea del índice.
    anchor = next(
        p._p
        for p in doc.paragraphs
        if p.style.name == "Heading 2"
        and p.text.strip().startswith("3.5 Procedimiento por etapas")
    )

    add_paragraph_before(
        doc,
        anchor,
        "3.4.2 Resultados de la evaluación post-prototipo",
        style="Ttulo3",
    )
    add_result_before(
        doc,
        anchor,
        "Después de utilizar el prototipo Quinua 3D, se aplicó el Formulario 2 de evaluación post-prototipo a 9 participantes. A diferencia del instrumento diagnóstico presentado en la sección anterior, este formulario recogió la experiencia efectiva de navegación, interacción con el modelo 3D, realidad aumentada, contenidos culturales y acceso a los talleres. Los resultados se presentan de forma descriptiva y corresponden únicamente a las respuestas registradas en esta prueba formativa.",
    )
    add_result_before(
        doc,
        anchor,
        "Las siguientes gráficas son las que aparecen en el Formulario 2. Cada una se acompaña de una interpretación breve para mantener el mismo tratamiento utilizado con el Formulario 1.",
    )

    groups = [
        (
            "A. Perfil de los participantes y contexto de uso",
            [
                ("Relación principal de los participantes con Quinua y su cultura", "El grupo estuvo compuesto principalmente por personas vinculadas al territorio o interesadas en conocerlo: 33,3% indicó vivir en Quinua o en la provincia de Huamanga, 33,3% se identificó como visitante o turista, 22,2% como estudiante o investigador y 11,1% como artesano o persona que trabaja con artesanía."),
                ("Frecuencia declarada de consulta o adquisición de artesanías y piezas culturales", "La frecuencia de consulta o adquisición fue diversa: 44,4% respondió que lo hace alguna vez, 33,3% durante viajes o fechas especiales, 11,1% frecuentemente y 11,1% nunca. Esto confirma que el prototipo se probó ante perfiles con distintos niveles de contacto previo con la artesanía."),
                ("Dispositivo utilizado para probar el prototipo", "El celular fue el dispositivo principal de prueba, con 66,7% de las respuestas; le siguieron la tablet con 22,2% y la computadora de escritorio o laptop con 11,1%. Este resultado respalda la importancia de conservar una experiencia responsive y ligera para acceso desde teléfonos."),
            ],
        ),
        (
            "B. Acceso, comprensión y navegación inicial",
            [
                ("Facilidad para entender la propuesta de la plataforma al ingresar", "La propuesta se comprendió favorablemente: 88,9% la calificó como fácil de entender y 11,1% como muy fácil. No se registraron valoraciones negativas en esta pregunta, lo que sugiere que la portada, el mensaje inicial y la navegación principal comunican adecuadamente el propósito del sistema."),
                ("Facilidad para encontrar una pieza y abrir su detalle", "El 44,4% consideró muy fácil encontrar una pieza, otro 44,4% lo consideró fácil y 11,1% lo calificó como difícil. La tarea principal de consulta fue, por tanto, alcanzable para la mayoría, aunque todavía conviene mantener visibles los accesos al catálogo."),
                ("Ayuda de las instrucciones iniciales para interactuar con el prototipo", "Las instrucciones iniciales ayudaron mucho al 22,2% y bastante al 66,7%; 11,1% las valoró como regulares. La orientación inicial cumple su función, pero puede reforzarse con indicaciones más breves y visuales para las acciones de giro, acercamiento y realidad aumentada."),
                ("Claridad y comprensibilidad general de la plataforma", "La claridad general obtuvo una valoración alta: 88,9% asignó 4 sobre 5 y 11,1% asignó 5 sobre 5. La distribución no presenta valoraciones de 1 a 3, por lo que la estructura visual y el lenguaje utilizado resultaron comprensibles para el grupo evaluado."),
                ("Dificultades encontradas durante la prueba del prototipo", "El 55,6% no encontró dificultades. Entre quienes sí reportaron alguna, 33,3% señaló que fue difícil girar o acercar el modelo y 22,2% indicó que no comprendió alguna instrucción. No se reportaron problemas de carga del modelo ni tiempos excesivos de espera en esta aplicación."),
            ],
        ),
        (
            "C. Interacción con el modelo 3D y realidad aumentada",
            [
                ("Posibilidad de observar e interactuar con el modelo 3D", "El 66,7% pudo observar e interactuar con el modelo 3D sin problemas y 33,3% lo hizo con alguna dificultad. La interacción fue posible para todas las personas encuestadas, aunque una tercera parte todavía requiere mejoras de orientación o de control táctil."),
                ("Facilidad para girar y acercar la pieza en 3D", "En una escala de 1 a 5, 44,4% calificó esta interacción con 4, 33,3% con 3 y 22,2% con 5. La mediana se ubica en 4, con una oportunidad concreta de mejora en la visibilidad de los controles y en las instrucciones para manipular el modelo desde pantallas pequeñas."),
                ("Funcionamiento del botón ‘Ver en tu mesa’", "El 66,7% indicó que el botón funcionó correctamente; 22,2% reportó que no funcionó o no cargó y 11,1% no lo probó. La función resulta prometedora, pero debe conservarse como una opción complementaria y acompañarse de una alternativa visual para los dispositivos que no soporten realidad aumentada."),
                ("Influencia de la realidad aumentada en la confianza para conocer o adquirir la pieza", "Entre las respuestas registradas, 44,4% señaló que la realidad aumentada aumentó mucho su confianza y 22,2% que la aumentó algo. Un 22,2% indicó que no aumentó mucho y 11,1% no pudo probar la función. El efecto percibido es favorable, aunque depende de la compatibilidad del dispositivo y de que la acción sea fácil de iniciar."),
            ],
        ),
        (
            "D. Contenidos culturales, transcripciones y vínculo con artesanos",
            [
                ("Valoración de la información cultural de cada pieza", "La información cultural obtuvo valoraciones de 4 o 5 en 88,9% de las respuestas: 44,4% asignó 4 y 44,4% asignó 5. Solo 11,1% asignó 2. El contenido contextual ayuda a que el modelo 3D no se perciba como un objeto aislado, sino como parte de una historia local."),
                ("Utilidad de las transcripciones en quechua, español e inglés", "Las transcripciones fueron consideradas muy útiles por 55,6% y útiles por 33,3%; 11,1% las consideró poco útiles. La valoración respalda la inclusión de los tres idiomas como recurso de accesibilidad, mediación cultural y atención a visitantes."),
                ("Facilidad para identificar a los artesanos y sus talleres", "El 100% respondió que pudo identificar claramente a los artesanos y sus talleres. Este resultado indica que la sección de artesanos y la información de cada pieza cumplen un papel importante para hacer visible la autoría y el origen territorial."),
                ("Utilidad del botón para ver el taller en Google Maps", "El botón de Maps fue valorado como muy útil por 55,6% y útil por 44,4%. La totalidad de participantes le asignó una valoración positiva, por lo que la georreferenciación hacia Quinua fortalece la conexión entre la consulta digital y la visita o contacto directo."),
            ],
        ),
        (
            "E. Impacto cultural, intención y recomendación",
            [
                ("Contribución de la plataforma a la promoción de la cultura de Quinua", "La contribución cultural recibió una valoración de 5 sobre 5 en el 100% de las respuestas. Este resultado constituye el indicador más consistente del Formulario 2 y muestra que la propuesta fue reconocida como pertinente para difundir la cultura y la artesanía de Quinua."),
                ("Disposición a visitar o contactar a un artesano de Quinua", "Después de usar el prototipo, 33,3% respondió que definitivamente visitaría o contactaría a un artesano, 55,6% que probablemente lo haría y 11,1% se mostró indeciso. No se registraron respuestas de rechazo definitivo, lo que sugiere un potencial favorable de articulación entre plataforma y territorio."),
                ("Probabilidad de recomendar la plataforma en una escala de 0 a 10", "Las respuestas se concentraron en los valores altos: 44,4% eligió 8, 44,4% eligió 9 y 11,1% eligió 10. El promedio descriptivo fue 8,67 sobre 10 y el 100% se ubicó entre 8 y 10, lo que refleja una disposición favorable a recomendar el prototipo."),
            ],
        ),
    ]

    image_index = 1
    figure_number = 16
    for group_title, entries in groups:
        add_paragraph_before(doc, anchor, group_title, bold=True)
        for title, analysis in entries:
            add_caption_before(doc, anchor, title)
            add_image_before(doc, anchor, FORM2_MEDIA / f"image{image_index}.png", width=6.5)
            add_note_before(
                doc,
                anchor,
                "Nota. Elaboración propia a partir del Formulario 2 de evaluación post-prototipo (n = 9). Gráfica generada por el formulario de evaluación y presentada como distribución descriptiva de las respuestas.",
            )
            add_result_before(doc, anchor, analysis)
            image_index += 1
            figure_number += 1

    add_paragraph_before(doc, anchor, "Evidencia visual del prototipo presentado", bold=True)
    add_result_before(
        doc,
        anchor,
        "Para documentar qué observaron las personas encuestadas, se incorporan capturas reales tomadas desde un teléfono móvil durante el recorrido del prototipo. Las imágenes muestran la portada, el catálogo, la sección de artesanos y las principales funciones de la ficha de pieza.",
    )

    capture_titles = [
        "Portada móvil con presentación trilingüe, acceso al catálogo e imagen del Obelisco de Quinua",
        "Catálogo móvil de piezas con imagen de referencia y acceso al detalle",
        "Sección móvil de artesanos registrados y enlaces al taller o a la pieza",
        "Ficha móvil de la pieza con modelo de referencia y acceso a la interacción 3D",
        "Sección de audios y transcripciones en quechua, español e inglés",
        "Controles móviles para explorar el modelo 3D, consultar dimensiones y usar ‘Ver en tu mesa’",
        "Información de la pieza, datos del taller, solicitud y enlace para ver el taller en Maps",
    ]
    for index, title in enumerate(capture_titles, start=1):
        add_caption_before(doc, anchor, title)
        add_image_before(doc, anchor, CAPTURES / f"{index}.jpeg", width=3.2)
        add_note_before(
            doc,
            anchor,
            "Nota. Captura real del prototipo Quinua 3D tomada desde un teléfono móvil durante la prueba post-prototipo.",
        )

    add_result_before(
        doc,
        anchor,
        "En conjunto, el Formulario 2 muestra una recepción favorable del prototipo en claridad, valor cultural, identificación de artesanos, utilidad de Maps y disposición a recomendar. Las principales oportunidades de mejora se concentran en la manipulación táctil del modelo 3D y en la compatibilidad de la realidad aumentada; por ello, la experiencia debe mantener instrucciones visibles y alternativas de consulta cuando el dispositivo no permita proyectar la pieza.",
    )

    doc.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
