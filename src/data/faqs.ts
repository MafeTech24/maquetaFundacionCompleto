// faqs.ts — Preguntas frecuentes: una sola fuente para la página /preguntas-frecuentes y la sección de inicio.
// Si se agrega o cambia una pregunta acá, recordar actualizar también public/llms.txt.

export type Faq = { q: string; a: string; link?: { href: string; label: string } };
export type Grupo = { id: string; category: string; icon: string; faqs: Faq[] };

export const faqGroups: Grupo[] = [
  {
    id: 'primeros-pasos',
    category: 'Primeros pasos',
    icon: 'DoorOpen',
    faqs: [
      {
        q: '¿Cómo empiezo un tratamiento?',
        a: 'El primer paso es escribirnos por WhatsApp al +54 9 351 671-6580 o completar el formulario de contacto. Desde ahí coordinamos la admisión: tres entrevistas de evaluación psicológica y psiquiátrica. Con esa información, el equipo propone junto con la persona y su familia el plan de tratamiento más adecuado.',
        link: { href: '/contacto', label: 'Ir al contacto' },
      },
      {
        q: '¿Qué es la admisión?',
        a: 'Es la etapa de evaluación con la que comienza cualquier tratamiento. Consiste en tres entrevistas psicológicas y psiquiátricas que permiten elaborar un diagnóstico presuntivo y definir qué modalidad de tratamiento es la más adecuada para cada caso.',
        link: { href: '/programas/admision', label: 'Conocé la admisión' },
      },
      {
        q: '¿Dónde están y qué días atienden?',
        a: 'Estamos en 27 de Abril 616, Córdoba Capital. Atendemos de lunes a viernes. Los horarios de cada espacio se coordinan con el equipo al momento de la consulta.',
        link: { href: '/contacto', label: 'Ver ubicación y contacto' },
      },
      {
        q: '¿Qué hago si es una urgencia?',
        a: 'La fundación no es un servicio de emergencias. Ante una crisis, llamá al 141 (SEDRONAR, línea gratuita las 24 horas) o al 107 (emergencias médicas). Una vez superada la urgencia, podés contactarnos para empezar un tratamiento.',
      },
    ],
  },
  {
    id: 'tratamiento',
    category: 'Tratamiento',
    icon: 'Activity',
    faqs: [
      {
        q: '¿Qué tipos de tratamiento ofrecen?',
        a: 'La fundación trabaja con seis modalidades: Admisión, Abordaje psiquiátrico y psicofarmacológico, Hospital de Día, Tratamiento Ambulatorio, Orientación Familiar y Psicoterapia Multifamiliar. Se combinan en distintos planes según la situación de cada persona.',
        link: { href: '/programas', label: 'Ver todos los programas' },
      },
      {
        q: '¿Qué diferencia hay entre Hospital de Día y Tratamiento Ambulatorio?',
        a: 'El Hospital de Día es una jornada completa de 8 horas diarias durante unos 6 meses, con capacitación práctica, deporte y psicoterapia, y la persona vuelve a su casa cada noche. El Tratamiento Ambulatorio es menos intensivo: tres espacios semanales (psicoterapia grupal, individual/familiar y multifamiliar) durante 3 a 6 meses, mientras la persona sigue con su vida cotidiana.',
        link: { href: '/planes-de-tratamiento', label: 'Ver los planes de tratamiento' },
      },
      {
        q: '¿Cuánto dura un tratamiento?',
        a: 'Depende de la modalidad. El Hospital de Día dura aproximadamente 6 meses; el Tratamiento Ambulatorio, de 3 a 6 meses. El Plan A (que combina Hospital de Día y Ambulatorio) dura entre 9 y 12 meses; el Plan B es de aproximadamente 6 meses. La duración final siempre se define y ajusta en base al proceso de cada persona.',
      },
      {
        q: '¿Puedo elegir la modalidad de tratamiento?',
        a: 'La modalidad se define de manera conjunta entre el equipo y la persona (y su familia) durante el proceso de admisión. Se evalúan el nivel de compromiso del consumo, el contexto familiar, la inserción social y otros factores. En algunos casos la indicación es clara; en otros, hay margen para las preferencias personales.',
      },
      {
        q: '¿El tratamiento incluye medicación?',
        a: 'Cuando el caso lo requiere. El área médica de la fundación (psiquiatría y clínica médica) evalúa si hace falta medicación, por ejemplo para acompañar los estados de abstinencia al comienzo de la recuperación o para tratar una patología dual, y hace el seguimiento durante todo el proceso.',
        link: { href: '/programas/abordaje-psiquiatrico', label: 'Conocé el abordaje psiquiátrico' },
      },
      {
        q: '¿Atienden también trastornos duales?',
        a: 'Sí. La fundación tiene experiencia específica en el abordaje de pacientes duales: personas con consumo problemático y un trastorno de personalidad, cuadro psicótico o discapacidad intelectual subyacente. El tratamiento integra ambas dimensiones.',
      },
      {
        q: '¿Qué pasa si recaigo durante el tratamiento?',
        a: 'La recaída es parte posible de cualquier proceso de recuperación, no es un fracaso. Si ocurre, el equipo la trabaja clínicamente: se evalúa qué pasó, qué factores contribuyeron y qué ajustes son necesarios en el plan. En algunos casos implica retomar una etapa anterior; en otros, intensificar el acompañamiento.',
      },
      {
        q: '¿La fundación atiende a personas judicializadas?',
        a: 'Sí. La fundación atiende casos derivados por el Superior Tribunal de Justicia de la Provincia de Córdoba. Los protocolos y la confidencialidad se manejan según las condiciones de cada disposición judicial.',
      },
    ],
  },
  {
    id: 'familias',
    category: 'Familias',
    icon: 'Users',
    faqs: [
      {
        q: '¿Puedo pedir orientación si mi familiar no quiere tratarse?',
        a: 'Absolutamente. El programa de Orientación Familiar existe exactamente para eso: para que la familia pueda comenzar su proceso sin que el ser querido participe todavía. La primera consulta es confidencial y no implica ningún compromiso.',
        link: { href: '/programas/orientacion-familiar', label: 'Conocé la Orientación Familiar' },
      },
      {
        q: '¿Qué puedo hacer mientras espero que mi familiar acepte tratamiento?',
        a: 'Venir al espacio de Orientación Familiar te permitirá entender mejor lo que está pasando, aprender cómo hablar sin que la conversación termine en conflicto, identificar qué actitudes ayudan y cuáles dificultan el proceso, y cuidarte vos también. No es tiempo perdido: muchas veces los cambios en la dinámica familiar son lo que finalmente motiva al ser querido a dar el paso.',
      },
      {
        q: '¿La familia participa en el tratamiento del paciente?',
        a: 'Sí, especialmente a través de la Psicoterapia Multifamiliar. La familia no es solo contexto: es parte activa del proceso de recuperación. El grado de participación se define en la evaluación y puede variar según la modalidad.',
      },
      {
        q: '¿Qué es la Psicoterapia Multifamiliar?',
        a: 'Es un espacio grupal donde participan varias familias junto con el equipo. A lo largo de un mínimo de 12 módulos, los familiares repiensan el vínculo con la persona en tratamiento y construyen una alianza terapéutica que sostiene la recuperación.',
        link: { href: '/programas/psicoterapia-multifamiliar', label: 'Conocé la Psicoterapia Multifamiliar' },
      },
    ],
  },
  {
    id: 'costos',
    category: 'Costos y obras sociales',
    icon: 'FileText',
    faqs: [
      {
        q: '¿Las obras sociales cubren el tratamiento?',
        a: 'La fundación mantiene convenios continuos con obras sociales y organismos de gobierno. La cobertura específica depende de cada obra social. En la primera consulta podés preguntar sobre la situación de tu cobertura particular.',
      },
      {
        q: '¿Qué pasa si no tengo obra social?',
        a: 'Existen alternativas de cobertura pública y gestión a través de organismos como el PAMI, el Ministerio de Salud provincial o la SEDRONAR. El equipo puede orientarte sobre las opciones disponibles en tu caso.',
      },
      {
        q: '¿Se puede hacer un tratamiento particular?',
        a: 'Sí. Es posible realizar el tratamiento en modalidad particular. Los aranceles se informan en la primera consulta según la modalidad elegida.',
      },
    ],
  },
  {
    id: 'confidencialidad',
    category: 'Confidencialidad',
    icon: 'Lock',
    faqs: [
      {
        q: '¿La consulta es confidencial?',
        a: 'Sí. Todo lo que se comparte en una consulta individual o familiar es confidencial. El equipo no comparte información con terceros sin el consentimiento explícito de la persona atendida, salvo en situaciones de riesgo grave para la vida.',
      },
      {
        q: '¿Alguien del trabajo o la escuela puede enterarse?',
        a: 'No. La fundación no informa a empleadores, instituciones educativas ni a ningún tercero sobre la situación de las personas que consultan o se tratan, a menos que la persona lo solicite expresamente.',
      },
      {
        q: '¿El tratamiento figura en algún registro público?',
        a: 'No. El tratamiento en una institución de salud mental no figura en registros públicos de acceso libre. Los datos clínicos son protegidos por la Ley de Salud Mental N° 26.657 y por el secreto profesional.',
      },
      {
        q: '¿Qué pasa con los datos del formulario de contacto?',
        a: 'Los datos que ingresás en el formulario de contacto se utilizan exclusivamente para responderte. No se comparten con terceros ni se usan con fines comerciales. Podés leer nuestra Política de Privacidad para más detalles.',
      },
    ],
  },
];

/** Preguntas destacadas que se muestran en la página de inicio (se eligen por su texto exacto) */
const DESTACADAS = [
  '¿Cómo empiezo un tratamiento?',
  '¿Puedo pedir orientación si mi familiar no quiere tratarse?',
  '¿Cuánto dura un tratamiento?',
  '¿Las obras sociales cubren el tratamiento?',
  '¿La consulta es confidencial?',
];

export const faqsDestacadas: Faq[] = DESTACADAS.map((q) => {
  const f = faqGroups.flatMap((g) => g.faqs).find((x) => x.q === q);
  if (!f) throw new Error(`Pregunta destacada no encontrada: ${q}`);
  return f;
});