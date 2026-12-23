export interface ImportantDoc {
  id: string;
  label: string;
  label_es: string;
  why: string;
  why_es: string;
  steps: readonly string[];
  steps_es: readonly string[];
  contact: string;
  contact_es: string;
  /** True when the document is only for some youth. The page shows an "If this applies to you" tag. */
  ifApplies?: boolean;
  lastVerified: string;
}

export const IMPORTANT_DOCS: readonly ImportantDoc[] = [
  {
    id: "birth-cert",
    label: "Birth certificate",
    label_es: "Acta de nacimiento",
    why: "You need this to get almost everything else — start here.",
    why_es: "Necesitas esto para obtener casi todo lo demás — empieza aquí.",
    steps: [
      "Ask your caseworker first. While you are in foster care, DCS or your placement can get your birth certificate for you at no cost.",
      "If you have left care, or that doesn't work, you can order it yourself from the Arizona Department of Health Services (ADHS). There is a fee when you order it yourself.",
      "Call (602) 364-1300 or go to azdhs.gov to order a copy online.",
      "If you are 16 or older and in care, Arizona law (A.R.S. §8-514.06) says the fee is waived when your placement asks for it. So ask them before you pay.",
    ],
    steps_es: [
      "Primero pregúntale a tu trabajador/a de casos. Mientras estás en cuidado de crianza, DCS o tu hogar pueden conseguir tu acta de nacimiento sin costo para ti.",
      "Si ya saliste del cuidado, o eso no funciona, puedes pedirla tú al Departamento de Servicios de Salud de Arizona (ADHS). Tiene un costo cuando la pides tú.",
      "Llama al (602) 364-1300 o ve a azdhs.gov para pedir una copia en línea.",
      "Si tienes 16 años o más y estás en cuidado, la ley de Arizona (A.R.S. §8-514.06) dice que no se cobra cuando tu hogar la pide. Así que pregúntales antes de pagar.",
    ],
    contact: "ADHS Vital Records: (602) 364-1300",
    contact_es: "Registros Vitales de ADHS: (602) 364-1300",
    lastVerified: "2026-11-13",
  },
  {
    id: "ssn-card",
    label: "Social Security card",
    label_es: "Tarjeta de Seguro Social",
    why: "You need your number for jobs, benefits, and a state ID. Most of the time, you won't have to show the card. Your number may already be in your DCS file.",
    why_es: "Necesitas tu número para empleos, beneficios y una identificación estatal. Casi nunca tendrás que mostrar la tarjeta. Tu número puede estar ya en tu expediente de DCS.",
    steps: [
      "Ask your caseworker for your card and your number. If you are 14 or older and in DCS custody, ask for the card in writing. DCS must give it to you within 120 days (A.R.S. §8-514.06).",
      "To get a new card, start online at ssa.gov. You may be able to do it all there. If not, they will help you set up a visit. You can also call 1-800-772-1213.",
      "If you have a visit, bring one original paper that shows your name and date of birth, like a state ID or a US passport. It can't be expired. No ID yet? Ask if your school ID or health insurance card will work. A birth certificate does not count for this. Your caseworker can help.",
      "New cards are free. They come by mail in about 5 to 10 business days. The office can't print one for you. Most people can get up to 3 a year, and 10 in their life.",
    ],
    steps_es: [
      "Pídele a tu trabajador/a de casos tu tarjeta y tu número. Si tienes 14 años o más y estás bajo la custodia de DCS, pide la tarjeta por escrito. DCS debe dártela en un plazo de 120 días (A.R.S. §8-514.06).",
      "Para pedir una tarjeta nueva, empieza en línea en ssa.gov. Tal vez puedas hacer todo ahí. Si no, te ayudarán a hacer una cita. También puedes llamar al 1-800-772-1213.",
      "Si tienes una cita, lleva un documento original que muestre tu nombre y fecha de nacimiento, como una identificación estatal o un pasaporte de Estados Unidos. No puede estar vencido. ¿Todavía no tienes uno? Pregunta si aceptan tu identificación de la escuela o tu tarjeta de seguro médico. El acta de nacimiento no sirve para esto. Tu trabajador/a de casos te puede ayudar.",
      "Las tarjetas nuevas son gratis. Llegan por correo en unos 5 a 10 días hábiles. La oficina no te la puede imprimir. La mayoría de las personas puede pedir hasta 3 al año, y 10 en toda su vida.",
    ],
    contact: "Social Security Administration: 1-800-772-1213",
    contact_es: "Administración del Seguro Social: 1-800-772-1213",
    lastVerified: "2026-12-23",
  },
  {
    id: "state-id",
    label: "State ID / driver's license",
    label_es: "Identificación estatal / licencia de conducir",
    why: "Get your birth certificate first. You also need your Social Security number and two papers that show your address.",
    why_es: "Consigue primero tu acta de nacimiento. También necesitas tu número de Seguro Social y dos papeles que muestren tu dirección.",
    steps: [
      "Get your birth certificate first. It must be the original or a certified copy. A hospital birth record does not count. No US birth certificate? A US passport, a Tribal ID card with your photo, or a green card that has not expired can work too.",
      "Know your Social Security number. You have to write it on the form. The Motor Vehicle Division (MVD) list does not ask for the card itself.",
      "Bring two papers that show your name and the street address where you live. They must come from two different places. A utility bill, bank statement, insurance policy, rental agreement, or government paper can work.",
      "Hard to find two? Ask your caseworker to have DCS mail you a letter with your name and street address. DCS is a government office, so it should count as one. Two DCS letters won't work. MVD can ask for more, so call first to be sure: (602) 255-0072.",
      "If you are under 18 and in DCS custody, an Arizona ID card is free. It is the law (A.R.S. §28-3165). This does not cover a driver's license. If you are 18 or older, ask your caseworker who pays.",
      "Make an appointment at azmvdnow.gov, then go to the MVD office.",
    ],
    steps_es: [
      "Consigue primero tu acta de nacimiento. Debe ser la original o una copia certificada. El registro de nacimiento del hospital no cuenta. ¿No tienes un acta de nacimiento de Estados Unidos? También puede servir un pasaporte de Estados Unidos, una identificación tribal con tu foto o una tarjeta de residente (green card) que no esté vencida.",
      "Ten a la mano tu número de Seguro Social. Tienes que escribirlo en el formulario. La lista de la División de Vehículos Motorizados (MVD) no pide la tarjeta.",
      "Lleva dos papeles que muestren tu nombre y la dirección de la calle donde vives. Deben venir de dos lugares diferentes. Puede servir una factura de luz o agua, un estado de cuenta del banco, una póliza de seguro, un contrato de renta o un papel del gobierno.",
      "¿Te cuesta encontrar dos? Pídele a tu trabajador/a de casos que DCS te mande por correo una carta con tu nombre y la dirección de tu calle. DCS es una oficina del gobierno, así que debería contar como uno. Dos cartas de DCS no sirven. MVD puede pedir más, así que llama primero para estar seguro/a: (602) 255-0072.",
      "Si tienes menos de 18 años y estás bajo la custodia de DCS, la tarjeta de identificación de Arizona es gratis. Es la ley (A.R.S. §28-3165). Esto no incluye la licencia de conducir. Si tienes 18 años o más, pregúntale a tu trabajador/a de casos quién paga.",
      "Haz una cita en azmvdnow.gov y luego ve a la oficina de MVD.",
    ],
    contact: "AZ Motor Vehicle Division: azmvdnow.gov",
    contact_es: "División de Vehículos de Motor de AZ: azmvdnow.gov",
    lastVerified: "2026-12-23",
  },
  {
    id: "immunizations",
    label: "Medical and shot (immunization) records",
    label_es: "Expediente médico y registro de vacunas",
    why: "Schools, doctors, and some jobs ask for these. Your caseworker may already have them.",
    why_es: "Las escuelas, los doctores y algunos empleos los piden. Tu trabajador/a de casos puede tenerlos.",
    steps: [
      "Ask your caseworker for a copy of your health records. They should show your doctor visits, medicines, allergies, and shots.",
      "Ask your caseworker — DCS is required to keep your immunization records.",
      "Check with your school's health office — they often keep records on file.",
      "If you still can't find them, Arizona has a statewide registry. Call ADHS at (602) 364-3630.",
      "Have you been to a doctor or clinic? They can also give you a list of the shots they gave you.",
    ],
    steps_es: [
      "Pídele a tu trabajador/a de casos una copia de tu expediente de salud. Debe mostrar tus visitas al doctor, medicinas, alergias y vacunas.",
      "Pregúntale a tu trabajador/a de casos — DCS está obligado a conservar tus registros de vacunas.",
      "Consulta con la enfermería de tu escuela — frecuentemente guardan registros.",
      "Si aún no los encuentras, Arizona tiene un registro estatal. Llama a ADHS al (602) 364-3630.",
      "¿Has ido a un doctor o a una clínica? Ellos también te pueden dar una lista de las vacunas que te pusieron.",
    ],
    contact: "AZ Immunization Registry: (602) 364-3630",
    contact_es: "Registro de Vacunas de AZ: (602) 364-3630",
    lastVerified: "2026-12-22",
  },
  {
    id: "health-card",
    label: "Health insurance (AHCCCS) card",
    label_es: "Tarjeta de seguro médico (AHCCCS)",
    why: "AHCCCS is Arizona's free health plan (Medicaid). Your card lets you see a doctor, dentist, or counselor and get medicine.",
    why_es: "AHCCCS es el plan de salud gratis de Arizona (Medicaid). Con tu tarjeta puedes ver a un doctor, dentista o consejero y recibir medicinas.",
    steps: [
      "Ask your caseworker which health plan you have and for a copy of your member card.",
      "Take a photo of the card, or write down your member ID number and keep it safe.",
      "Lost it? Call the member phone number for your health plan and ask for a new card. Your caseworker can help.",
      "If you were in foster care when you turned 18, you can keep free AHCCCS until age 26. It is called Young Adult Transitional Insurance. Ask your caseworker to make sure it is set up before you leave care.",
    ],
    steps_es: [
      "Pregúntale a tu trabajador/a de casos qué plan de salud tienes y pídele una copia de tu tarjeta de miembro.",
      "Tómale una foto a la tarjeta, o apunta tu número de miembro y guárdalo en un lugar seguro.",
      "¿La perdiste? Llama al número para miembros de tu plan de salud y pide una tarjeta nueva. Tu trabajador/a de casos te puede ayudar.",
      "Si estabas en cuidado de crianza cuando cumpliste 18, puedes seguir con AHCCCS gratis hasta los 26 años. Se llama Seguro de Transición para Adultos Jóvenes (Young Adult Transitional Insurance). Pídele a tu trabajador/a de casos que lo deje listo antes de que salgas del cuidado de crianza.",
    ],
    contact: "Your caseworker, or AHCCCS: azahcccs.gov",
    contact_es: "Tu trabajador/a de casos, o AHCCCS: azahcccs.gov",
    lastVerified: "2026-11-11",
  },
  {
    id: "school-records",
    label: "School records and transcripts",
    label_es: "Expediente escolar y calificaciones",
    why: "A transcript lists your classes and credits. You need it to change schools, graduate, apply to college, or get into job training.",
    why_es: "Tu historial de calificaciones (transcript) muestra tus clases y créditos. Lo necesitas para cambiar de escuela, graduarte, entrar a la universidad o a una capacitación de trabajo.",
    steps: [
      "Ask your school counselor or the front office for a copy of your transcript.",
      "If you changed schools, ask your caseworker to help get records from each school, so you don't lose credits.",
      "If you have a learning plan (an IEP or a 504 plan), ask for a copy of that too.",
      "Keep your diploma or GED certificate in a safe place once you have it.",
    ],
    steps_es: [
      "Pídele a tu consejero/a escolar o a la oficina de tu escuela una copia de tu historial de calificaciones.",
      "Si cambiaste de escuela, pídele a tu trabajador/a de casos que te ayude a conseguir los papeles de cada escuela, para que no pierdas créditos.",
      "Si tienes un plan de aprendizaje (un IEP o un plan 504), pide una copia también.",
      "Guarda tu diploma o certificado de GED en un lugar seguro cuando lo tengas.",
    ],
    contact: "Your school counselor or school office",
    contact_es: "Tu consejero/a escolar o la oficina de tu escuela",
    lastVerified: "2026-11-11",
  },
  {
    id: "tribal-id",
    label: "Tribal enrollment card or Certificate of Indian Blood",
    label_es: "Tarjeta de inscripción tribal o Certificado de Sangre Indígena",
    why: "If you are Native American, these papers show you belong to your tribe. They can help you get tribal health care, school money, and other support from your tribe.",
    why_es: "Si eres nativo/a americano/a, estos papeles muestran que perteneces a tu tribu. Te pueden ayudar a recibir atención médica tribal, dinero para estudiar y otros apoyos de tu tribu.",
    steps: [
      "Tell your caseworker and your lawyer that you are, or might be, a member of a tribe.",
      "Ask your caseworker to help you contact your tribe's enrollment office. Each tribe has its own rules and forms.",
      "If you are not enrolled yet but a parent or grandparent is, ask if you can enroll. Your caseworker should help with this.",
      "Ask for copies of your tribal papers before you leave foster care.",
    ],
    steps_es: [
      "Dile a tu trabajador/a de casos y a tu abogado/a que eres, o podrías ser, miembro de una tribu.",
      "Pídele a tu trabajador/a de casos que te ayude a comunicarte con la oficina de inscripción de tu tribu. Cada tribu tiene sus propias reglas y formularios.",
      "Si todavía no estás inscrito/a pero tu mamá, tu papá o un abuelo/a sí lo está, pregunta si te puedes inscribir. Tu trabajador/a de casos debe ayudarte con esto.",
      "Pide copias de tus papeles tribales antes de salir del cuidado de crianza.",
    ],
    contact: "Your tribe's enrollment office (ask your caseworker to help you find it)",
    contact_es: "La oficina de inscripción de tu tribu (pídele a tu trabajador/a de casos que te ayude a encontrarla)",
    ifApplies: true,
    lastVerified: "2026-11-11",
  },
];
