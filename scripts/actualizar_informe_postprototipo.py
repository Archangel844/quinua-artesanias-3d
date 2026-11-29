from pathlib import Path
from copy import deepcopy

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches
from docx.text.paragraph import Paragraph


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Tesis_Quinua_3D_IEEE.docx"
OUTPUT = ROOT / "Tesis_Quinua_3D_IEEE_actualizado.docx"
DESKTOP_CAPTURE = Path(r"C:\Users\chave\AppData\Local\Temp\codex-clipboard-81c60807-921c-4496-b49d-2b764fd33338.png")
MOBILE_CAPTURE = Path(r"C:\Users\chave\Downloads\WhatsApp Image 2026-10-12 at 17.37.07.jpeg")


def insert_paragraph_after(anchor, text="", style=None):
    new_p = deepcopy(anchor._p)
    for child in list(new_p):
        new_p.remove(child)
    anchor._p.addnext(new_p)
    paragraph = Paragraph(new_p, anchor._parent)
    if style:
        paragraph.style = style
    if text:
        paragraph.add_run(text)
    return paragraph


def insert_picture_after(anchor, path, width_inches):
    paragraph = insert_paragraph_after(anchor)
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    paragraph.add_run().add_picture(str(path), width=Inches(width_inches))
    return paragraph


def main():
    doc = Document(SOURCE)
    paragraphs = doc.paragraphs
    anchor = paragraphs[378]

    anchor = insert_paragraph_after(
        anchor,
        "3.4.2 Resultados de la evaluación post-prototipo",
        "Heading 3",
    )
    anchor = insert_paragraph_after(
        anchor,
        "Después de utilizar el prototipo funcional Quinua 3D, se administró el Formulario 2 post-prototipo a 9 participantes. A diferencia del Formulario 1, que recogió expectativas antes de la interacción, este instrumento examinó la experiencia observada después de navegar el catálogo, abrir una pieza, interactuar con el modelo 3D, revisar la información cultural, identificar el taller y probar las funciones de realidad aumentada y geolocalización cuando estuvieron disponibles. Las respuestas se presentan como evidencia descriptiva de esta aplicación piloto y no como estimaciones generalizables.",
    )
    anchor = insert_paragraph_after(
        anchor,
        "Para contextualizar las respuestas, se presentó la misma versión del prototipo en computadora y teléfono móvil. La portada mantuvo el acceso directo sin registro, el catálogo de piezas de Quinua, la ficha cultural, el visor 3D, las transcripciones y los accesos a los artesanos y a Google Maps.",
    )

    anchor = insert_paragraph_after(anchor, "Evidencia visual del prototipo presentado", "Heading 4")
    anchor = insert_picture_after(anchor, DESKTOP_CAPTURE, 3.05)
    anchor = insert_paragraph_after(anchor, "Captura del prototipo en computadora: portada, presentación trilingüe y acceso al catálogo.", "FiguraNumero")
    anchor = insert_paragraph_after(anchor, "Nota. Captura real de la versión funcional mostrada a los participantes del Formulario 2.", "FigureNote")
    anchor = insert_picture_after(anchor, MOBILE_CAPTURE, 2.05)
    anchor = insert_paragraph_after(anchor, "Captura del prototipo en teléfono móvil: adaptación responsive de la portada y acceso a la imagen de Quinua.", "FiguraNumero")
    anchor = insert_paragraph_after(anchor, "Nota. Captura real de la versión funcional mostrada a los participantes del Formulario 2.", "FigureNote")

    anchor = insert_paragraph_after(
        anchor,
        "Los resultados iniciales muestran una percepción favorable de la accesibilidad: el 88.9% calificó como fácil el ingreso a la plataforma y el 88.9% valoró con 4 sobre 5 la claridad general, mientras que el 11.1% restante asignó 5. Además, el 77.8% indicó que las instrucciones iniciales ayudaron mucho o bastante. Estos datos sugieren que la inducción implementada responde a una necesidad identificada en el diagnóstico previo, aunque todavía conviene mantenerla visible para quienes requieren orientación adicional.",
    )
    anchor = insert_paragraph_after(
        anchor,
        "En la interacción tridimensional, el 66.7% manifestó poder observar o interactuar con el modelo sin problemas y el 33.3% reportó alguna dificultad. La facilidad para girar o acercar la pieza concentró sus respuestas en los valores 3, 4 y 5, con predominio del valor 4 (44.4%). La función «Ver en tu mesa» fue utilizada correctamente por el 66.7%; el resto corresponde a participantes que reportaron limitaciones de compatibilidad o dificultad, por lo que la realidad aumentada debe interpretarse separando funcionamiento, disponibilidad del dispositivo y comprensión de la acción.",
    )
    anchor = insert_paragraph_after(
        anchor,
        "La dimensión cultural y de contacto obtuvo resultados especialmente favorables: el 88.9% calificó con 4 o 5 el valor de la información cultural; el 88.9% consideró útiles o muy útiles las transcripciones; el 100% indicó que pudo identificar claramente a los artesanos y sus talleres; y el 100% valoró con 5 la contribución de la plataforma a la promoción de la cultura de Quinua. El botón de Google Maps fue considerado útil o muy útil por el 100% de las respuestas válidas.",
    )
    anchor = insert_paragraph_after(
        anchor,
        "Finalmente, las nueve respuestas se ubicaron entre 8 y 10 en la escala de recomendación de 0 a 10: cuatro participantes eligieron 8, cuatro eligieron 9 y uno eligió 10. Asimismo, el 88.9% manifestó que probablemente o definitivamente visitaría o contactaría a un artesano de Quinua. Estos resultados respaldan la pertinencia cultural y la utilidad percibida del prototipo, pero deben leerse como una primera comprobación de uso con una muestra pequeña y disponible; no demuestran por sí solos impacto comercial, aumento de ventas ni aceptación de toda la población.",
    )
    anchor = insert_paragraph_after(
        anchor,
        "En conjunto, el Formulario 2 complementa el diagnóstico del Formulario 1: las expectativas iniciales se contrastan ahora con una experiencia concreta. Las principales oportunidades de mejora son reforzar las instrucciones del visor 3D, diferenciar los problemas de interacción de las limitaciones del dispositivo para RA y conservar visibles las transcripciones, la identificación del artesano y el enlace de ubicación. Estos hallazgos se incorporan como evidencia formativa para la siguiente iteración del prototipo.",
    )

    doc.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
