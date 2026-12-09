import type { LocaleContent } from "./types";

const es: LocaleContent = {
  lang: "es",
  nativeName: "Español",
  dir: "ltr",
  ogLocale: "es_ES",
  ui: {
    skipToContent: "Saltar al contenido",
    navGuide: "Guía del examen",
    navGlossary: "Glosario",
    languageLabel: "Idioma",
    otherPageLabel: "Guías en español",
    footerDisclaimer:
      "Material de estudio independiente. Sin relación con el Chartered Institute of Linguists (CIOL) ni respaldado por él.",
    englishSite: "Sitio en inglés",
    glossaryTableNote:
      "En el examen y en el tribunal se usa el término en inglés, así que apréndelo tal como está escrito.",
    colEnglish: "Inglés",
    colTerm: "En español",
    colNote: "Nota de uso",
    ctaButton: "Descargar en el App Store",
    updated: "Actualizado",
  },
  guide: {
    title: "Guía del DPSI Law: cómo preparar el examen de intérprete",
    description:
      "Qué es el DPSI Law de CIOL, las cinco unidades, Magistrates' Court y Crown Court, la comisaría y una rutina diaria para preparar el examen en español.",
    h1: "DPSI Law: guía para preparar el examen de interpretación jurídica en el Reino Unido",
    standfirst:
      "Cómo es el examen, qué diferencia a los dos niveles de tribunal, qué pasa en una comisaría y cómo organizar 30 o 40 minutos al día. Escrito para quien ya habla bien inglés y vive en el Reino Unido.",
    sections: [
      {
        id: "scene",
        heading: "El examen, los tribunales, la comisaría y una rutina, en un solo sitio",
        paragraphs: [
          "Empieza el juego de roles por videollamada. El examinador hace de agente de policía o de abogado y dice algo con la palabra «remand» o «bail». No hay tiempo de preparación. Tú tienes «fianza» en la punta de la lengua, y dudas.",
          "Esa duda es el problema. El término inglés y el concepto británico exacto no coinciden con la palabra española más cercana, y en España y en Latinoamérica hay tribunales con nombres parecidos (juzgado de paz, tribunal de lo penal, fiscalía) que no son equivalentes de los británicos. Si traduces por parecido, fallas.",
          "Esta guía te da cuatro cosas: el examen explicado en lenguaje llano, los dos niveles de tribunal en Inglaterra y Gales, el funcionamiento de una comisaría y una rutina diaria. Los términos concretos están en la página del [[glosario]], con una nota de uso para cada uno.",
        ],
      },
      {
        id: "what-it-is",
        heading: "Qué es el DPSI y cómo se examina",
        paragraphs: [
          "El DPSI es el Level 6 Diploma in Public Service Interpreting de CIOL Qualifications, el organismo certificador del Chartered Institute of Linguists (CIOL). Tiene dos itinerarios, Law (jurídico) o Health (sanitario), y eliges uno al inscribirte. Esta guía es del itinerario Law.",
          "El examen se hace en línea, desde casa, a través del Virtual Centre de CIOL. Tienes que tener la cámara encendida, te piden una identificación con foto por la cámara y todo se graba.",
          "Son cinco unidades y hay que aprobar las cinco, en el orden que quieras, en un plazo de tres años. El año en que apruebas la primera unidad cuenta como el primero. Cada unidad aprobada recibe una nota: Pass, Merit o Distinction.",
          "En la convocatoria de noviembre de 2026 el español estaba en la lista de Law. Pero CIOL se reserva el derecho de no convocar el examen en un idioma concreto, así que consulta la lista cada año antes de planificar nada. CIOL no publica porcentajes de aprobados ni una nota mínima, y aquí no te vamos a dar ninguno.",
        ],
      },
      {
        id: "five-units",
        heading: "Las cinco unidades una por una",
        paragraphs: [
          "Las unidades 01, 02 y 03 son orales y las 04 y 05 son escritas.",
        ],
        list: [
          "Unit 01, interpretación consecutiva y simultánea. Oral, por Microsoft Teams, con un interlocutor en directo. Parte A: juego de roles en consecutiva, de unos 20 minutos, con un hablante de inglés y un hablante de español (el examinador hace los dos papeles). Parte B: simultánea, de unos 10 minutos, con dos grabaciones, una al inglés y otra desde el inglés. No se puede pedir que vayan más despacio ni que repitan, y no hace falta hacer chuchotage. Los temas de los juegos de roles se suelen conocer unas dos o tres semanas antes del examen, y el día del examen no hay tiempo de preparación.",
          "Unit 02, traducción a la vista al inglés. Oral y grabada.",
          "Unit 03, traducción a la vista del inglés al español. En el ejemplo publicado por CIOL tienes 5 minutos para leer el texto sin tomar notas y hasta 5 minutos para decirlo en voz alta, grabado. El texto del ejemplo era una declaración de testigo. Es el formato del ejemplo publicado y el actual puede ser distinto, así que compruébalo en CIOL.",
          "Unit 04, traducción escrita al inglés. Nivel 5, texto de registro semiformal.",
          "Unit 05, traducción escrita del inglés al español. Nivel 5. El ejemplo publicado da 1 hora y 10 minutos y usa como texto las palabras de un juez al dictar sentencia (sentencing remarks).",
        ],
        after:
          "En las unidades escritas puedes usar diccionarios y glosarios en papel y tu propio banco de palabras impreso. No se permiten diccionarios electrónicos, ni aparatos que guarden información o se conecten a internet, ni apuntes de un curso o tutor. Corrector ortográfico y herramientas de traducción, apagados. Cada unidad se puntúa en tres aspectos: exactitud e integridad, ejecución o competencia (en la Unit 01 incluye el cambio de idioma, el tono, mantenerte imparcial e intervenir solo cuando hace falta) y vocabulario, gramática y pronunciación.",
      },
      {
        id: "courts",
        heading: "Magistrates' Court y Crown Court: qué hace cada uno",
        paragraphs: [
          "Todo caso penal empieza en el [[Magistrates' Court]], y allí termina la mayoría. Lo juzgan normalmente tres magistrados no letrados (voluntarios, no abogados) asesorados por un legal adviser, o un district judge que actúa solo. No hay jurado. Se ven los delitos leves (summary offences) y los either-way offences que se quedan allí, y si el caso es grave pueden enviarlo al Crown Court.",
          "El [[Crown Court]] tiene un juez y un jurado de doce personas. Ve los indictable offences (los graves) y los either-way offences que el Magistrates' Court envía o que el acusado decide llevar a jurado. Allí se dicta la condena en los casos graves, y también se ven los recursos contra decisiones del Magistrates' Court.",
          "Por tipo de delito: summary offence es leve y solo va al Magistrates' Court, either-way offence puede ir a cualquiera de los dos e indictable offence es grave y va al Crown Court. Ojo con «sumario»: en España es una fase de la instrucción y no tiene que ver con summary.",
          "No traduzcas «remand», «bail» ni «adjournment» con la palabra cotidiana más cercana. «Bail» tampoco es «parole», y el informe de los examinadores menciona justo esa confusión. No inventes un calco para los tribunales: explica el concepto y deja el nombre inglés. Si en el examen te topas con un término que no sabes pasar, parafrasea con exactitud o deja el término inglés reconocido con una explicación breve. Inventar una palabra es lo peor que puedes hacer.",
        ],
      },
      {
        id: "police-station",
        heading: "La comisaría: detención, abogado y advertencia",
        paragraphs: [
          "En una comisaría inglesa, tras la detención (arrest), el custody sergeant decide si se mantiene a la persona detenida y le explica sus derechos. Uno de ellos es el derecho a un abogado: el duty solicitor, que es gratuito. Después puede haber un interrogatorio bajo advertencia (interview under caution).",
          "La advertencia viene de la ley PACE (Police and Criminal Evidence Act 1984). Su texto en Inglaterra y Gales es: «You do not have to say anything. But it may harm your defence if you do not mention when questioned something which you later rely on in court. Anything you do say may be given in evidence.»",
          "Cada frase hace una cosa. La primera dice que no está obligado a declarar. La segunda avisa de que callar algo en el interrogatorio y alegarlo después en el juicio puede perjudicar su defensa. La tercera dice que lo que diga puede usarse como prueba. Como intérprete la traduces entera, sin simplificarla. Responder «no comment» es una respuesta legal.",
          "Si el detenido es menor de 18 años o un adulto vulnerable, tiene que estar presente un appropriate adult, que lo acompaña y no es ni su abogado ni el intérprete.",
          "Tu papel: interpretas todo lo que se dice, en primera persona, y no aconsejas nunca. Si no oyes bien o necesitas una aclaración, lo dices, y explicas en los dos idiomas por qué intervienes. Los juegos de roles del examen pueden ser en una comisaría o en una reunión con un abogado. Los ejemplos de noviembre de 2026 fueron un interrogatorio policial por un incendio provocado y un duty solicitor con una mujer detenida. No significa que esos vayan a ser tus temas.",
        ],
      },
      {
        id: "where-marks-go",
        heading: "Dónde se pierden puntos, según los informes publicados",
        paragraphs: [
          "CIOL publicó en junio de 2026 un informe de examinadores sobre las unidades escritas en varios idiomas. No existe un informe público equivalente para las unidades orales. Los informes mencionan sobre todo estos fallos: poco conocimiento jurídico (el informe de farsi para Law lo llama la «principal debilidad»), términos legales traducidos al pie de la letra en vez de con el equivalente jurídico aceptado, confusión entre términos casi equivalentes (el informe de español cita bail y parole y la terminología del Crown Court), calcos, omisión de matizadores, fechas y nombres, registro que cambia, paráfrasis excesiva y falta de revisión al final.",
          "Los mismos informes aconsejan usar diccionarios jurídicos, glosarios bilingües, textos jurídicos paralelos y exámenes de convocatorias anteriores.",
          "Un ejemplo: la palabra «liberar» o «soltar». En inglés, que a alguien lo suelten esconde conceptos distintos: «released on bail» (en libertad hasta su próxima comparecencia, con o sin condiciones), «released under investigation» (en libertad mientras la policía sigue investigando, sin fecha fijada) y «released» tras cumplir una condena. En español los tres caben en «puesto en libertad», y ahí está la trampa.",
          "Otra: «fianza» no es «bail». La fianza es una suma de dinero, y el bail británico es la libertad hasta la siguiente vista, que puede imponerse con condiciones y sin dinero. Y «libertad condicional» tampoco es «bail»: se parece más a parole.",
        ],
      },
      {
        id: "daily-routine",
        heading: "Una rutina de 30 a 40 minutos al día",
        paragraphs: [
          "Esta es una rutina que puedes hacer a diario.",
        ],
        list: [
          "10 minutos: 8 a 10 términos jurídicos con tarjetas. Repítelos al día siguiente, a los 3 días y a los 7 (repetición espaciada).",
          "10 minutos: lee en voz alta un texto corto real del Reino Unido (un listado de un tribunal, unas sentencing remarks de judiciary.uk o una declaración de testigo de un ejemplo) y tradúcelo a la vista al español con un cronómetro.",
          "10 minutos: interpreta en consecutiva y en tramos cortos un diálogo grabado, o uno que hayas preparado tú. Grábate y escucha qué omites: números, fechas, nombres y matizadores.",
          "5 minutos: apunta 3 términos nuevos, con el concepto británico exacto, en tu propio banco de palabras. En papel, porque puedes llevarlo a las unidades escritas.",
        ],
        after:
          "Dos veces por semana haz una simulación completa con tiempo. Mucha gente planifica empezar unos tres meses antes de la convocatoria. Y esta semana elige una sola cosa: por ejemplo, apuntar los 10 primeros términos de la lista, o grabarte 10 minutos en consecutiva.",
      },
      {
        id: "dates-and-fees",
        heading: "Antes de inscribirte: fechas y tarifas",
        paragraphs: [
          "Law se convoca dos veces al año, en junio y en noviembre. La inscripción para junio de 2027 abre en enero de 2027, y CIOL publica entonces la lista de idiomas. Hay un número mínimo de candidatos por idioma, así que inscríbete pronto.",
          "Tarifas que CIOL mostraba en diciembre de 2026: £300 la Unit 01, £250 cada una de las Units 02 a 05, y £995 por las cinco o por cualquier combinación de cuatro unidades. Comprueba en CIOL las de 2027.",
          "Aprobar te permite solicitar el registro en el NRPSI y trabajar en tribunales a través del marco del Ministry of Justice. Además se pide experiencia, medida en horas. Los detalles están en la página CIOL Qualifications DPSI page (ciol.org.uk). No hay que fiarse de fechas límite que no estén en esa página.",
        ],
      },
    ],
    ctaTitle: "Practica con la app DPSI Law",
    ctaBody:
      "La app es gratuita en iPhone e incluye tarjetas de repetición espaciada de términos jurídicos, mazos y escenarios generados con IA, más de 40 diálogos de tribunal y comisaría con reproducción tipo karaoke, que puedes pausar y grabarte interpretándolos, además de rachas y cuenta atrás del examen. La app está en inglés y no garantiza el aprobado.",
    glossaryLink: "Ver el glosario inglés-español",
  },
  glossary: {
    title: "Glosario de términos jurídicos y policiales del Reino Unido para el DPSI",
    description:
      "57 términos del tribunal y la comisaría británicos en inglés y español, con una nota de uso: bail, remand, Crown Court, PACE y falsos amigos habituales.",
    h1: "Glosario inglés-español para el DPSI Law",
    standfirst:
      "57 términos del sistema penal de Inglaterra y Gales, con su equivalente o explicación en español y una nota breve de uso real.",
    howToUse: [
      "Muchos conceptos británicos no tienen un equivalente exacto en español. Cuando no lo hay, en la columna «En español» verás una explicación con el término inglés entre paréntesis, y no una traducción inventada.",
      "Ten cuidado con los falsos amigos: fianza, libertad condicional, sumario, caution. Aprende el término inglés y el concepto, y después la forma de decirlo en español.",
    ],
    entries: [
      {
        id: "bail",
        term: "Libertad provisional hasta la siguiente comparecencia (bail)",
        note: "No es la «fianza» en dinero: en el Reino Unido puede concederse sin pagar nada y con o sin condiciones, y tampoco es «libertad condicional» (parole).",
      },
      {
        id: "unconditional-bail",
        term: "Libertad provisional sin condiciones (unconditional bail)",
        note: "El acusado queda libre y solo tiene que presentarse en la fecha de la próxima vista.",
      },
      {
        id: "conditional-bail",
        term: "Libertad provisional con condiciones (conditional bail)",
        note: "Las condiciones típicas son vivir en una dirección, respetar un toque de queda, presentarse en comisaría o no contactar con el testigo.",
      },
      {
        id: "remand-in-custody",
        term: "Prisión preventiva hasta la próxima vista (remand in custody)",
        note: "Es una decisión del tribunal de mantener preso al acusado mientras llega el juicio; no se traduce con «remitir».",
      },
      {
        id: "adjournment",
        term: "Aplazamiento de la vista (adjournment)",
        note: "El tribunal suspende el caso y fija otra fecha, a menudo para recibir más pruebas.",
      },
      {
        id: "indictment",
        term: "Acusación formal escrita ante el Crown Court (indictment)",
        note: "Es el documento con los cargos en un juicio con jurado; no confundir con «sumario» ni con indictable offence.",
      },
      {
        id: "summons",
        term: "Citación para comparecer ante el tribunal (summons)",
        note: "Se envía por escrito a quien no está detenido y no equivale a una orden de detención.",
      },
      {
        id: "charge-sheet",
        term: "Hoja de cargos policial (charge sheet)",
        note: "Documento de la comisaría que recoge el delito del que se acusa a la persona y la fecha de su primera comparecencia.",
      },
      {
        id: "magistrates-court",
        term: "Tribunal penal de primera instancia con magistrados no letrados (Magistrates' Court)",
        note: "No es un «juzgado de paz» ni equivale a un juzgado de lo penal español; allí se tramita todo caso penal al empezar.",
      },
      {
        id: "crown-court",
        term: "Tribunal con juez y jurado para delitos graves (Crown Court)",
        note: "Su nombre no tiene nada que ver con la Audiencia ni con el tribunal de lo penal; se dice «Crown Court» y se explica.",
      },
      {
        id: "cps",
        term: "Organismo público que decide si se acusa y lleva la acusación (Crown Prosecution Service, CPS)",
        note: "No es la fiscalía española: no dirige la investigación y decide a partir de lo que le pasa la policía.",
      },
      {
        id: "duty-solicitor",
        term: "Abogado de guardia, gratuito en comisaría (duty solicitor)",
        note: "Es independiente de la policía y se ofrece al detenido antes del interrogatorio.",
      },
      {
        id: "mitigation",
        term: "Alegaciones en atenuación de la pena (mitigation)",
        note: "La defensa las presenta tras la declaración de culpabilidad o la condena para pedir una pena más baja.",
      },
      {
        id: "aggravating-factors",
        term: "Circunstancias agravantes (aggravating factors)",
        note: "El tribunal las tiene en cuenta para aumentar la pena, por ejemplo un ataque contra una persona vulnerable.",
      },
      {
        id: "guilty-plea",
        term: "Declaración de culpabilidad (guilty plea)",
        note: "Se pregunta al acusado al empezar el caso; reconocer los hechos pronto puede reducir la pena.",
      },
      {
        id: "not-guilty-plea",
        term: "Declaración de no culpabilidad (not guilty plea)",
        note: "Significa que el acusado niega el cargo y pide un juicio, no que afirme ser inocente.",
      },
      {
        id: "caution-pace",
        term: "Advertencia de derechos antes del interrogatorio, ley PACE (caution)",
        note: "Se traduce entera y sin resumir; no es una «amonestación», que es otro uso de caution, una salida extrajudicial.",
      },
      {
        id: "breach-of-bail",
        term: "Incumplimiento de la libertad provisional (breach of bail)",
        note: "Puede ser no presentarse a la vista o saltarse una condición, y puede llevar a una nueva detención.",
      },
      {
        id: "suspended-sentence",
        term: "Pena de prisión suspendida (suspended sentence)",
        note: "El condenado solo entra en prisión si comete otro delito o incumple lo que le impone el tribunal.",
      },
      {
        id: "community-order",
        term: "Pena comunitaria con requisitos supervisados (community order)",
        note: "Sustituye a la prisión e incluye cosas como trabajo no remunerado, tratamiento o supervisión de probation.",
      },
      {
        id: "custodial-sentence",
        term: "Pena de prisión (custodial sentence)",
        note: "Se contrapone a la community order o a la multa.",
      },
      {
        id: "hearsay",
        term: "Prueba de referencia, testimonio de oídas (hearsay)",
        note: "Lo que alguien cuenta que otra persona dijo; la ley la admite solo en algunos casos.",
      },
      {
        id: "cross-examination",
        term: "Contrainterrogatorio (cross-examination)",
        note: "Lo hace la parte contraria al testigo, y puede incluir preguntas sugestivas que hay que interpretar con el mismo tono.",
      },
      {
        id: "witness-statement",
        term: "Declaración escrita de un testigo (witness statement)",
        note: "Lleva firma y una frase en la que el testigo confirma que es verdad; puede salir en la traducción a la vista.",
      },
      {
        id: "victim-personal-statement",
        term: "Declaración de la víctima sobre cómo le ha afectado el delito (victim personal statement)",
        note: "Se lee al tribunal antes de la pena; no hay una sola palabra española para ello.",
      },
      {
        id: "restraint-order",
        term: "Orden de inmovilización de bienes en un procedimiento de decomiso (restraint order)",
        note: "No es una orden de alejamiento: eso es un restraining order, otro término que se confunde con este.",
      },
      {
        id: "binding-over",
        term: "Compromiso ante el tribunal de mantener el orden bajo pena de pagar una suma (binding over)",
        note: "No hay equivalente español de una sola palabra; se explica y se deja el término inglés.",
      },
      {
        id: "probation",
        term: "Supervisión por el servicio de probation (probation)",
        note: "Falso amigo de «libertad condicional»: aquí se supervisa a quien cumple una community order o sale de prisión.",
      },
      {
        id: "disclosure",
        term: "Deber de revelar a la defensa las pruebas del caso (disclosure)",
        note: "No significa «divulgación» pública; es el reparto de material entre las partes antes del juicio.",
      },
      {
        id: "legal-aid",
        term: "Asistencia jurídica gratuita (legal aid)",
        note: "Depende de los ingresos del solicitante, salvo en comisaría, donde el duty solicitor es gratuito para todos.",
      },
      {
        id: "either-way-offence",
        term: "Delito que puede juzgarse en cualquiera de los dos tribunales (either-way offence)",
        note: "Un ejemplo es el robo; el acusado puede elegir un juicio con jurado en el Crown Court.",
      },
      {
        id: "summary-offence",
        term: "Delito leve, solo para el Magistrates' Court (summary offence)",
        note: "Falso amigo de «sumario», que en España es una fase de la instrucción.",
      },
      {
        id: "indictable-offence",
        term: "Delito grave que se juzga en el Crown Court (indictable offence)",
        note: "Se corresponde con delitos como el homicidio o la violación; no confundir con indictment.",
      },
      {
        id: "acquittal",
        term: "Absolución (acquittal)",
        note: "El tribunal o el jurado declara que el acusado no es culpable, y esa persona queda libre.",
      },
      {
        id: "conviction",
        term: "Declaración de culpabilidad por el tribunal (conviction)",
        note: "Es el hecho de ser hallado culpable, y va antes de la pena (sentence); en español «condena» suele significar la pena, así que ten cuidado.",
      },
      {
        id: "appeal",
        term: "Recurso (appeal)",
        note: "Un recurso contra una condena del Magistrates' Court se ve en el Crown Court.",
      },
      {
        id: "warrant",
        term: "Orden judicial de detención o de registro (warrant)",
        note: "Se aclara de cuál se trata: de detención (warrant for arrest) o de registro (search warrant).",
      },
      {
        id: "arrest",
        term: "Detención (arrest)",
        note: "La policía la acompaña de la advertencia de derechos y la persona se lleva a comisaría.",
      },
      {
        id: "custody-sergeant",
        term: "Sargento responsable de los detenidos en la comisaría (custody sergeant)",
        note: "Decide si se mantiene la detención y explica al detenido sus derechos; es una función, no solo un rango.",
      },
      {
        id: "appropriate-adult",
        term: "Adulto de apoyo para menores y adultos vulnerables (appropriate adult)",
        note: "Está presente durante el interrogatorio y no es el abogado ni el intérprete.",
      },
      {
        id: "interpreters-oath",
        term: "Juramento o promesa del intérprete (interpreter's oath)",
        note: "Se hace al comenzar ante el tribunal y obliga a interpretar fielmente todo lo que se dice.",
      },
      {
        id: "defendant",
        term: "Acusado (defendant)",
        note: "En la comisaría se habla de suspect, el sospechoso; en el tribunal, de defendant.",
      },
      {
        id: "prosecution",
        term: "Acusación (prosecution)",
        note: "Normalmente la representa el CPS, y en el Crown Court un barrister que se ocupa del caso.",
      },
      {
        id: "defence",
        term: "Defensa (defence)",
        note: "Son el acusado y su abogado, y también se llama así a los argumentos que presentan.",
      },
      {
        id: "solicitor",
        term: "Abogado que asesora directamente al cliente (solicitor)",
        note: "Suele preparar el caso y contratar a un barrister para el juicio en tribunales superiores.",
      },
      {
        id: "barrister",
        term: "Abogado que actúa ante los tribunales superiores (barrister)",
        note: "Lo contrata normalmente un solicitor, y no se trata directamente con el cliente en la mayoría de casos.",
      },
      {
        id: "judge",
        term: "Juez (judge)",
        note: "En el Crown Court se le trata de «Your Honour»; no son lo mismo el juez y los magistrados no letrados.",
      },
      {
        id: "jury",
        term: "Jurado (jury)",
        note: "Son doce personas en el Crown Court; deciden los hechos y el veredicto, y el juez fija la pena.",
      },
      {
        id: "verdict",
        term: "Veredicto (verdict)",
        note: "Es la decisión del jurado: guilty o not guilty.",
      },
      {
        id: "sentence",
        term: "Pena impuesta, condena (sentence)",
        note: "Es lo que decide el juez tras la declaración de culpabilidad o el veredicto, y puede ser prisión, multa o una community order.",
      },
      {
        id: "fine",
        term: "Multa (fine)",
        note: "Una pena habitual en el Magistrates' Court, y se paga en un plazo que fija el tribunal.",
      },
      {
        id: "examination-in-chief",
        term: "Interrogatorio directo del testigo por quien lo propone (examination-in-chief)",
        note: "Va antes de la cross-examination y no admite preguntas sugestivas.",
      },
      {
        id: "right-to-silence",
        term: "Derecho a guardar silencio (right to silence)",
        note: "En el Reino Unido callar puede perjudicar la defensa en el juicio, como avisa la segunda frase de la caution.",
      },
      {
        id: "charge",
        term: "Imputación formal de un delito (charge)",
        note: "Es el acto por el que se acusa a la persona de un delito concreto; también se usa como verbo, «to be charged».",
      },
      {
        id: "parole",
        term: "Libertad anticipada con licencia, decidida por la Parole Board (parole)",
        note: "Se parece a la «libertad condicional», pero no es bail (antes del juicio) ni probation (supervisión).",
      },
      {
        id: "pre-sentence-report",
        term: "Informe previo a la pena, elaborado por probation (pre-sentence report)",
        note: "El juez lo usa para decidir qué pena imponer y suele hablar de la situación personal del acusado.",
      },
      {
        id: "legal-adviser",
        term: "Asesor jurídico del tribunal (legal adviser)",
        note: "Asesora sobre la ley a los magistrados no letrados; no defiende ni acusa y no es un juez.",
      },
    ],
    ctaTitle:
      "Practica estos términos con tarjetas de repetición espaciada y ejercicios de tribunal. Gratis en iPhone.",
    ctaBody:
      "La app DPSI Law está en inglés e incluye más de 40 diálogos de tribunal y comisaría que puedes pausar y grabarte interpretando.",
    guideLink: "Leer la guía del examen",
  },
};

export default es;
