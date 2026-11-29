/**
 * Crea el formulario post-prototipo de la plataforma Quinua 3D.
 *
 * Uso:
 * 1. Abre https://script.google.com/ e inicia un proyecto nuevo.
 * 2. Pega este archivo completo en el editor.
 * 3. Ejecuta crearFormularioPostPrototipo y autoriza los permisos.
 * 4. Revisa los enlaces que apareceran en el registro de ejecucion.
 *
 * El formulario se crea sin recopilar correos y sin exigir inicio de sesion
 * a los participantes.
 */

function crearFormularioPostPrototipo() {
  var form = FormApp.create('Evaluacion post-prototipo - Plataforma Quinua 3D');

  form.setDescription(
    'Gracias por probar el prototipo de la plataforma web interactiva 3D de Quinua.\n\n' +
    'Responde este formulario despues de explorar el catalogo, abrir una pieza, ' +
    'interactuar con el modelo 3D, revisar la informacion cultural y probar las ' +
    'opciones disponibles. Tus respuestas seran usadas con fines academicos y ' +
    'para mejorar la experiencia.'
  );
  form.setConfirmationMessage('Gracias por evaluar el prototipo de Quinua 3D. Tu respuesta fue registrada.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  // La cuenta puede dejar el formulario publico por defecto. El metodo
  // setRequireLogin esta obsoleto y algunas cuentas ya no lo soportan.

  // Datos generales del participante.
  form.addSectionHeaderItem()
    .setTitle('1. Datos generales')
    .setHelpText('Estas preguntas son opcionales y sirven para interpretar los resultados.');

  form.addMultipleChoiceItem()
    .setTitle('¿Cuál es su relación principal con Quinua y su cultura?')
    .setChoiceValues([
      'Vivo en Quinua o en la provincia de Huamanga',
      'Soy artesano(a) o trabajo con artesanía',
      'Soy visitante o turista',
      'Soy estudiante o investigador(a)',
      'Tengo otra relación'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Con qué frecuencia consulta o adquiere artesanías y piezas culturales?')
    .setChoiceValues([
      'Frecuentemente (multiples veces al año)',
      'Ocasionalmente (durante viajes o fechas especiales)',
      'Rara vez',
      'Nunca'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Desde qué dispositivo probó principalmente el prototipo?')
    .setChoiceValues(['Celular', 'Tablet', 'Computadora o laptop'])
    .setRequired(true);

  // Experiencia de uso.
  form.addPageBreakItem()
    .setTitle('2. Experiencia de navegación')
    .setHelpText('Responde pensando en lo que realmente ocurrió durante tu prueba.');

  form.addMultipleChoiceItem()
    .setTitle('¿Qué tan fácil fue entender qué ofrece la plataforma al ingresar?')
    .setChoiceValues(['Muy facil', 'Facil', 'Ni facil ni dificil', 'Dificil', 'Muy dificil'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Qué tan facil fue encontrar una pieza y abrir su detalle?')
    .setChoiceValues(['Muy facil', 'Facil', 'Ni facil ni dificil', 'Dificil', 'Muy dificil'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Las instrucciones iniciales le ayudaron a interactuar con el prototipo?')
    .setChoiceValues(['Mucho', 'Bastante', 'Regular', 'Poco', 'Nada'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('En general, ¿qué tan clara y comprensible fue la plataforma?')
    .setBounds(1, 5)
    .setLabels('Nada clara', 'Muy clara')
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('¿Qué dificultades encontró durante la prueba? Seleccione todas las que correspondan.')
    .setChoiceValues([
      'El modelo 3D demoro en cargar',
      'El modelo 3D no aparecio o dejo de aparecer',
      'Fue dificil girar o acercar el modelo',
      'No entendi alguna instruccion o boton',
      'La pagina tardo demasiado en cargar',
      'No encontre dificultades',
      'Otra dificultad'
    ]);

  // Evaluacion del modelo 3D y AR.
  form.addPageBreakItem()
    .setTitle('3. Modelo 3D y realidad aumentada')
    .setHelpText('Si su dispositivo no fue compatible con realidad aumentada, responda segun lo que pudo observar.');

  form.addMultipleChoiceItem()
    .setTitle('¿Pudo observar e interactuar con el modelo 3D?')
    .setChoiceValues([
      'Si, sin problemas',
      'Si, pero con alguna dificultad',
      'Solo pude ver la imagen de referencia',
      'No pude verlo'
    ])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('¿Qué tan util fue poder girar y acercar la pieza en 3D?')
    .setBounds(1, 5)
    .setLabels('Nada util', 'Muy util')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Pudo probar el boton “Ver en tu mesa”?')
    .setChoiceValues([
      'Si, y funciono correctamente',
      'Si, pero no funciono o no cargo',
      'No lo probe',
      'Mi dispositivo no era compatible'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Si probo “Ver en tu mesa”, ¿como influyo en su confianza para conocer o adquirir la pieza?')
    .setChoiceValues([
      'Aumento mucho mi confianza',
      'Aumento algo mi confianza',
      'No cambio mi decision',
      'Disminuyo mi confianza',
      'No pude probar esta funcion'
    ])
    .setRequired(true);

  // Contenido cultural y artesanos.
  form.addPageBreakItem()
    .setTitle('4. Contenido cultural y contacto con artesanos');

  form.addScaleItem()
    .setTitle('¿Que tan valiosa fue la informacion cultural de cada pieza?')
    .setBounds(1, 5)
    .setLabels('Nada valiosa', 'Muy valiosa')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Que tan utiles fueron las transcripciones en Quechua, Espanol e Ingles?')
    .setChoiceValues(['Muy utiles', 'Utiles', 'Poco utiles', 'Nada utiles', 'No las revise'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Pudo identificar a los artesanos y sus talleres?')
    .setChoiceValues([
      'Si, claramente',
      'Si, pero con alguna dificultad',
      'No los encontre',
      'No revise esa seccion'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿El boton para ver el taller en Google Maps le parecio util?')
    .setChoiceValues(['Muy util', 'Util', 'Poco util', 'Nada util', 'No lo use'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('¿Cuanto considera que la plataforma contribuye a promover la cultura de Quinua?')
    .setBounds(1, 5)
    .setLabels('Nada', 'Mucho')
    .setRequired(true);

  // Intencion y evaluacion final.
  form.addPageBreakItem()
    .setTitle('5. Evaluacion final');

  form.addGridItem()
    .setTitle('Indique su nivel de acuerdo con las siguientes afirmaciones.')
    .setRows([
      'La plataforma facilita conocer una pieza antes de visitarla o adquirirla.',
      'La plataforma integra de forma intuitiva el visor 3D, la informacion cultural y el mapa.',
      'Usaria nuevamente esta plataforma para conocer artesanias de Quinua.',
      'Recomendaria esta plataforma a personas interesadas en arte popular y cultura andina.'
    ])
    .setColumns([
      'Totalmente en desacuerdo',
      'En desacuerdo',
      'Ni de acuerdo ni en desacuerdo',
      'De acuerdo',
      'Totalmente de acuerdo'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Despues de usar el prototipo, ¿estaria dispuesto(a) a visitar o contactar a un artesano de Quinua?')
    .setChoiceValues(['Definitivamente si', 'Probablemente si', 'No estoy seguro(a)', 'Probablemente no', 'Definitivamente no'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('En una escala del 0 al 10, ¿que tan probable es que recomiende esta plataforma?')
    .setBounds(0, 10)
    .setLabels('Nada probable', 'Muy probable')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('¿Que fue lo que mas le gusto del prototipo?');

  form.addParagraphTextItem()
    .setTitle('¿Que mejoraria o que funcion adicional agregaria?');

  form.addParagraphTextItem()
    .setTitle('Si tuvo un problema con el modelo 3D, la realidad aumentada o la carga de la pagina, describalo brevemente.');

  // Crea una hoja de respuestas para facilitar el analisis.
  var spreadsheet = SpreadsheetApp.create('Respuestas - Evaluacion post-prototipo Quinua 3D');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());

  Logger.log('Formulario para editar: ' + form.getEditUrl());
  Logger.log('Enlace para responder: ' + form.getPublishedUrl());
  Logger.log('Hoja de respuestas: ' + spreadsheet.getUrl());
}
