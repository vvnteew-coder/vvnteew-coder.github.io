/**
 * Contenido didáctico interactivo - PENA DE MUERTE EN EL PERÚ
 * Basado exclusivamente en el contenido real de los 5 artículos del equipo
 * Sin glosario - solo quiz, reflexiones, FAQ y recursos
 */

export const quizQuestions = [
  {
    id: 1,
    question: 'Según el INEI (julio-diciembre 2025), ¿qué porcentaje de la población peruana consideró a la delincuencia como uno de los principales problemas del país?',
    options: [
      { id: 'a', text: '45,0 %', correct: false },
      { id: 'b', text: '53,7 %', correct: true },
      { id: 'c', text: '62,3 %', correct: false },
      { id: 'd', text: '38,9 %', correct: false }
    ],
    explanation: 'Según el INEI, el 53,7% consideró a la delincuencia como problema principal en julio-diciembre 2025, un incremento frente al 45,0% del mismo periodo de 2024 (Artículo 2: Curioso Arzapalo).',
    relatedArticle: 2
  },
  {
    id: 2,
    question: '¿Qué conclusión alcanzó la investigación de Antaurco Alvarado y Berrospi Arrieta (2015) sobre la pena de muerte en el Perú?',
    options: [
      { id: 'a', text: 'Reduciría significativamente la criminalidad', correct: false },
      { id: 'b', text: 'No reduciría la criminalidad', correct: true },
      { id: 'c', text: 'Solo reduciría delitos de sicariato', correct: false },
      { id: 'd', text: 'Su efecto depende de la región', correct: false }
    ],
    explanation: 'Antaurco Alvarado y Berrospi Arrieta (2015) concluyeron textualmente: "la aplicación de la pena de muerte en el Perú no reduciría la criminalidad" (p. 4). Además, el 75% consideró que existen otros medios de control social más eficientes (Artículo 2).',
    relatedArticle: 2
  },
  {
    id: 3,
    question: 'Según el abogado constitucionalista Heber Campos, ¿qué se requeriría para ampliar la pena de muerte en el Perú?',
    options: [
      { id: 'a', text: 'Solo una ley ordinaria del Congreso', correct: false },
      { id: 'b', text: 'Modificar la Constitución y seguir procedimiento de la Convención Americana de DD.HH.', correct: true },
      { id: 'c', text: 'Un referéndum nacional', correct: false },
      { id: 'd', text: 'Decreto de urgencia del Poder Ejecutivo', correct: false }
    ],
    explanation: 'Según Heber Campos (citado en RPP, 2026), sería necesario modificar la Constitución y seguir un procedimiento relacionado con la Convención Americana de Derechos Humanos (Artículo 1: Rosario Cortez).',
    relatedArticle: 1
  },
  {
    id: 4,
    question: '¿Qué establece el artículo 140 de la Constitución Política del Perú sobre la pena de muerte?',
    options: [
      { id: 'a', text: 'Se prohíbe totalmente la pena de muerte', correct: false },
      { id: 'b', text: 'Solo puede aplicarse por traición a la patria en caso de guerra y por terrorismo', correct: true },
      { id: 'c', text: 'Puede aplicarse para sicariato, extorsión y violación', correct: false },
      { id: 'd', text: 'Se aplica a todos los delitos graves', correct: false }
    ],
    explanation: 'El artículo 140 establece textualmente: "La pena de muerte sólo puede aplicarse por el delito de traición a la Patria en caso de guerra, y el de terrorismo" (Constitución Política del Perú, 1993, art. 140) - Artículo 5: Arauco Quispe.',
    relatedArticle: 5
  },
  {
    id: 5,
    question: '¿Qué argumenta Valle-Riestra González-Olaechea (2025) sobre la Convención Americana y la pena de muerte?',
    options: [
      { id: 'a', text: 'Permite ampliar la pena de muerte a nuevos delitos', correct: false },
      { id: 'b', text: 'Prohíbe absolutamente la extensión de la pena de muerte', correct: true },
      { id: 'c', text: 'Solo la permite para terrorismo', correct: false },
      { id: 'd', text: 'No se pronuncia al respecto', correct: false }
    ],
    explanation: 'Valle-Riestra González-Olaechea (2025) señala que "la Convención prohíbe absolutamente la extensión de la pena de muerte" (p. 270), lo que es relevante para las obligaciones del Perú en el Sistema Interamericano (Artículo 4: Prado Maldonado).',
    relatedArticle: 4
  },
  {
    id: 6,
    question: 'Según Cordini (2014), ¿qué postulan las teorías retributivas sobre la relación entre delito y pena?',
    options: [
      { id: 'a', text: 'La pena debe ser siempre menor al daño causado', correct: false },
      { id: 'b', text: 'La pena debe mantener correspondencia con la gravedad del delito', correct: true },
      { id: 'c', text: 'La pena debe buscar solo la rehabilitación', correct: false },
      { id: 'd', text: 'La pena debe ser igual para todos los delitos graves', correct: false }
    ],
    explanation: 'Cordini explica que las teorías retributivas consideran que "la pena debe mantener una correspondencia con el delito cometido, de manera que los hechos de mayor gravedad reciban un castigo acorde con su nivel de severidad" (Cordini, 2014, p. 675) - Artículo 3: Figueroa Escalante.',
    relatedArticle: 3
  },
  {
    id: 7,
    question: '¿Qué señala el Death Penalty Information Center (2026) sobre el costo de la pena de muerte versus cadena perpetua?',
    options: [
      { id: 'a', text: 'La pena de muerte es más barata', correct: false },
      { id: 'b', text: 'Tienen el mismo costo', correct: false },
      { id: 'c', text: 'La pena de muerte es significativamente más cara', correct: true },
      { id: 'd', text: 'Depende del Estado donde se aplique', correct: false }
    ],
    explanation: 'El Death Penalty Information Center (2026) señala que "la pena de muerte es significativamente más cara que la cadena perpetua" debido a procedimientos judiciales y apelaciones adicionales (Artículo 5: Arauco Quispe).',
    relatedArticle: 5
  },
  {
    id: 8,
    question: 'Según Aragón-González (2024), ¿en qué se fundamenta el rechazo de Derrida a la pena de muerte?',
    options: [
      { id: 'a', text: 'En su ineficacia para reducir el delito', correct: false },
      { id: 'b', text: 'En un principio ético, no en razones de utilidad', correct: true },
      { id: 'c', text: 'En el alto costo económico', correct: false },
      { id: 'd', text: 'En la presión internacional', correct: false }
    ],
    explanation: 'Aragón-González (2024) explica: "El rechazo personal de Derrida a la pena de muerte no se basa en razones de utilidad, sino en un compromiso ético" (p. 349) - Artículo 4: Prado Maldonado.',
    relatedArticle: 4
  },
  {
    id: 9,
    question: '¿Qué porcentaje de encuestados en el estudio de Antaurco y Berrospi (2015) consideró que existen otros medios de control social más eficientes que la pena de muerte?',
    options: [
      { id: 'a', text: '48 %', correct: false },
      { id: 'b', text: '52 %', correct: false },
      { id: 'c', text: '75 %', correct: true },
      { id: 'd', text: '63 %', correct: false }
    ],
    explanation: 'El 75% de los encuestados consideró que existen otros medios de control social más eficientes para combatir la criminalidad (Antaurco Alvarado & Berrospi Arrieta, 2015, p. 73) - Artículo 2.',
    relatedArticle: 2
  },
  {
    id: 10,
    question: '¿Cuál es el principal argumento ético contra la pena de muerte señalado por Valle-Riestra González-Olaechea?',
    options: [
      { id: 'a', text: 'Su alto costo económico', correct: false },
      { id: 'b', text: 'El riesgo del crimen judicial (error judicial irreparable)', correct: true },
      { id: 'c', text: 'Viola la soberanía nacional', correct: false },
      { id: 'd', text: 'No está en la Constitución', correct: false }
    ],
    explanation: 'Valle-Riestra González-Olaechea (2025) identifica como uno de los principales argumentos contra la pena de muerte "el riesgo del crimen judicial" (p. 269), dado su carácter irreversible (Artículo 4: Prado Maldonado).',
    relatedArticle: 4
  }
];

export const reflectionQuestions = [
  {
    id: 1,
    question: 'El artículo de Kevin Rosario muestra que la mayoría de peruanos apoya la pena de muerte, pero también existe riesgo de error judicial. Si usted fuera legislador, ¿cómo resolvería la tensión entre la demanda popular y la protección de inocentes?',
    category: 'Ética y política criminal',
    relatedArticles: [1, 2]
  },
  {
    id: 2,
    question: 'César Curioso presenta evidencia de que la pena de muerte NO reduce la delincuencia (estudios de Antaurco & Berrospi, Apahuasco). Sin embargo, la percepción ciudadana está dividida (48% vs 52%). ¿Por qué cree que persiste el apoyo popular a una medida sin efectividad comprobada?',
    category: 'Eficacia y percepción social',
    relatedArticles: [2]
  },
  {
    id: 3,
    question: 'Favia Figueroa plantea el dilema en Villa El Salvador: ¿la cadena perpetua es proporcional a delitos como sicariato y extorsión, o se requiere la pena de muerte? ¿Usted considera que la proporcionalidad debe medirse solo por la gravedad del daño o también por la dignidad humana?',
    category: 'Justicia retributiva y proporcionalidad',
    relatedArticles: [3]
  },
  {
    id: 4,
    question: 'Konrad Prado cita a Derrida: el rechazo a la pena de muerte es un "compromiso ético", no utilitario. Si la pena de muerte fuera 100% efectiva para reducir el delito, ¿la aceptaría? ¿Por qué?',
    category: 'Fundamentos éticos',
    relatedArticles: [4]
  },
  {
    id: 5,
    question: 'Gabriel Arauco menciona que la pena de muerte es "significativamente más cara que la cadena perpetua" (Death Penalty Information Center). En un país con necesidades en salud y educación, ¿es éticamente justificable destinar recursos a procesos capitales complejos?',
    category: 'Impacto socioeconómico',
    relatedArticles: [5]
  },
  {
    id: 6,
    question: 'El artículo 140 de la Constitución Peruana solo permite pena de muerte por traición en guerra y terrorismo. Para ampliarla a sicariato/extorsión se requiere reforma constitucional y denunciar la Convención Americana. ¿Vale la pena el costo diplomático y jurídico?',
    category: 'Derecho constitucional e internacional',
    relatedArticles: [1, 4, 5]
  },
  {
    id: 7,
    question: 'La CIDH (1990) advierte que la pena de muerte produce "consecuencias irreparables que impiden subsanar el error judicial". Ante la falibilidad de todo sistema judicial, ¿aceptaría usted que se ejecute a un inocente como "costo necesario" de la justicia?',
    category: 'Garantías y error judicial',
    relatedArticles: [1, 4, 5]
  },
  {
    id: 8,
    question: 'Los cinco artículos coinciden en que la cadena perpetua (con o sin revisión) es una alternativa viable. ¿Qué diseño de cadena perpetua propondría usted: sin revisión, con revisión a los 25-30 años, o con justicia restaurativa obligatoria? Argumente.',
    category: 'Alternativas penales',
    relatedArticles: [2, 3, 5]
  }
];

export const faqItems = [
  {
    id: 'faq-1',
    title: '¿Está permitida la pena de muerte en el Perú actualmente?',
    content: 'Sí, pero solo en dos supuestos muy específicos. El artículo 140 de la Constitución Política del Perú (1993) establece textualmente: "La pena de muerte sólo puede aplicarse por el delito de traición a la Patria en caso de guerra, y el de terrorismo, conforme a las leyes y tratados de los que el Perú es parte". Esto significa que no se puede aplicar para sicariato, extorsión, violación, feminicidio u otros delitos comunes, por más graves que sean. Cualquier ampliación requeriría reforma constitucional.'
  },
  {
    id: 'faq-2',
    title: '¿Qué se necesitaría para ampliar la pena de muerte a delitos como sicariato o extorsión?',
    content: 'Según el abogado constitucionalista Heber Campos (citado en RPP, 2026), se requeriría: (1) Reforma constitucional (modificar el art. 140), lo que exige aprobación por mayoría absoluta en dos legislaturas consecutivas o referéndum. (2) Denunciar o reservar la Convención Americana sobre Derechos Humanos, ya que su artículo 4.2 y el Protocolo de San José prohíben extender la pena de muerte a delitos no previstos al momento de la ratificación. (3) Modificar el Código Penal y leyes procesales para regular el nuevo procedimiento. Esto implicaría un costo diplomático alto: el Perú saldría del Sistema Interamericano de protección de DD.HH.'
  },
  {
    id: 'faq-3',
    title: '¿La pena de muerte reduce realmente la delincuencia?',
    content: 'La evidencia empírica en el Perú sugiere que NO. Los estudios citados en la revista muestran: Antaurco Alvarado & Berrospi Arrieta (2015, UNH Valdivia): "la aplicación de la pena de muerte en el Perú no reduciría la criminalidad" (p. 4). El 75% consideró que hay medios de control social más eficientes. Apahuasco Ledesma (2025, UN San Luis Gonzaga de Ica): "el acrecentamiento de las penas no disuade la ejecución de delitos" (p. 31). Aguirre Sánchez & Coronado Orrillo (2023): la prevención del delito se logra con rehabilitación, reeducación y resocialización, no solo severidad punitiva. La percepción ciudadana está dividida: 48% cree que reduciría el delito, 52% que no (Antaurco & Berrospi, 2015, p. 72).'
  },
  {
    id: 'faq-4',
    title: '¿Cuál es el principal riesgo de aplicar la pena de muerte?',
    content: 'La irreparabilidad del error judicial. A diferencia de la prisión (que puede revisarse con nuevas pruebas), una ejecución no tiene retorno. Valle-Riestra González-Olaechea (2025) identifica "el riesgo del crimen judicial" como argumento central (p. 269). La CIDH (1990) advierte: "la aplicación de la pena de muerte produce consecuencias irreparables que impiden subsanar el error judicial". En sistemas judiciales falibles, ejecutar a un inocente no es una posibilidad teórica, sino un riesgo real documentado internacionalmente.'
  },
  {
    id: 'faq-5',
    title: '¿Es más cara la pena de muerte que la cadena perpetua?',
    content: 'Sí, significativamente más cara. El Death Penalty Information Center (2026) señala que la pena de muerte cuesta mucho más debido a: procesos judiciales más largos y complejos (fase de culpabilidad + fase de pena); apelaciones automáticas y múltiples instancias de revisión; defensas especializadas y peritos forenses costosos; mantenimiento de "corredores de la muerte" en condiciones de máxima seguridad. En EE. UU., un caso capital cuesta 3-10 veces más que cadena perpetua sin libertad condicional. En el Perú, con un sistema de justicia ya saturado, el costo sería una carga adicional significativa.'
  },
  {
    id: 'faq-6',
    title: '¿Qué alternativas existen a la pena de muerte para delitos graves?',
    content: 'Las principales alternativas discutidas en la doctrina y los artículos de esta revista son: Cadena perpetua simple (prisión de por vida sin posibilidad de libertad condicional); Cadena perpetua revisable (revisión de la condena tras 25-35 años para evaluar reinserción, modelo español/europeo); Cadena perpetua con justicia restaurativa (programas obligatorios de encuentro víctima-victimario, reparación simbólica y trabajo penitenciario productivo); Fortalecimiento de la investigación policial y fiscal (para que la certeza del castigo, no su severidad, sea el verdadero disuasorio). Estas opciones respetan los DD.HH., son reversibles ante error judicial y costan menos que procesos capitales.'
  }
];

export const additionalResources = [
  {
    title: 'Informe anual de Amnistía Internacional sobre pena de muerte (2024-2025)',
    url: 'https://www.amnesty.org/es/what-we-do/death-penalty/',
    type: 'Informe ONG'
  },
  {
    title: 'Death Penalty Information Center - Costos de la pena de muerte',
    url: 'https://deathpenaltyinfo.org/policy-issues/costs',
    type: 'Centro de datos'
  },
  {
    title: 'CIDH - Informe sobre la pena de muerte en las Américas (1990)',
    url: 'https://www.cidh.oas.org/',
    type: 'Organismo internacional'
  },
  {
    title: 'Constitución Política del Perú (1993) - Artículo 140',
    url: 'https://www.congreso.gob.pe/Docs/files/constitucion_peruana.pdf',
    type: 'Norma constitucional'
  },
  {
    title: 'Convención Americana sobre Derechos Humanos (Pacto de San José) - Art. 4',
    url: 'https://www.oas.org/dil/treaties_b-32_american_convention_on_human_rights.pdf',
    type: 'Tratado internacional'
  },
  {
    title: 'Grupo de Psicología Forense y Penitenciaria PUCP - Publicaciones',
    url: 'https://psicologia.pucp.edu.pe/grupo-investigacion/psicologia-forense-y-penitenciaria/',
    type: 'Centro académico'
  }
];