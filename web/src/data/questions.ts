import type { AgeBandKey } from "../lib/prefs";

export type QACategory =
  | "rights"
  | "case"
  | "court"
  | "safety"
  | "corner"
  | "documents"
  | "housing"
  | "turning18"
  | "benefits"
  | "school";

export interface QAEntry {
  id: string;
  question:    { en: string; es: string };
  answer:      { en: string; es: string };
  /** Simplified answer for 10-12 age band (plain language, ~4th grade reading level) */
  answer1012?: { en: string; es: string };
  category:    QACategory;
  ageBands:    AgeBandKey[];
  citations?:  string[];
  relatedIds?: string[];
  /** Extra search words: how kids really type it, synonyms, common misspellings. Never shown on screen. */
  keywords?:   { en: string[]; es: string[] };
}

export interface TopicConfig {
  category: QACategory;
  label:    { en: string; es: string };
  bands:    AgeBandKey[];
}

export const TOPIC_CONFIG: TopicConfig[] = [
  { category: "rights",    label: { en: "Your Rights",         es: "Tus Derechos"          }, bands: ["10-12","13-15","16-17","18-21"] },
  { category: "case",      label: { en: "Your Case",           es: "Tu Caso"               }, bands: ["10-12","13-15","16-17"] },
  { category: "court",     label: { en: "Court & Hearings",    es: "Tribunal"              }, bands: ["13-15","16-17","18-21"] },
  { category: "safety",    label: { en: "Staying Safe",        es: "Mantenerse Seguro/a"   }, bands: ["10-12","13-15","16-17","18-21"] },
  { category: "corner",    label: { en: "Who's in My Corner",  es: "¿Quién Me Apoya?"      }, bands: ["10-12","13-15"] },
  { category: "documents", label: { en: "Documents",           es: "Documentos"            }, bands: ["16-17","18-21"] },
  { category: "housing",   label: { en: "Housing",             es: "Vivienda"              }, bands: ["16-17","18-21"] },
  { category: "turning18", label: { en: "Turning 18",          es: "Cumplir 18"            }, bands: ["16-17","18-21"] },
  { category: "benefits",  label: { en: "Money & Benefits",    es: "Dinero y Beneficios"   }, bands: ["18-21"] },
  { category: "school",    label: { en: "School & Work",       es: "Escuela y Trabajo"     }, bands: ["18-21"] },
];

// Categories that link to the Resources page from the answer panel CTA
export const RESOURCE_LINK_CATEGORIES = new Set<QACategory>(["housing","benefits","documents","school"]);

export const QUESTIONS: QAEntry[] = [

  // ── RIGHTS ──────────────────────────────────────────────────────────────────

  {
    id: "q-what-are-my-rights",
    question: {
      en: "What rights do I have in foster care?",
      es: "¿Qué derechos tengo en el cuidado de crianza?",
    },
    answer: {
      en: "Arizona law gives you rights in foster care (A.R.S. §8-529). They are not just rules on paper. They belong to you. Here are some of the big ones:\n\n• To be treated with respect\n• To know what is in your case plan\n• To see your brothers and sisters, unless a judge says no\n• To keep your own things\n\nIs someone ignoring your rights? You don't have to stay quiet. Tell your caseworker first. If that doesn't help, tell their supervisor. Still need help? Go to the ombudsman at the Department of Child Safety (DCS). That office looks into complaints about DCS.",
      es: "La ley de Arizona te da derechos en el cuidado de crianza (A.R.S. §8-529). No son solo reglas en un papel. Son tuyos. Estos son algunos de los más importantes:\n\n• Que te traten con respeto\n• Saber qué hay en tu plan de caso\n• Ver a tus hermanos, a menos que un juez diga que no\n• Quedarte con tus cosas\n\n¿Alguien ignora tus derechos? No tienes que quedarte callado/a. Díselo primero a tu trabajador/a de casos. Si eso no ayuda, díselo a su supervisor/a. ¿Todavía necesitas ayuda? Ve con el ombudsman (defensor) del Departamento de Seguridad Infantil (DCS). Esa oficina revisa las quejas sobre DCS.",
    },
    answer1012: {
      en: "You have special rights that protect you while you're in foster care. The law says you should be treated nicely, you can see your brothers and sisters, you can keep your stuff, and you get to know what's happening with your case. If something doesn't feel right, you can tell a grown-up you trust — like your caseworker, a teacher, or your lawyer.",
      es: "Tienes derechos especiales que te protegen mientras estás en cuidado de crianza. La ley dice que deben tratarte bien, puedes ver a tus hermanos y hermanas, puedes quedarte con tus cosas y puedes saber lo que está pasando con tu caso. Si algo no se siente bien, puedes decirle a un adulto de confianza — como tu trabajador/a de casos, un maestro/a o tu abogado/a.",
    },
    keywords: {
      en: ["my rights", "rights", "rules", "what am i allowed", "bill of rights", "is that allowed", "unfair", "fair", "rites", "rihgts"],
      es: ["mis derechos", "derechos", "reglas", "que me permiten", "es justo", "injusto", "derecos"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-rights-ignored","q-read-case-file"],
  },

  {
    id: "q-see-siblings",
    question: {
      en: "Can I see my brothers and sisters?",
      es: "¿Puedo ver a mis hermanos y hermanas?",
    },
    answer: {
      en: "Yes — you have the right to stay in contact with your siblings. DCS is supposed to place you with your brothers and sisters when possible, or make sure you can visit if you're in different homes. If you are under 18 and don't live together, DCS must update you at least every 30 days on its work to place you together or with relatives. If you're not getting visits with your siblings, tell your caseworker or your lawyer. A judge can also order sibling visits.",
      es: "Sí — tienes derecho a mantenerte en contacto con tus hermanos. DCS debe colocarte con tus hermanos cuando sea posible, o asegurarse de que puedas visitarlos si están en hogares diferentes. Si tienes menos de 18 años y no viven juntos, DCS debe informarte por lo menos cada 30 días sobre lo que está haciendo para que vivan juntos o con familiares. Si no estás teniendo visitas con tus hermanos, habla con tu trabajador/a de casos o tu abogado/a. Un juez también puede ordenar visitas entre hermanos.",
    },
    answer1012: {
      en: "Yes! You have the right to see your brothers and sisters. The people in charge of your case are supposed to try to keep you together. If you live in different homes, they should help you visit each other. If you're not getting to see them, tell your caseworker or your lawyer.",
      es: "¡Sí! Tienes derecho a ver a tus hermanos y hermanas. Las personas a cargo de tu caso deben intentar mantenerlos juntos. Si viven en casas diferentes, deben ayudarlos a visitarse. Si no puedes verlos, dile a tu trabajador/a de casos o a tu abogado/a.",
    },
    keywords: {
      en: ["siblings", "sibling", "brother", "sister", "will i see my siblings", "see my brother", "see my sister", "miss my brother", "miss my sister", "split up", "separated", "sibling visits", "sibings", "siblngs", "sibblings", "bro", "sis"],
      es: ["hermanos", "hermanas", "hermano", "hermana", "ver a mis hermanos", "extraño a mi hermano", "extraño a mi hermana", "separados", "visitas con hermanos", "ermanos"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-are-my-rights","q-rights-ignored"],
  },

  {
    id: "q-contact-parents",
    question: {
      en: "Can I call or visit my parents?",
      es: "¿Puedo llamar o visitar a mis padres?",
    },
    answer: {
      en: "Usually, yes. Most kids in foster care get visits or calls with their parents. The judge and your case plan decide how often, where, and whether another adult needs to be there. Sometimes contact is limited for a while to keep you safe. If you want more time with your parents — or less — tell your caseworker and your lawyer. What you want matters, and they can ask the judge. If you don't know your visit plan, ask your caseworker to explain it.",
      es: "Por lo general, sí. La mayoría de los jóvenes en cuidado de crianza tienen visitas o llamadas con sus padres. El juez y tu plan de caso deciden qué tan seguido, dónde, y si otro adulto tiene que estar presente. A veces el contacto se limita por un tiempo para mantenerte seguro/a. Si quieres más tiempo con tus padres — o menos — dile a tu trabajador/a de casos y a tu abogado/a. Lo que tú quieres importa, y ellos pueden pedírselo al juez. Si no conoces tu plan de visitas, pídele a tu trabajador/a de casos que te lo explique.",
    },
    answer1012: {
      en: "Most of the time, yes. Most kids in foster care get to see or call their mom or dad. A judge and your caseworker make the plan for when and where. Sometimes another grown-up has to be there too. Sometimes visits have to wait for a while to keep you safe. If you miss your mom or dad, or if you don't want a visit, tell your caseworker or your lawyer. What you want matters.",
      es: "Casi siempre, sí. La mayoría de los niños en cuidado de crianza pueden ver o llamar a su mamá o a su papá. Un juez y tu trabajador/a de casos hacen el plan de cuándo y dónde. A veces otro adulto también tiene que estar ahí. A veces las visitas tienen que esperar un tiempo para mantenerte seguro/a. Si extrañas a tu mamá o a tu papá, o si no quieres una visita, dile a tu trabajador/a de casos o a tu abogado/a. Lo que tú quieres importa.",
    },
    keywords: {
      en: ["call my mom", "call my dad", "see my mom", "see my dad", "mom", "dad", "mommy", "daddy", "mother", "father", "parents", "family", "visit", "visits", "visitation", "phone call", "talk to my mom", "miss my mom", "miss my dad", "miss my family", "when can i see my mom", "go see my parents", "grandma", "grandpa", "parnets"],
      es: ["llamar a mi mama", "llamar a mi papa", "ver a mi mama", "ver a mi papa", "mama", "papa", "mami", "papi", "madre", "padre", "padres", "familia", "visita", "visitas", "llamada", "hablar con mi mama", "extraño a mi mama", "extraño a mi papa", "extraño a mi familia", "abuela", "abuelo"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-see-siblings","q-what-is-reunification","q-what-does-attorney-do"],
  },

  {
    id: "q-stay-at-my-school",
    question: {
      en: "Can I stay at my school?",
      es: "¿Puedo quedarme en mi escuela?",
    },
    answer: {
      en: "Usually, yes. When you move to a new home, the adults on your case are supposed to try to keep you at the same school, if that is what's best for you. They should also help you get a ride there. Sometimes a school change can't be avoided — for example, if your new home is very far away. If you want to stay at your school, tell your caseworker and your lawyer right away. If you do have to change schools, the new school should let you start quickly.",
      es: "Por lo general, sí. Cuando te mudas a un nuevo hogar, los adultos de tu caso deben tratar de que sigas en la misma escuela, si eso es lo mejor para ti. También deben ayudarte con el transporte para llegar. A veces no se puede evitar un cambio de escuela — por ejemplo, si tu nuevo hogar queda muy lejos. Si quieres quedarte en tu escuela, díselo a tu trabajador/a de casos y a tu abogado/a de inmediato. Si tienes que cambiar de escuela, la nueva escuela debe dejarte empezar pronto.",
    },
    answer1012: {
      en: "Most of the time, yes. When you move to a new home, the grown-ups on your case should try to keep you at the same school. They should help you get a ride there too. Sometimes you have to change schools, like when your new home is very far away. If you want to stay at your school, tell your caseworker or your lawyer. It's okay to say what you want.",
      es: "Casi siempre, sí. Cuando te mudas a una nueva casa, los adultos de tu caso deben tratar de que sigas en la misma escuela. También deben ayudarte a llegar. A veces tienes que cambiar de escuela, como cuando tu nueva casa queda muy lejos. Si quieres quedarte en tu escuela, dile a tu trabajador/a de casos o a tu abogado/a. Está bien decir lo que quieres.",
    },
    keywords: {
      en: ["school", "schools", "change schools", "switch schools", "new school", "same school", "stay at my school", "keep my school", "my friends", "my teacher", "bus", "ride to school", "transfer", "scool", "shcool"],
      es: ["escuela", "escuelas", "cambiar de escuela", "nueva escuela", "misma escuela", "quedarme en mi escuela", "mis amigos", "mi maestra", "mi maestro", "autobus", "transporte", "colegio", "escula"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-can-i-be-moved","q-what-are-my-rights"],
  },

  {
    id: "q-phone-taken-away",
    question: {
      en: "Can my phone or other stuff be taken away?",
      es: "¿Me pueden quitar el teléfono u otras cosas?",
    },
    answer: {
      en: "Your things belong to you. Most of the time, your phone and other things should not be taken away to punish you. Your caregivers can set fair house rules about when and where you use your phone. But taking it away for good is not okay.\n\nDo you feel like your things are being taken unfairly? Talk to your caseworker. You can also call the ombudsman at the Department of Child Safety (DCS) at 1-877-527-0765. That office looks into complaints about DCS.",
      es: "Tus cosas son tuyas. La mayoría de las veces, no deben quitarte el teléfono ni otras cosas como castigo. Las personas que te cuidan pueden poner reglas justas sobre cuándo y dónde usas tu teléfono. Pero quitártelo para siempre no está bien.\n\n¿Sientes que te quitan tus cosas injustamente? Habla con tu trabajador/a de casos. También puedes llamar al ombudsman (defensor) del Departamento de Seguridad Infantil (DCS) al 1-877-527-0765. Esa oficina revisa las quejas sobre DCS.",
    },
    keywords: {
      en: ["phone", "cell phone", "my stuff", "my things", "belongings", "took my phone", "take my stuff", "clothes", "toys", "tablet", "punishment", "grounded", "confiscate"],
      es: ["telefono", "celular", "mis cosas", "pertenencias", "me quitaron el telefono", "quitar mis cosas", "ropa", "juguetes", "castigo", "castigado"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-are-my-rights","q-rights-ignored"],
  },

  {
    id: "q-read-case-file",
    question: {
      en: "Can I read my own case file?",
      es: "¿Puedo leer mi propio expediente de caso?",
    },
    answer: {
      en: "Yes. You have the right to know what's in your case file. You can ask your caseworker to review your records. If you're 18 or older, you can request your records directly from DCS. Your lawyer can also help you access your file — that's part of what they're there for.",
      es: "Sí. Tienes derecho a saber qué hay en tu expediente de caso. Puedes pedirle a tu trabajador/a de casos que te deje revisar tus registros. Si tienes 18 años o más, puedes solicitar tus registros directamente a DCS. Tu abogado/a también puede ayudarte a acceder a tu expediente.",
    },
    keywords: {
      en: ["case file", "my file", "records", "my records", "paperwork", "see my file", "what does my file say", "report", "documents about me"],
      es: ["expediente", "mi expediente", "registros", "papeles", "ver mi expediente", "que dice mi expediente", "informe"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-are-my-rights","q-rights-ignored"],
  },

  {
    id: "q-credit-freeze",
    question: {
      en: "What is a credit freeze, and do I have one?",
      es: "¿Qué es un congelamiento de crédito, y tengo uno?",
    },
    answer: {
      en: "Your credit report is a record of money borrowed in your name. Sometimes a person steals a kid's name and uses it to get a loan or a credit card. A credit freeze helps stop that. It makes it hard for anyone to open a new account in your name. It does not hurt your credit.\n\nArizona law says DCS must freeze your credit within 30 days after a judge finds you dependent and places you in DCS care. The freeze stays on until you turn 16. Then you choose to keep it or take it off. This law started in September 2026. If you came into care before that, ask your caseworker if you have a freeze.\n\nFrom age 14 until you leave care, you should also get a free copy of your credit report every year, and help fixing anything that is wrong.\n\nYou can ask your caseworker: \"Is my credit frozen? Can I see my credit report?\" If you plan to rent a place or get a loan or a credit card, you may need to lift the freeze first. That is free. You ask each of the three credit companies: Equifax, Experian, and TransUnion.",
      es: "Tu reporte de crédito es un registro del dinero que se ha pedido prestado en tu nombre. A veces una persona roba el nombre de un niño o una niña y lo usa para sacar un préstamo o una tarjeta de crédito. Un congelamiento de crédito ayuda a evitarlo. Hace que sea difícil que alguien abra una cuenta nueva en tu nombre. No daña tu crédito.\n\nLa ley de Arizona dice que DCS debe congelar tu crédito en un plazo de 30 días después de que un juez decide que eres dependiente y te pone bajo el cuidado de DCS. El congelamiento sigue hasta que cumples 16. Después, tú decides si lo dejas o lo quitas. Esta ley empezó en septiembre de 2026. Si entraste al cuidado antes de eso, pregúntale a tu trabajador/a de casos si tienes un congelamiento.\n\nDesde los 14 años hasta que salgas del cuidado, también debes recibir una copia gratis de tu reporte de crédito cada año, y ayuda para corregir lo que esté mal.\n\nPuedes preguntarle a tu trabajador/a de casos: \"¿Está congelado mi crédito? ¿Puedo ver mi reporte de crédito?\" Si piensas rentar un lugar o sacar un préstamo o una tarjeta de crédito, tal vez primero tengas que levantar el congelamiento. Es gratis. Se lo pides a cada una de las tres compañías de crédito: Equifax, Experian y TransUnion.",
    },
    keywords: {
      en: ["credit freeze", "security freeze", "credit", "credit report", "credit score", "credit card", "loan", "identity theft", "stole my name", "stole my identity", "someone used my name", "equifax", "experian", "transunion"],
      es: ["congelamiento de credito", "congelar credito", "credito", "reporte de credito", "tarjeta de credito", "prestamo", "robo de identidad", "robaron mi identidad", "usaron mi nombre"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-530.10", "A.R.S. §8-529(B)(6)", "42 U.S.C. §675(5)(I)"],
    relatedIds: ["q-get-social-security-card","q-what-are-my-rights"],
  },

  {
    id: "q-rights-ignored",
    question: {
      en: "What if my rights are being ignored?",
      es: "¿Qué hago si están ignorando mis derechos?",
    },
    answer: {
      en: "You have options — and you don't have to just accept it. Start by telling your caseworker directly. If that doesn't help, ask to speak to their supervisor. Still nothing? You can contact the DCS ombudsman at 1-877-527-0765 — their job is to help when DCS isn't doing right by you. You can also tell your lawyer or your CASA volunteer. None of these people will get you in trouble for speaking up.",
      es: "Tienes opciones — y no tienes que aceptarlo. Empieza diciéndole a tu trabajador/a de casos directamente. Si eso no ayuda, pide hablar con su supervisor/a. ¿Sigue sin haber cambios? Puedes contactar al defensor del pueblo de DCS al 1-877-527-0765 — su trabajo es ayudar cuando DCS no está haciendo lo correcto por ti. También puedes decírselo a tu abogado/a o a tu voluntario/a de CASA. Ninguna de estas personas te va a meter en problemas por hablar.",
    },
    keywords: {
      en: ["ignored", "nobody listens", "no one listens", "not listening", "complain", "complaint", "report a problem", "unfair", "treated badly", "not fair", "who do i tell", "file a complaint", "grievance"],
      es: ["ignorados", "nadie me escucha", "no me escuchan", "queja", "quejarme", "reportar un problema", "injusto", "me tratan mal", "no es justo", "a quien le digo"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-are-my-rights","q-what-is-ombudsman"],
  },

  {
    id: "q-right-to-lawyer",
    question: {
      en: "Do I get a lawyer?",
      es: "¿Tengo derecho a un abogado?",
    },
    answer: {
      en: "Yes — you have the right to a lawyer in your dependency case. If you don't know who your lawyer is, ask your caseworker. Your lawyer is there to represent what you want, not just what adults think is best for you. They can speak for you in court and help you understand what's happening.",
      es: "Sí — tienes derecho a un abogado/a en tu caso de dependencia. Si no sabes quién es tu abogado/a, pregúntale a tu trabajador/a de casos. Tu abogado/a está ahí para representar lo que tú quieres, no solo lo que los adultos creen que es mejor para ti. Puede hablar por ti en la corte y ayudarte a entender lo que está pasando.",
    },
    keywords: {
      en: ["lawyer", "attorney", "do i get a lawyer", "free lawyer", "who is my lawyer", "legal help", "laywer", "lawer", "atorney"],
      es: ["abogado", "abogada", "tengo abogado", "abogado gratis", "quien es mi abogado", "ayuda legal", "avogado"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-does-attorney-do","q-speak-at-hearing"],
  },

  {
    id: "q-mail-privacy",
    question: {
      en: "Can adults read my mail or messages?",
      es: "¿Pueden los adultos leer mi correo o mensajes?",
    },
    answer: {
      en: "Most of the time, the adults who care for you should not read your mail or your private messages. Sometimes a judge or your caseworker sets limits. If that happens, someone should explain the limits to you.\n\nYou have the right to talk to your caseworker and your lawyer in private.\n\nDo you live in a group home? Staff can't listen in on your calls with your caseworker or your lawyer. With approval, they may ask you to open mail in front of them, to check for things that are not allowed.\n\nDoes something feel wrong? Tell your caseworker or your lawyer.",
      es: "La mayoría de las veces, los adultos que te cuidan no deben leer tu correo ni tus mensajes privados. A veces un juez o tu trabajador/a de casos pone límites. Si eso pasa, alguien debe explicarte los límites.\n\nTienes derecho a hablar en privado con tu trabajador/a de casos y con tu abogado/a.\n\n¿Vives en un hogar grupal? El personal no puede escuchar tus llamadas con tu trabajador/a de casos ni con tu abogado/a. Con permiso, te pueden pedir que abras tu correo frente a ellos, para ver que no haya cosas prohibidas.\n\n¿Sientes que algo no está bien? Díselo a tu trabajador/a de casos o a tu abogado/a.",
    },
    keywords: {
      en: ["mail", "letters", "messages", "texts", "privacy", "private", "read my texts", "read my messages", "spy", "snoop", "diary", "journal", "social media"],
      es: ["correo", "cartas", "mensajes", "textos", "privacidad", "privado", "leer mis mensajes", "espiar", "diario", "redes sociales"],
    },
    category: "rights",
    ageBands: ["13-15","16-17"],
    citations: ["A.R.S. §8-529", "A.A.C. R21-7-220"],
    relatedIds: ["q-what-are-my-rights","q-phone-taken-away"],
  },

  // ── CASE ────────────────────────────────────────────────────────────────────

  {
    id: "q-why-was-i-taken",
    question: {
      en: "Why was I taken from my home? Is it my fault?",
      es: "¿Por qué me sacaron de mi casa? ¿Es mi culpa?",
    },
    answer: {
      en: "It is not your fault, and you are not in trouble. Kids come into foster care because the adults who were caring for them could not keep them safe or meet their needs right now. That is a grown-up problem. Nothing you said or did caused it. A judge decides what happens next, and many families work on a plan so kids can go home safely. It's okay to feel sad, mad, or confused. If you want to know more about why you are in care, ask your caseworker or your lawyer. You have a right to understand what is happening.",
      es: "No es tu culpa, y no estás en problemas. Los jóvenes llegan al cuidado de crianza porque los adultos que los cuidaban no podían mantenerlos seguros o darles lo que necesitaban en este momento. Ese es un problema de adultos. Nada de lo que dijiste o hiciste lo causó. Un juez decide lo que pasa después, y muchas familias trabajan en un plan para que los hijos puedan volver a casa de forma segura. Está bien sentirte triste, enojado/a o confundido/a. Si quieres saber más sobre por qué estás en cuidado de crianza, pregúntale a tu trabajador/a de casos o a tu abogado/a. Tienes derecho a entender lo que está pasando.",
    },
    answer1012: {
      en: "It is NOT your fault. You are NOT in trouble. You did not do anything wrong. Kids come into foster care when the grown-ups at home can't keep them safe right now. That is a grown-up problem, not a kid problem. Lots of people are working to help you and your family. It's okay to feel sad, mad, or mixed up. If you want to know more, ask your caseworker or your lawyer. You can ask as many times as you need.",
      es: "NO es tu culpa. NO estás en problemas. No hiciste nada malo. Los niños llegan al cuidado de crianza cuando los adultos de su casa no pueden mantenerlos seguros en este momento. Ese es un problema de adultos, no de niños. Muchas personas están trabajando para ayudarte a ti y a tu familia. Está bien sentirte triste, enojado/a o confundido/a. Si quieres saber más, pregúntale a tu trabajador/a de casos o a tu abogado/a. Puedes preguntar todas las veces que necesites.",
    },
    keywords: {
      en: ["why was i taken", "taken away", "taken from my home", "removed", "why am i here", "why am i in foster care", "why cant i go home", "my fault", "is it my fault", "did i do something wrong", "am i in trouble", "in trouble", "trouble", "am i bad", "punished", "blame", "why did they take me", "when can i go home", "go home", "taked", "falt"],
      es: ["por que me sacaron", "me sacaron de mi casa", "me quitaron", "me llevaron", "por que estoy aqui", "por que estoy en cuidado de crianza", "por que no puedo ir a casa", "mi culpa", "es mi culpa", "hice algo malo", "estoy en problemas", "problemas", "soy malo", "castigo", "cuando puedo ir a casa", "volver a casa", "regresar a casa"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-what-is-dcs","q-contact-parents","q-what-is-reunification"],
  },

  {
    id: "q-what-is-dcs",
    question: {
      en: "What is DCS?",
      es: "¿Qué es DCS?",
    },
    answer: {
      en: "DCS stands for the Department of Child Safety. It's the Arizona government agency in charge of your foster care case. DCS workers — called caseworkers or case managers — are the people responsible for making sure you're safe and that your needs are being met. They're the ones who create your case plan and work with the court.",
      es: "DCS son las siglas del Departamento de Seguridad Infantil. Es la agencia del gobierno de Arizona a cargo de tu caso de cuidado de crianza. Los trabajadores de DCS — llamados trabajadores de casos — son las personas responsables de asegurarse de que estés seguro/a y que tus necesidades se estén cumpliendo.",
    },
    answer1012: {
      en: "DCS stands for the Department of Child Safety. They're a group of people in Arizona whose job is to make sure kids are safe. Your caseworker works for DCS. They check on you, make sure you have what you need, and help figure out what happens next.",
      es: "DCS significa el Departamento de Seguridad Infantil. Son un grupo de personas en Arizona cuyo trabajo es asegurarse de que los niños estén seguros. Tu trabajador/a de casos trabaja para DCS. Te visitan, se aseguran de que tengas lo que necesitas y ayudan a decidir qué pasa después.",
    },
    keywords: {
      en: ["dcs", "cps", "department of child safety", "child protective services", "social services", "who are these people", "the state", "dsc"],
      es: ["dcs", "cps", "departamento de seguridad infantil", "servicios sociales", "proteccion infantil", "quienes son", "el estado"],
    },
    category: "case",
    ageBands: ["10-12","13-15"],
    relatedIds: ["q-caseworker-role","q-what-is-case-plan"],
  },

  {
    id: "q-caseworker-role",
    question: {
      en: "What does my caseworker do?",
      es: "¿Qué hace mi trabajador/a de casos?",
    },
    answer: {
      en: "Your caseworker is the DCS employee assigned to your case. They're responsible for making sure you're safe, that your basic needs are met, and that your case plan is being followed. They should visit you regularly — at least once a month. You can bring your worries, questions, and requests to them. If you feel like they're not listening, you can ask to speak to their supervisor.",
      es: "Tu trabajador/a de casos es el empleado/a de DCS asignado a tu caso. Son responsables de asegurarse de que estés seguro/a, que tus necesidades básicas se cubran y que se siga tu plan de caso. Deben visitarte regularmente — al menos una vez al mes. Puedes llevarles tus preocupaciones, preguntas y solicitudes.",
    },
    answer1012: {
      en: "Your caseworker is the person from DCS who is in charge of helping you. They check on you, make sure you have what you need, and talk to the judge about your case. They should come see you at least once a month. If you have questions or something is bothering you, your caseworker is someone you can talk to.",
      es: "Tu trabajador/a de casos es la persona de DCS que está a cargo de ayudarte. Te visitan, se aseguran de que tengas lo que necesitas y hablan con el juez sobre tu caso. Deben venir a verte al menos una vez al mes. Si tienes preguntas o algo te molesta, puedes hablar con tu trabajador/a de casos.",
    },
    keywords: {
      en: ["caseworker", "case worker", "case manager", "social worker", "my worker", "dcs worker", "what does my worker do", "casworker"],
      es: ["trabajador de casos", "trabajadora de casos", "trabajador social", "trabajadora social", "mi trabajador", "que hace mi trabajador", "administrador de casos"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-caseworker-visits","q-what-is-case-plan"],
  },

  {
    id: "q-what-is-case-plan",
    question: {
      en: "What is a case plan?",
      es: "¿Qué es un plan de caso?",
    },
    answer: {
      en: "A case plan is a written plan for your case. It says what the goal is, like going home, living with a relative, or being adopted. It also lists the steps to get there and the help you should be getting.\n\nYou have the right to know what is in your case plan. You can also share what you think and what you want.",
      es: "Un plan de caso es un plan escrito para tu caso. Dice cuál es la meta, como regresar a casa, vivir con un familiar o ser adoptado/a. También dice los pasos para llegar ahí y la ayuda que debes recibir.\n\nTienes derecho a saber qué hay en tu plan de caso. También puedes decir lo que piensas y lo que quieres.",
    },
    answer1012: {
      en: "A case plan is like a written plan for what's going to happen next. It talks about the goal — like going back home or living with a family member — and what needs to happen to get there. You can ask to hear about it, and you can share what YOU want. Your feelings matter.",
      es: "Un plan de caso es como un plan escrito de lo que va a pasar después. Habla sobre el objetivo — como regresar a casa o vivir con un familiar — y lo que tiene que pasar para lograrlo. Puedes pedir que te lo expliquen y puedes decir lo que TÚ quieres. Tus sentimientos importan.",
    },
    keywords: {
      en: ["case plan", "my plan", "plan", "goals", "what happens next", "whats going to happen to me", "what will happen"],
      es: ["plan de caso", "mi plan", "plan", "metas", "que pasa despues", "que va a pasar conmigo", "que pasara"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-case-plan-input","q-caseworker-role"],
  },

  {
    id: "q-caseworker-visits",
    question: {
      en: "How often should my caseworker visit me?",
      es: "¿Con qué frecuencia debe visitarme mi trabajador/a de casos?",
    },
    answer: {
      en: "Your caseworker is supposed to visit you in person at least once a month. You should be able to talk to them alone. That means your foster parent or caregiver is not listening.\n\nAre the visits not happening? Can't talk alone? Tell your lawyer or your caseworker's supervisor (their boss).",
      es: "Tu trabajador/a de casos debe visitarte en persona al menos una vez al mes. Debes poder hablar a solas con él o ella. Eso quiere decir que tu familia de crianza o la persona que te cuida no está escuchando.\n\n¿No te visita? ¿No pueden hablar a solas? Díselo a tu abogado/a o al supervisor de tu trabajador/a de casos (su jefe).",
    },
    keywords: {
      en: ["visit", "how often", "never see my caseworker", "caseworker never comes", "wont call me back", "doesnt answer", "contact my caseworker", "monthly visit"],
      es: ["visita", "que tan seguido", "nunca veo a mi trabajador", "mi trabajador no viene", "no me contesta", "no me llama", "visita mensual"],
    },
    category: "case",
    ageBands: ["13-15","16-17"],
    relatedIds: ["q-caseworker-role","q-rights-ignored"],
  },

  {
    id: "q-dont-like-foster-home",
    question: {
      en: "What if I don't like my foster home?",
      es: "¿Qué pasa si no me gusta mi hogar de crianza?",
    },
    answer: {
      en: "It's okay to feel that way, and it's okay to say it. Start by telling your caseworker what isn't working — the rules, how you're treated, or just not feeling like you fit. You can ask to talk to them alone. Sometimes a talk or some extra support can fix things. If it still isn't working, tell your lawyer or your CASA, and ask if a different home is possible. It isn't always quick, but your voice counts. If you feel unsafe or someone is hurting you, that is different. Tell someone right away or call 1-888-767-2445. In an emergency, call 911.",
      es: "Está bien sentirte así, y está bien decirlo. Empieza por decirle a tu trabajador/a de casos qué no está funcionando — las reglas, cómo te tratan, o simplemente que no te sientes parte del hogar. Puedes pedir hablar a solas. A veces una conversación o un poco de apoyo extra puede arreglar las cosas. Si sigue sin funcionar, dile a tu abogado/a o a tu CASA, y pregunta si es posible otro hogar. No siempre es rápido, pero tu voz cuenta. Si no te sientes seguro/a o alguien te está lastimando, eso es diferente. Dile a alguien de inmediato o llama al 1-888-767-2445. En una emergencia, llama al 911.",
    },
    answer1012: {
      en: "It's okay to feel that way. You are allowed to say it. Tell your caseworker what is hard about your foster home. You can ask to talk to them alone. Sometimes talking about it helps fix things. If it still feels bad, tell your lawyer too. They can ask if another home is possible. If you don't feel safe, or someone is hurting you, tell a grown-up you trust right away or call 1-888-767-2445. If you're in danger right now, call 911.",
      es: "Está bien sentirte así. Puedes decirlo. Dile a tu trabajador/a de casos qué es difícil en tu hogar de crianza. Puedes pedir hablar a solas. A veces hablar ayuda a arreglar las cosas. Si todavía te sientes mal, dile también a tu abogado/a. Pueden preguntar si es posible otra casa. Si no te sientes seguro/a, o alguien te está lastimando, dile a un adulto de confianza de inmediato o llama al 1-888-767-2445. Si estás en peligro ahora mismo, llama al 911.",
    },
    keywords: {
      en: ["dont like my foster home", "dont like", "hate my foster home", "hate it here", "hate", "foster home", "foster parents", "foster mom", "foster dad", "group home", "placement", "mean", "unfair rules", "not happy", "unhappy", "want to leave", "want to move", "new home", "different home", "run away", "runaway", "dont fit in", "lonely", "they are mean to me"],
      es: ["no me gusta mi hogar", "no me gusta mi casa", "no me gusta", "odio mi hogar", "odio estar aqui", "odio", "hogar de crianza", "casa de crianza", "padres de crianza", "hogar grupal", "colocacion", "malos", "reglas injustas", "no estoy feliz", "quiero irme", "quiero mudarme", "otra casa", "otro hogar", "escaparme", "huir", "me siento solo", "me siento sola", "me tratan mal"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-can-i-be-moved","q-feel-unsafe-placement","q-caseworker-role"],
  },

  {
    id: "q-can-i-be-moved",
    question: {
      en: "Can I be moved to a different home without warning?",
      es: "¿Me pueden mover a otro hogar sin aviso?",
    },
    answer: {
      en: "Moves should be planned ahead when they can be. Someone should tell you what is happening and why. If there is a safety problem right now, you may be moved fast.\n\nYou have the right to know about a move that affects you. What you want should count, too. If you are being moved and no one will tell you why, ask your caseworker or your lawyer.",
      es: "Las mudanzas se deben planear con tiempo cuando se pueda. Alguien debe decirte qué está pasando y por qué. Si hay un problema de seguridad en ese momento, tal vez te muevan rápido.\n\nTienes derecho a saber de una mudanza que te afecta. Lo que tú quieres también debe contar. Si te van a mover y nadie te dice por qué, pregúntale a tu trabajador/a de casos o a tu abogado/a.",
    },
    answer1012: {
      en: "Usually, someone should tell you before you move to a new home and explain why. Sometimes moves happen quickly if there's a safety problem, but you should still be told what's going on. If nobody is telling you why, ask your caseworker or your lawyer.",
      es: "Normalmente, alguien debe decirte antes de que te mudes a una nueva casa y explicarte por qué. A veces las mudanzas pasan rápido si hay un problema de seguridad, pero igual deben decirte lo que está pasando. Si nadie te dice por qué, pregúntale a tu trabajador/a de casos o a tu abogado/a.",
    },
    keywords: {
      en: ["move", "moved", "moving", "move me", "move me without telling me", "without telling me", "without warning", "new home", "new placement", "change homes", "switch homes", "do i have to move", "why am i moving", "pack my stuff", "moveing"],
      es: ["mudar", "mudarme", "mudanza", "moverme", "me pueden mudar", "sin avisarme", "sin decirme", "sin aviso", "nueva casa", "nuevo hogar", "cambiar de casa", "tengo que mudarme", "por que me mudan", "empacar"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-caseworker-role","q-rights-ignored"],
  },

  {
    id: "q-case-plan-input",
    question: {
      en: "Can I say what I want in my case plan?",
      es: "¿Puedo decir lo que quiero en mi plan de caso?",
    },
    answer: {
      en: "Yes — your voice matters in your case plan. You have the right to participate in case planning meetings and to share what you want. If you're 14 or older, DCS is required to involve you in creating your case plan. Don't be afraid to say what your goals are, what you're worried about, or what you need — that's exactly what these meetings are for.",
      es: "Sí — tu voz importa en tu plan de caso. Tienes derecho a participar en las reuniones de planificación de casos y a compartir lo que quieres. Si tienes 14 años o más, DCS está obligado a involucrarte en la creación de tu plan de caso.",
    },
    keywords: {
      en: ["my opinion", "have a say", "say what i want", "my choice", "do i get to decide", "nobody asks me", "what i want", "my voice"],
      es: ["mi opinion", "puedo opinar", "decir lo que quiero", "mi decision", "puedo decidir", "nadie me pregunta", "lo que quiero", "mi voz"],
    },
    category: "case",
    ageBands: ["13-15","16-17"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-is-case-plan","q-speak-at-hearing"],
  },

  // ── COURT ───────────────────────────────────────────────────────────────────

  {
    id: "q-what-is-dependency-hearing",
    question: {
      en: "What is a dependency hearing?",
      es: "¿Qué es una audiencia de dependencia?",
    },
    answer: {
      en: "A dependency hearing is a court meeting where a judge decides whether you need to be in foster care. It usually happens early in your case. The judge will hear from DCS and your family to figure out what's safest for you. You can attend, and your lawyer will speak on your behalf. It can feel scary, but it's okay to ask your lawyer to explain what's happening before you go.",
      es: "Una audiencia de dependencia es una reunión en el tribunal donde un juez decide si necesitas estar en el sistema de cuidado de crianza. Generalmente ocurre al principio de tu caso. El juez escuchará a DCS y a tu familia para determinar qué es más seguro para ti. Puedes ir, y tu abogado/a hablará por ti. Puede dar miedo, pero está bien pedirle a tu abogado/a que te explique antes lo que va a pasar.",
    },
    keywords: {
      en: ["dependency", "hearing", "court", "judge", "court date", "what is court", "go to court", "dependancy"],
      es: ["dependencia", "audiencia", "tribunal", "corte", "juez", "fecha de corte", "que es la corte", "ir a la corte"],
    },
    category: "court",
    ageBands: ["13-15","16-17","18-21"],
    relatedIds: ["q-speak-at-hearing","q-what-does-attorney-do"],
  },

  {
    id: "q-what-is-permanency-hearing",
    question: {
      en: "What is a permanency hearing?",
      es: "¿Qué es una audiencia de permanencia?",
    },
    answer: {
      en: "A permanency hearing is a court meeting about your long-term plan. The judge decides where you will live and who will care for you. The plan is usually one of these:\n\n• Going back home (also called reunification)\n• Adoption\n• Living with a legal guardian\n• Long-term foster care\n\nYou have the right to go to your hearing and speak to the judge, at any age. So say what you want.\n\nIf the plan is adoption and you are 12 or older, you usually have to agree to it in court. A judge can go ahead without your yes only after a hearing, and only if that is clearly best for you. If you don't want to be adopted, tell your lawyer right away.",
      es: "Una audiencia de permanencia es una reunión en la corte sobre tu plan a largo plazo. El juez decide dónde vivirás y quién te cuidará. El plan casi siempre es uno de estos:\n\n• Regresar a casa (también se llama reunificación)\n• Adopción\n• Vivir con un tutor legal\n• Cuidado de crianza a largo plazo\n\nTienes derecho a ir a tu audiencia y hablar con el juez, a cualquier edad. Así que di lo que quieres.\n\nSi el plan es la adopción y tienes 12 años o más, por lo general tienes que decir que sí en la corte. Un juez puede seguir adelante sin tu sí solo después de una audiencia, y solo si está claro que es lo mejor para ti. Si no quieres que te adopten, díselo a tu abogado/a de inmediato.",
    },
    keywords: {
      en: ["permanency", "permanent", "hearing", "adoption", "adopted", "guardianship", "where will i live forever", "long term", "permanancy"],
      es: ["permanencia", "permanente", "audiencia", "adopcion", "adoptado", "tutela", "donde voy a vivir", "largo plazo"],
    },
    category: "court",
    ageBands: ["13-15","16-17","18-21"],
    relatedIds: ["q-speak-at-hearing","q-what-is-dependency-hearing"],
  },

  {
    id: "q-speak-at-hearing",
    question: {
      en: "Can I speak at my court hearing?",
      es: "¿Puedo hablar en mi audiencia?",
    },
    answer: {
      en: "Yes. You have the right to be heard at your court hearings. You can speak directly to the judge, or your lawyer can speak on your behalf — or both. If you're nervous, it helps to write down what you want to say ahead of time and practice it with your lawyer. Judges want to know what you think, especially about where you want to live and who you want to be with.",
      es: "Sí. Tienes derecho a ser escuchado/a en tus audiencias. Puedes hablarle directamente al juez, o tu abogado/a puede hablar en tu nombre — o ambos. Si estás nervioso/a, ayuda escribir lo que quieres decir con anticipación y practicarlo con tu abogado/a. Los jueces quieren saber lo que piensas, sobre todo dónde quieres vivir y con quién quieres estar.",
    },
    keywords: {
      en: ["talk to the judge", "speak in court", "tell the judge", "go to court", "do i have to go to court", "scared of court", "testify", "letter to the judge"],
      es: ["hablar con el juez", "hablar en la corte", "decirle al juez", "ir a la corte", "tengo que ir a la corte", "miedo de la corte", "testificar", "carta al juez"],
    },
    category: "court",
    ageBands: ["13-15","16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-is-permanency-hearing","q-right-to-lawyer"],
  },

  {
    id: "q-what-is-reunification",
    question: {
      en: "What does reunification mean?",
      es: "¿Qué significa reunificación?",
    },
    answer: {
      en: "Reunification means going back to live with your parent or guardian. It's the goal DCS works toward when it's safe to do so. For reunification to happen, the court needs to see that the problems that led to you being placed in foster care have been addressed. Your caseworker and judge will talk about this at your hearings. You can share your feelings about it — your voice is part of this decision.",
      es: "La reunificación significa regresar a vivir con tu padre, madre o tutor/a. Es el objetivo hacia el que trabaja DCS cuando es seguro hacerlo. Para que ocurra, el tribunal necesita ver que los problemas que llevaron a tu colocación en cuidado de crianza han sido resueltos.",
    },
    keywords: {
      en: ["reunification", "go home", "going home", "back home", "back with my mom", "back with my parents", "when can i go home", "live with my mom again", "reunify"],
      es: ["reunificacion", "volver a casa", "regresar a casa", "volver con mi mama", "volver con mis padres", "cuando puedo volver a casa", "vivir con mi mama otra vez"],
    },
    category: "court",
    ageBands: ["13-15","16-17"],
    relatedIds: ["q-what-is-permanency-hearing","q-what-is-case-plan"],
  },

  {
    id: "q-what-is-icwa",
    question: {
      en: "What is ICWA and does it apply to me?",
      es: "¿Qué es ICWA y me aplica?",
    },
    answer: {
      en: "ICWA is the Indian Child Welfare Act. It is a federal law. It gives extra protections to Native American children in foster care cases.\n\nICWA may apply to you if you are a member of a federally recognized tribe, or if you could enroll in one. If it does apply, your tribe has the right to be told about your case and to take part in it. There are also stricter rules about where you can live.\n\nThink ICWA might apply to you? Talk to your lawyer.",
      es: "ICWA es la Ley de Bienestar del Niño Indígena. Es una ley federal. Da protecciones adicionales a los niños nativos americanos en casos de cuidado de crianza.\n\nICWA puede aplicarse a ti si eres miembro de una tribu reconocida por el gobierno federal, o si podrías inscribirte en una. Si se aplica, tu tribu tiene derecho a que le avisen de tu caso y a participar. También hay reglas más estrictas sobre dónde puedes vivir.\n\n¿Crees que ICWA puede aplicarse a ti? Habla con tu abogado/a.",
    },
    keywords: {
      en: ["icwa", "tribe", "tribal", "native", "native american", "im native", "indian", "american indian", "indigenous", "navajo", "dine", "apache", "hopi", "tohono oodham", "reservation", "rez", "my tribe", "enrolled", "icwa law", "ikwa"],
      es: ["icwa", "tribu", "tribal", "nativo", "nativo americano", "indigena", "navajo", "reservacion", "mi tribu"],
    },
    category: "court",
    ageBands: ["13-15","16-17","18-21"],
    relatedIds: ["q-what-are-my-rights","q-what-does-attorney-do"],
  },

  // ── SAFETY ──────────────────────────────────────────────────────────────────

  {
    id: "q-feel-unsafe-placement",
    question: {
      en: "What do I do if I feel unsafe where I'm living?",
      es: "¿Qué hago si no me siento seguro/a donde vivo?",
    },
    answer: {
      en: "Your safety is the most important thing. If you are in danger right now, call 911. If it's not an emergency but you're worried, tell your caseworker, your lawyer, or another adult you trust — like a teacher or a counselor. If you're under 18, you can also call the DCS Child Abuse Hotline at 1-888-767-2445 any time, day or night. You can also call or text 988 any time to talk with someone. You deserve to feel safe where you live, and speaking up is the right thing to do.",
      es: "Tu seguridad es lo más importante. Si estás en peligro ahora mismo, llama al 911. Si no es una emergencia pero estás preocupado/a, dile a tu trabajador/a de casos, a tu abogado/a o a otro adulto de confianza — como un maestro/a o un consejero/a. Si tienes menos de 18 años, también puedes llamar a la línea de DCS para reportar abuso al 1-888-767-2445 a cualquier hora, de día o de noche. También puedes llamar o enviar un mensaje al 988 a cualquier hora para hablar con alguien. Mereces sentirte seguro/a donde vives, y hablar es lo correcto.",
    },
    answer1012: {
      en: "If you don't feel safe, that's really important. If you're in danger RIGHT NOW, call 911. If it's not an emergency but you're worried, tell a grown-up you trust — a teacher, a school counselor, or your caseworker. You can also call for help anytime, day or night: 1-888-767-2445. You deserve to feel safe, and asking for help is always the right thing to do.",
      es: "Si no te sientes seguro/a, eso es muy importante. Si estás en peligro AHORA MISMO, llama al 911. Si no es una emergencia pero estás preocupado/a, dile a un adulto de confianza — un maestro/a, un consejero/a de la escuela o tu trabajador/a de casos. También puedes llamar para pedir ayuda a cualquier hora: 1-888-767-2445. Mereces sentirte seguro/a, y pedir ayuda siempre está bien.",
    },
    keywords: {
      en: ["unsafe", "not safe", "dont feel safe", "feel unsafe", "unsafe at home", "scared", "afraid", "scary", "danger", "in danger", "frightened", "threatened", "bullied", "bully", "yelling", "they scare me", "i am scared", "help me", "unsaf"],
      es: ["inseguro", "insegura", "no me siento seguro", "no me siento segura", "no estoy seguro", "seguro", "segura", "miedo", "tengo miedo", "asustado", "asustada", "peligro", "en peligro", "amenaza", "me gritan", "me dan miedo", "ayudame"],
    },
    category: "safety",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-crisis-numbers","q-report-abuse"],
  },

  {
    id: "q-crisis-numbers",
    question: {
      en: "Who can I call if I need help right now?",
      es: "¿A quién puedo llamar si necesito ayuda ahora mismo?",
    },
    answer: {
      en: "You are not alone. Here are people who will pick up:\n\n• Emergency: Call 911\n• 988 Suicide & Crisis Lifeline: Call or text 988 (24/7)\n• Crisis Text Line: Text HOME to 741741\n• DCS Child Abuse Hotline: 1-888-767-2445 (24/7)\n• Teen Lifeline (Arizona): Call or text 602-248-8336, or call 1-800-248-8336 outside Maricopa County (teens helping teens)\n• 211 Arizona: Call 2-1-1 for local help with shelter, food, and more\n\nAny of these are safe to call. No one will get in trouble for reaching out.",
      es: "No estás solo/a. Aquí hay personas que te van a contestar:\n\n• Emergencia: Llama al 911\n• Línea 988 de Prevención del Suicidio y Crisis: Llama o envía un mensaje al 988 (24/7)\n• Crisis Text Line: Envía HOLA al 741741\n• Línea de DCS para reportar abuso: 1-888-767-2445 (24/7)\n• Teen Lifeline (Arizona): Llama o envía un mensaje al 602-248-8336, o llama al 1-800-248-8336 fuera del condado de Maricopa (jóvenes que ayudan a jóvenes)\n• 211 Arizona: Llama al 2-1-1 para ayuda local con refugio, comida y más\n\nEs seguro llamar a cualquiera de estos números. Nadie se meterá en problemas por pedir ayuda.",
    },
    answer1012: {
      en: "Here are people who will answer the phone and help you:\n\n• If it's an emergency: Call 911\n• If you feel very sad or scared and want to talk: Call or text 988\n• If you want to text someone: Text HOME to 741741\n• If someone is hurting you or you don't feel safe: Call 1-888-767-2445 (anytime, day or night)\n• If you need food, clothes, or other help: Call 2-1-1\n\nYou will NOT get in trouble for calling any of these numbers.",
      es: "Aquí hay personas que contestarán el teléfono y te ayudarán:\n\n• Si es una emergencia: Llama al 911\n• Si te sientes muy triste o con miedo y quieres hablar: Llama o envía un mensaje al 988\n• Si quieres enviar un mensaje: Envía HOLA al 741741\n• Si alguien te está lastimando o no te sientes seguro/a: Llama al 1-888-767-2445 (a cualquier hora)\n• Si necesitas comida, ropa u otra ayuda: Llama al 2-1-1\n\nNO te meterás en problemas por llamar a ninguno de estos números.",
    },
    keywords: {
      en: ["help", "need help", "help me", "phone numbers", "hotline", "crisis", "emergency", "911", "988", "211", "call", "text", "talk to someone", "someone to talk to", "sad", "lonely", "depressed", "suicide", "food", "hungry", "nothing to eat", "clothes", "shelter", "teen lifeline", "numbers"],
      es: ["ayuda", "necesito ayuda", "ayudame", "numeros de telefono", "linea de ayuda", "crisis", "emergencia", "911", "988", "211", "llamar", "mensaje", "hablar con alguien", "triste", "solo", "sola", "deprimido", "suicidio", "comida", "hambre", "tengo hambre", "nada que comer", "ropa", "refugio"],
    },
    category: "safety",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-feel-unsafe-placement","q-report-abuse"],
  },

  {
    id: "q-report-abuse",
    question: {
      en: "What if someone is hurting me?",
      es: "¿Qué hago si alguien me está lastimando?",
    },
    answer: {
      en: "What's happening to you is not okay, and it is not your fault. If you're in danger right now, call 911. You can report it. If you're under 18, call the DCS Child Abuse Hotline anytime at 1-888-767-2445. If you're 18 or older, call 911 or your local police, and tell your caseworker or your lawyer. You can also tell an adult you trust — a teacher, counselor, or coach. You won't be in trouble for speaking up. You deserve to be safe.",
      es: "Lo que te está pasando no está bien, y no es tu culpa. Si estás en peligro ahora mismo, llama al 911. Puedes reportarlo. Si tienes menos de 18 años, llama a la línea de DCS para reportar abuso a cualquier hora al 1-888-767-2445. Si tienes 18 años o más, llama al 911 o a la policía local, y dile a tu trabajador/a de casos o a tu abogado/a. También puedes decirle a un adulto de confianza — un maestro/a, consejero/a o entrenador/a. No te meterás en problemas por hablar. Mereces estar seguro/a.",
    },
    answer1012: {
      en: "If someone is hurting you, that is NOT okay and it is NOT your fault. Tell a grown-up you trust right away — a teacher, coach, school counselor, or your caseworker. You can also call for help at 1-888-767-2445 any time, day or night. If you're in danger right now, call 911. You will NOT get in trouble for telling someone. You deserve to be safe.",
      es: "Si alguien te está lastimando, eso NO está bien y NO es tu culpa. Dile a un adulto de confianza de inmediato — un maestro/a, entrenador/a, consejero/a de la escuela o tu trabajador/a de casos. También puedes llamar al 1-888-767-2445 a cualquier hora. Si estás en peligro ahora mismo, llama al 911. NO te meterás en problemas por decirle a alguien. Mereces estar seguro/a.",
    },
    keywords: {
      en: ["abuse", "abused", "abusing", "hurt", "hurting me", "hits me", "hit", "hitting", "beat", "beating", "touched", "touching me", "molested", "rape", "neglect", "mean to me", "hurts me", "someone hurt me", "report", "tell someone", "bruise", "yells at me", "abuze", "abusse"],
      es: ["abuso", "abusan", "abusaron", "maltrato", "me lastima", "me lastiman", "me pega", "me pegan", "golpes", "golpea", "me toco", "me tocan", "violacion", "negligencia", "me hacen daño", "alguien me lastimo", "reportar", "decirle a alguien", "moreton", "me gritan"],
    },
    category: "safety",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-crisis-numbers","q-feel-unsafe-placement"],
  },

  // ── CORNER (Who's in My Corner) ─────────────────────────────────────────────

  {
    id: "q-who-is-casa",
    question: {
      en: "What is a CASA or Guardian ad Litem?",
      es: "¿Qué es un CASA o un tutor ad litem?",
    },
    answer: {
      en: "A CASA (Court Appointed Special Advocate) is a trained volunteer who the judge assigns to speak up for you — just for you. They're not a DCS worker. They get to know you, find out what you need, and tell the judge what they think is best for your future. A Guardian ad Litem is similar — it's a lawyer the court appoints to represent your best interests. Both are on your side.",
      es: "Un CASA (Defensor Especial Designado por el Tribunal) es un voluntario capacitado que el juez asigna para hablar por ti — solo por ti. No es un trabajador/a de DCS. Te conocen, descubren lo que necesitas y le dicen al juez lo que creen que es mejor para tu futuro.",
    },
    answer1012: {
      en: "A CASA is a special helper that the judge picks just for you. CASA stands for Court Appointed Special Advocate — that means the judge asked this person to look out for you. They're a volunteer, not a DCS worker. Their job is to get to know you and tell the judge what they think you need. They're on YOUR side.",
      es: "Un CASA es un ayudante especial que el juez elige solo para ti. CASA significa Defensor Especial Designado por el Tribunal — eso quiere decir que el juez le pidió a esta persona que te cuide. Son un voluntario/a, no un trabajador/a de DCS. Su trabajo es conocerte y decirle al juez lo que creen que necesitas. Están de TU lado.",
    },
    keywords: {
      en: ["casa", "casa volunteer", "guardian ad litem", "gal", "advocate", "volunteer", "who is on my side", "my helper"],
      es: ["casa", "voluntario casa", "tutor ad litem", "gal", "defensor", "voluntario", "quien esta de mi lado", "mi ayudante"],
    },
    category: "corner",
    ageBands: ["10-12","13-15"],
    relatedIds: ["q-what-does-attorney-do","q-right-to-lawyer"],
  },

  {
    id: "q-what-does-attorney-do",
    question: {
      en: "What does my lawyer do?",
      es: "¿Qué hace mi abogado/a?",
    },
    answer: {
      en: "Your lawyer — sometimes called your attorney or your counsel — is there to represent what you want. Not what your parents want. Not what DCS wants. What YOU want. They speak for you in court, help you understand what's happening in your case, and can push back on decisions you disagree with. If you don't know who your lawyer is, ask your caseworker right away.",
      es: "Tu abogado/a está ahí para representar lo que tú quieres. No lo que quieren tus padres. No lo que quiere DCS. Lo que TÚ quieres. Habla por ti en el tribunal, te ayuda a entender lo que está pasando en tu caso y puede cuestionar decisiones con las que no estás de acuerdo. Si no sabes quién es tu abogado/a, pregúntale de inmediato a tu trabajador/a de casos.",
    },
    answer1012: {
      en: "Your lawyer (also called your attorney) works for YOU. Their job is to listen to what YOU want and tell the judge. They're not there for your parents or for DCS — they're there for you. They can help you understand what's happening and speak up for you. If you don't know who your lawyer is, ask your caseworker.",
      es: "Tu abogado/a trabaja para TI. Su trabajo es escuchar lo que TÚ quieres y decirle al juez. No están ahí para tus padres ni para DCS — están ahí para ti. Pueden ayudarte a entender lo que está pasando y hablar por ti. Si no sabes quién es tu abogado/a, pregúntale a tu trabajador/a de casos.",
    },
    keywords: {
      en: ["attorney", "lawyer", "my lawyer", "what does my lawyer do", "who is my lawyer", "talk to my lawyer", "legal", "laywer", "lawer"],
      es: ["abogado", "abogada", "mi abogado", "que hace mi abogado", "quien es mi abogado", "hablar con mi abogado", "legal"],
    },
    category: "corner",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-right-to-lawyer","q-who-is-casa"],
  },

  {
    id: "q-what-is-ombudsman",
    question: {
      en: "What is the DCS Ombudsman?",
      es: "¿Qué es el Ombudsman (defensor del pueblo) de DCS?",
    },
    answer: {
      en: "The DCS Office of the Ombudsman helps when you feel DCS isn't treating you fairly or following the rules. This office is part of DCS, but its job is to listen to complaints and try to fix them. If you've already talked to your caseworker and their supervisor and nothing has changed, this is your next step. Call 1-877-527-0765 (or 602-364-0777). The call is free. If that still doesn't help, there is an office that is not part of DCS: the Arizona Ombudsman-Citizens' Aide, at 602-277-7292. Your lawyer can help you too.",
      es: "La Oficina del Ombudsman (defensor del pueblo) de DCS ayuda cuando sientes que DCS no te trata de forma justa o no sigue las reglas. Esta oficina es parte de DCS, pero su trabajo es escuchar quejas y tratar de resolverlas. Si ya hablaste con tu trabajador/a de casos y su supervisor/a y nada cambió, este es tu siguiente paso. Llama al 1-877-527-0765 (o al 602-364-0777). La llamada es gratis. Si eso tampoco ayuda, hay una oficina que no es parte de DCS: el Ombudsman de Arizona (Arizona Ombudsman-Citizens' Aide), al 602-277-7292. Tu abogado/a también puede ayudarte.",
    },
    keywords: {
      en: ["ombudsman", "ombudsmen", "complaint", "complain about dcs", "report dcs", "report my caseworker", "citizens aide", "who do i complain to", "ombusman", "omnibudsman"],
      es: ["ombudsman", "defensor del pueblo", "queja", "quejarme de dcs", "reportar a dcs", "reportar a mi trabajador", "a quien me quejo"],
    },
    category: "corner",
    ageBands: ["13-15","16-17","18-21"],
    relatedIds: ["q-rights-ignored","q-what-are-my-rights"],
  },

  {
    id: "q-fostering-advocates",
    question: {
      en: "What is Fostering Advocates Arizona?",
      es: "¿Qué es Fostering Advocates Arizona?",
    },
    answer: {
      en: "Fostering Advocates Arizona is a nonprofit run by and for people who have been in foster care. They can help you know your rights, navigate the system, and connect with others who understand what you're going through. They also do policy work to make the system better for everyone. You can find them at fosteringadvocatesarizona.org.",
      es: "Fostering Advocates Arizona es una organización sin fines de lucro dirigida por y para personas que han estado en el cuidado de crianza. Pueden ayudarte a conocer tus derechos, navegar el sistema y conectarte con otros que entienden lo que estás pasando.",
    },
    keywords: {
      en: ["fostering advocates", "faaz", "youth group", "other foster kids", "foster youth group", "meet other foster youth", "advocacy", "speak up"],
      es: ["fostering advocates", "faaz", "grupo de jovenes", "otros jovenes de crianza", "conocer a otros jovenes", "defensa"],
    },
    category: "corner",
    ageBands: ["13-15"],
    relatedIds: ["q-rights-ignored","q-what-is-ombudsman"],
  },

  // ── DOCUMENTS ───────────────────────────────────────────────────────────────

  {
    id: "q-get-birth-certificate",
    question: {
      en: "How do I get my birth certificate?",
      es: "¿Cómo obtengo mi acta de nacimiento?",
    },
    answer: {
      en: "Your caseworker is legally required to make sure you have your birth certificate before you leave care. If you don't have it, ask them — they can request it from the Arizona Department of Health Services at no cost to you. If you're 18 or older and out of care, you can request it yourself from ADHS for a small fee. Don't leave care without this document.",
      es: "Tu trabajador/a de casos está legalmente obligado/a a asegurarse de que tengas tu acta de nacimiento antes de que salgas del sistema. Si no la tienes, pídela — puede solicitarla al Departamento de Salud de Arizona sin costo para ti. Si tienes 18 años o más y ya saliste del cuidado, puedes pedirla tú a ADHS por un costo pequeño. No salgas del cuidado sin este documento.",
    },
    keywords: {
      en: ["birth certificate", "birth cert", "birth record", "vital records", "where was i born", "proof of birth", "birth certifcate"],
      es: ["acta de nacimiento", "certificado de nacimiento", "partida de nacimiento", "registro de nacimiento"],
    },
    category: "documents",
    ageBands: ["16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-what-docs-should-i-have","q-get-state-id"],
  },

  {
    id: "q-get-state-id",
    question: {
      en: "How do I get a state ID or driver's license?",
      es: "¿Cómo obtengo una identificación estatal o licencia de conducir?",
    },
    answer: {
      en: "Your caseworker should help you get a state ID before you leave care. It is part of their job. Ask them to start now. Don't wait until the last minute.\n\nThe Motor Vehicle Division (MVD) asks for:\n\n• One paper that shows who you are, like your birth certificate. It must be the original or a certified copy. A US passport, a Tribal ID card with your photo, or a green card that has not expired can work too.\n• Your Social Security number. You write it on the form.\n• Two papers that show your name and the street address where you live. They must come from two different places, like a bank and a utility company. A letter DCS mailed to you should count as one, but call MVD first to be sure: (602) 255-0072.\n\nIf you are under 18 and in DCS custody, the ID card is free. It is the law (A.R.S. §28-3165). If you are 18 or older, ask your caseworker who pays. The free card does not cover a driver's license, and you have to pass tests to get a license.",
      es: "Tu trabajador/a de casos debe ayudarte a conseguir una identificación estatal antes de que salgas del cuidado. Es parte de su trabajo. Pídele que empiece ahora. No esperes hasta el último momento.\n\nLa División de Vehículos Motorizados (MVD) pide:\n\n• Un papel que muestre quién eres, como tu acta de nacimiento. Debe ser la original o una copia certificada. También puede servir un pasaporte de Estados Unidos, una identificación tribal con tu foto o una tarjeta de residente (green card) que no esté vencida.\n• Tu número de Seguro Social. Lo escribes en el formulario.\n• Dos papeles que muestren tu nombre y la dirección de la calle donde vives. Deben venir de dos lugares diferentes, como un banco y una compañía de luz o agua. Una carta que DCS te mandó por correo debería contar como uno, pero llama primero a MVD para estar seguro/a: (602) 255-0072.\n\nSi tienes menos de 18 años y estás bajo la custodia de DCS, la tarjeta de identificación es gratis. Es la ley (A.R.S. §28-3165). Si tienes 18 años o más, pregúntale a tu trabajador/a de casos quién paga. La tarjeta gratis no incluye la licencia de conducir, y para la licencia tienes que pasar exámenes.",
    },
    keywords: {
      en: ["id", "state id", "id card", "drivers license", "driver license", "license", "permit", "learners permit", "dmv", "mvd", "driving", "learn to drive", "licence"],
      es: ["identificacion", "id estatal", "tarjeta de identificacion", "licencia de conducir", "licencia", "permiso", "dmv", "mvd", "manejar", "aprender a manejar"],
    },
    category: "documents",
    ageBands: ["16-17","18-21"],
    citations: ["A.R.S. §28-3165"],
    relatedIds: ["q-get-birth-certificate","q-what-docs-should-i-have"],
  },

  {
    id: "q-get-social-security-card",
    question: {
      en: "How do I get my Social Security card?",
      es: "¿Cómo obtengo mi tarjeta de Seguro Social?",
    },
    answer: {
      en: "Ask your caseworker, and ask in writing. If you are in DCS custody and 14 or older, Arizona law (A.R.S. §8-514.06) says DCS must give you your Social Security card within 120 days after you ask in writing. Keep a copy of what you sent and the date. If the 120 days pass, tell your lawyer.\n\nYou need your number for jobs, benefits, and a state ID. Most of the time, knowing the number is enough and you won't have to show the card. If you're 18 or older and out of care, you can ask for a new card at ssa.gov. It's free, and it comes by mail in about 5 to 10 business days.",
      es: "Pídesela a tu trabajador/a de casos, y pídela por escrito. Si estás bajo la custodia de DCS y tienes 14 años o más, la ley de Arizona (A.R.S. §8-514.06) dice que DCS debe darte tu tarjeta de Seguro Social en un plazo de 120 días después de que la pidas por escrito. Guarda una copia de lo que mandaste y la fecha. Si pasan los 120 días, dile a tu abogado/a.\n\nNecesitas tu número para empleos, beneficios y una identificación estatal. Casi siempre basta con saber el número y no tendrás que mostrar la tarjeta. Si tienes 18 años o más y ya saliste del cuidado, puedes pedir una tarjeta nueva en ssa.gov. Es gratis, y llega por correo en unos 5 a 10 días hábiles.",
    },
    keywords: {
      en: ["social security", "social security card", "ssn", "social security number", "ss card", "social"],
      es: ["seguro social", "tarjeta de seguro social", "numero de seguro social", "ssn"],
    },
    category: "documents",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-what-docs-should-i-have","q-get-state-id"],
  },

  {
    id: "q-what-docs-should-i-have",
    question: {
      en: "What documents should I have before I leave care?",
      es: "¿Qué documentos debo tener antes de salir del sistema?",
    },
    answer: {
      en: "Before you leave foster care, you should have all of these:\n\n• Birth certificate\n• Social Security card\n• State ID or driver's license\n• Health and immunization records\n• Any educational records (transcripts, IEP if applicable)\n• Insurance card (if you have Medicaid/AHCCCS)\n\nDCS is required to provide all of these to you. If any are missing, ask your caseworker now — don't wait until your last day.",
      es: "Antes de salir del cuidado de crianza, deberías tener todo esto:\n\n• Acta de nacimiento\n• Tarjeta de Seguro Social\n• Identificación estatal o licencia de conducir\n• Registros de salud e inmunización\n• Registros educativos\n• Tarjeta de seguro (si tienes Medicaid/AHCCCS)\n\nDCS está obligado a proveerte todos estos documentos.",
    },
    keywords: {
      en: ["documents", "papers", "paperwork", "what papers do i need", "important papers", "records", "medical records", "before i leave", "aging out checklist"],
      es: ["documentos", "papeles", "que papeles necesito", "papeles importantes", "registros", "historial medico", "antes de salir"],
    },
    category: "documents",
    ageBands: ["16-17","18-21"],
    citations: ["A.R.S. §8-529"],
    relatedIds: ["q-get-birth-certificate","q-get-state-id","q-get-social-security-card"],
  },

  // ── HOUSING ─────────────────────────────────────────────────────────────────

  {
    id: "q-housing-options-at-18",
    question: {
      en: "What are my housing options when I turn 18?",
      es: "¿Cuáles son mis opciones de vivienda cuando cumpla 18?",
    },
    answer: {
      en: "You have more choices than you might think. If you stay in Extended Foster Care (EFC), you still get help with housing. If you are moving out, you could:\n\n• Live in a transitional living program (housing for a short time, with support)\n• Get your own place, with help paying rent\n• Stay with a former foster family\n• Live in a college dorm, if you are going to school\n\nTo see programs for young adults, open Find Resources and pick housing. We have checked the phone numbers there.\n\nYou don't have to figure this out alone. Ask your caseworker to start planning at least 6 months before you turn 18.",
      es: "Tienes más opciones de las que crees. Si te quedas en el Cuidado de Crianza Extendido (EFC), sigues recibiendo ayuda con vivienda. Si vas a salir, podrías:\n\n• Vivir en un programa de vivienda transitoria (vivienda por poco tiempo, con apoyo)\n• Tener tu propio lugar, con ayuda para pagar la renta\n• Quedarte con una familia de crianza anterior\n• Vivir en un dormitorio de la universidad, si vas a estudiar\n\nPara ver programas para adultos jóvenes, abre Encuentra Recursos y elige vivienda. Hemos revisado los teléfonos que hay ahí.\n\nNo tienes que resolver esto solo/a. Pídele a tu trabajador/a de casos empezar a planear por lo menos 6 meses antes de cumplir 18.",
    },
    keywords: {
      en: ["housing", "place to live", "where will i live", "apartment", "rent", "aging out", "age out", "turn 18", "move out", "live on my own", "roommate"],
      es: ["vivienda", "donde vivir", "donde voy a vivir", "apartamento", "renta", "alquiler", "cumplir 18", "mudarme solo", "vivir solo", "compañero de cuarto"],
    },
    category: "housing",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-what-is-efc","q-transitional-housing"],
  },

  {
    id: "q-transitional-housing",
    question: {
      en: "What is transitional housing?",
      es: "¿Qué es la vivienda transitoria?",
    },
    answer: {
      en: "Transitional housing is a safe place to live for a short time while you get on your feet. It is usually for young adults ages 18 to 24. It is not forever. Most places also give you support, like job training, life skills classes, and help finding your own apartment.\n\nTo find one, open Find Resources and pick housing. You can also ask your caseworker.",
      es: "La vivienda transitoria es un lugar seguro donde vivir por poco tiempo mientras te estabilizas. Por lo general es para adultos jóvenes de 18 a 24 años. No es para siempre. La mayoría de los lugares también te dan apoyo, como capacitación para un trabajo, clases de habilidades para la vida y ayuda para encontrar tu propio apartamento.\n\nPara encontrar uno, abre Encuentra Recursos y elige vivienda. También puedes preguntarle a tu trabajador/a de casos.",
    },
    keywords: {
      en: ["transitional housing", "transitional living", "tlp", "supported housing", "housing program", "independent living program"],
      es: ["vivienda transitoria", "vivienda de transicion", "programa de vivienda", "vida independiente"],
    },
    category: "housing",
    ageBands: ["18-21"],
    relatedIds: ["q-housing-options-at-18","q-nowhere-to-go-tonight"],
  },

  {
    id: "q-nowhere-to-go-tonight",
    question: {
      en: "I have nowhere to go tonight. What do I do?",
      es: "No tengo adónde ir esta noche. ¿Qué hago?",
    },
    answer: {
      en: "You don't have to sleep outside tonight. Call 211 (dial 2-1-1) — they can help you find emergency shelter in your area. They are open 9 a.m. to 7 p.m. every day. Any other time, text the word SAFE and where you are (address, city, state) to 44357. It is free and works day and night. If you are in danger, call 911. You can also open Find Resources and pick housing to see youth shelters and young adult housing with phone numbers we have checked. If you're still in foster care and your placement broke down, call your caseworker's emergency line immediately — DCS is required to find you safe placement.",
      es: "No tienes que dormir en la calle esta noche. Llama al 211 (marca 2-1-1) — te pueden ayudar a encontrar un refugio de emergencia en tu área. Abren de 9 a.m. a 7 p.m. todos los días. A cualquier otra hora, envía la palabra SAFE y dónde estás (dirección, ciudad, estado) al 44357. Es gratis y funciona de día y de noche. Si estás en peligro, llama al 911. También puedes abrir Encuentra Recursos y elegir vivienda para ver refugios para jóvenes y vivienda para adultos jóvenes con teléfonos que hemos revisado. Si todavía estás en cuidado de crianza y tu colocación terminó, llama a la línea de emergencia de tu trabajador/a de casos de inmediato.",
    },
    keywords: {
      en: ["homeless", "nowhere to go", "no place to stay", "no place to sleep", "kicked out", "on the street", "shelter", "sleeping outside", "sleep in my car", "couch surfing", "need a bed", "tonight", "homless"],
      es: ["sin hogar", "no tengo a donde ir", "no tengo donde dormir", "no tengo donde quedarme", "me corrieron", "me echaron", "en la calle", "refugio", "albergue", "dormir afuera", "esta noche"],
    },
    category: "housing",
    ageBands: ["18-21"],
    relatedIds: ["q-transitional-housing","q-housing-options-at-18"],
  },

  {
    id: "q-stay-with-former-family",
    question: {
      en: "Can I stay with my former foster family?",
      es: "¿Puedo quedarme con mi familia de acogida anterior?",
    },
    answer: {
      en: "Yes, if they agree and it is safe. You can reach out to them yourself. If you need help getting back in touch, ask your caseworker.\n\nMany young people find that their old foster family still wants to help. They may offer a room, a meal, or support, even after you leave care.",
      es: "Sí, si ellos están de acuerdo y es seguro. Tú puedes comunicarte con ellos. Si necesitas ayuda para volver a tener contacto, pregúntale a tu trabajador/a de casos.\n\nMuchos jóvenes ven que su antigua familia de crianza todavía quiere ayudar. Tal vez te ofrezcan un cuarto, una comida o apoyo, aun después de que salgas del cuidado.",
    },
    keywords: {
      en: ["former foster family", "foster family", "stay with my foster parents", "stay after 18", "keep living with", "foster mom", "foster dad", "stay where i am"],
      es: ["familia de crianza", "quedarme con mi familia de crianza", "quedarme despues de los 18", "seguir viviendo con", "quedarme donde estoy"],
    },
    category: "housing",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-housing-options-at-18","q-what-is-efc"],
  },

  // ── TURNING 18 ──────────────────────────────────────────────────────────────

  {
    id: "q-do-i-have-to-leave-at-18",
    question: {
      en: "Do I have to leave foster care when I turn 18?",
      es: "¿Tengo que salir del cuidado de crianza cuando cumpla 18?",
    },
    answer: {
      en: "No — you don't have to leave at 18. Arizona has a program called Extended Foster Care (EFC) that lets you stay in care until you turn 21. You can keep help with housing, health coverage, and other supports. You need at least one of these:\n\n• Go to school\n• Work at least 80 hours a month\n• Be in a program that helps you get a job, or that fixes something that keeps you from working\n• Have a health reason that keeps you from school or work\n\nTalk to your caseworker about signing up before you turn 18, so there is no gap. Already 18? You can still sign up any time before you turn 21.",
      es: "No — no tienes que irte a los 18. Arizona tiene un programa llamado Cuidado de Crianza Extendido (EFC) que te permite quedarte hasta que cumplas 21. Puedes seguir recibiendo ayuda con vivienda, seguro médico y otros apoyos. Necesitas por lo menos una de estas cosas:\n\n• Ir a la escuela\n• Trabajar por lo menos 80 horas al mes\n• Estar en un programa que te ayude a conseguir trabajo, o a resolver algo que no te deja trabajar\n• Tener una razón de salud que no te deje estudiar o trabajar\n\nHabla con tu trabajador/a de casos para inscribirte antes de cumplir 18, para que no te quedes sin ayuda. ¿Ya tienes 18? Todavía puedes inscribirte en cualquier momento antes de cumplir 21.",
    },
    keywords: {
      en: ["turn 18", "turning 18", "18", "aging out", "age out", "kicked out at 18", "leave foster care", "do i have to leave", "what happens when i turn 18", "birthday"],
      es: ["cumplir 18", "18", "tengo que irme", "me sacan a los 18", "salir del cuidado de crianza", "que pasa cuando cumpla 18", "cumpleaños"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-what-is-efc","q-efc-eligibility"],
  },

  {
    id: "q-what-is-efc",
    question: {
      en: "What is Extended Foster Care (EFC)?",
      es: "¿Qué es el Cuidado de Crianza Extendido (EFC)?",
    },
    answer: {
      en: "Extended Foster Care — often called EFC — lets you choose to stay in foster care after 18, until you turn 21. While you're in EFC, you get help with housing, health coverage, a caseworker, and life skills. You sign an agreement with the Department of Child Safety (DCS). You also need at least one of these:\n\n• Go to school\n• Work at least 80 hours a month\n• Be in a program that helps you get a job, or that fixes something that keeps you from working\n• Have a health reason that keeps you from school or work\n\nEFC is one of the most helpful things you can use — don't give it up without a plan.",
      es: "El Cuidado de Crianza Extendido — conocido como EFC — te permite elegir quedarte en cuidado de crianza después de los 18, hasta que cumplas 21. Mientras estás en EFC, recibes ayuda con vivienda, seguro médico, un/a trabajador/a de casos y habilidades para la vida. Firmas un acuerdo con el Departamento de Seguridad Infantil (DCS). También necesitas por lo menos una de estas cosas:\n\n• Ir a la escuela\n• Trabajar por lo menos 80 horas al mes\n• Estar en un programa que te ayude a conseguir trabajo, o a resolver algo que no te deja trabajar\n• Tener una razón de salud que no te deje estudiar o trabajar\n\nEFC es una de las ayudas más útiles que puedes usar — no la dejes sin tener un plan.",
    },
    keywords: {
      en: ["efc", "extended foster care", "stay in foster care", "stay until 21", "after 18", "extended care", "voluntary"],
      es: ["efc", "cuidado de crianza extendido", "quedarme en cuidado de crianza", "hasta los 21", "despues de los 18", "cuidado extendido", "voluntario"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-do-i-have-to-leave-at-18","q-efc-eligibility"],
  },

  {
    id: "q-efc-eligibility",
    question: {
      en: "Am I eligible for Extended Foster Care?",
      es: "¿Soy elegible para el Cuidado de Crianza Extendido?",
    },
    answer: {
      en: "You can join EFC if you were in DCS custody in Arizona when you turned 18, you are 18, 19, or 20, and at least one of these is true:\n\n• You are in high school, a GED program, college, or job training\n• You work at least 80 hours a month\n• You are in a program that helps you get a job, or that fixes something that keeps you from working\n• You have a health reason, with papers from a doctor, that keeps you from full-time school or work\n\nYou also sign an agreement with DCS. It is best to start planning at least 6 months before you turn 18, so there is no gap in your help. But it is not too late if you are already 18. You can sign any time before you turn 21. If someone tells you that you missed your chance, call your lawyer.",
      es: "Puedes entrar a EFC si estabas bajo la custodia de DCS en Arizona cuando cumpliste 18, tienes 18, 19 o 20 años, y por lo menos una de estas cosas es cierta:\n\n• Estás en la preparatoria, un programa de GED, la universidad o capacitación para un trabajo\n• Trabajas por lo menos 80 horas al mes\n• Estás en un programa que te ayuda a conseguir trabajo, o a resolver algo que no te deja trabajar\n• Tienes una razón de salud, con papeles de un doctor, que no te deja estudiar tiempo completo o trabajar\n\nTambién firmas un acuerdo con DCS. Es mejor empezar a planear por lo menos 6 meses antes de cumplir 18, para que no te quedes sin ayuda. Pero no es tarde si ya tienes 18. Puedes firmar en cualquier momento antes de cumplir 21. Si alguien te dice que perdiste tu oportunidad, llama a tu abogado/a.",
    },
    keywords: {
      en: ["efc", "eligible", "qualify", "do i qualify", "requirements", "can i get extended foster care"],
      es: ["efc", "elegible", "califico", "requisitos", "puedo recibir cuidado extendido"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-what-is-efc","q-do-i-have-to-leave-at-18"],
  },

  {
    id: "q-come-back-to-care",
    question: {
      en: "I left foster care. Can I come back?",
      es: "Salí del cuidado de crianza. ¿Puedo regresar?",
    },
    answer: {
      en: "Yes, you can ask. If you were in foster care in Arizona when you turned 18, the law gives you the right to come back into Extended Foster Care any time before you turn 21. Leaving was not a mistake you have to live with.\n\nTo come back, you sign an agreement with the Department of Child Safety (DCS). You also need at least one of these:\n\n• Go to school\n• Work at least 80 hours a month\n• Be in a program that helps you get a job, or that fixes something that keeps you from working\n• Have a health reason that keeps you from school or work\n\nWhat to do now: call your old caseworker or your lawyer and say, \"I want to come back to Extended Foster Care.\" No number for them? Call 2-1-1 and ask how to reach the DCS Young Adult Program. Need a place to sleep tonight? Open Find Resources and look under housing.",
      es: "Sí, puedes pedirlo. Si estabas en cuidado de crianza en Arizona cuando cumpliste 18, la ley te da el derecho de regresar al Cuidado de Crianza Extendido en cualquier momento antes de cumplir 21. Haber salido no es un error con el que tengas que cargar.\n\nPara regresar, firmas un acuerdo con el Departamento de Seguridad Infantil (DCS). También necesitas por lo menos una de estas cosas:\n\n• Ir a la escuela\n• Trabajar por lo menos 80 horas al mes\n• Estar en un programa que te ayude a conseguir trabajo, o a resolver algo que no te deja trabajar\n• Tener una razón de salud que no te deje estudiar o trabajar\n\nQué hacer ahora: llama a tu antiguo/a trabajador/a de casos o a tu abogado/a y di: \"Quiero regresar al Cuidado de Crianza Extendido.\" ¿No tienes su número? Llama al 2-1-1 y pregunta cómo comunicarte con el Programa para Adultos Jóvenes de DCS. ¿Necesitas dónde dormir hoy? Abre Encuentra Recursos y busca en vivienda.",
    },
    keywords: {
      en: ["come back", "come back to foster care", "go back", "return", "return to care", "reenter", "re-enter", "re-entry", "left foster care", "left care", "aged out", "already left", "i left", "can i come back", "get back in", "changed my mind", "no caseworker"],
      es: ["regresar", "volver", "regresar al cuidado de crianza", "volver a entrar", "ya salí", "salí del cuidado", "puedo regresar", "cambié de opinión", "no tengo trabajador de casos"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-efc-eligibility","q-what-is-efc","q-do-i-have-to-leave-at-18"],
  },

  {
    id: "q-what-is-etv",
    question: {
      en: "What is the Education and Training Voucher (ETV)?",
      es: "¿Qué es el Bono de Educación y Capacitación (ETV)?",
    },
    answer: {
      en: "The Education and Training Voucher (ETV) is money for school after high school — college, trade school, or job training. It can be up to about $5,000 a year, based on what you need. It is not a loan, so you don't pay it back. You may qualify if you were in foster care at age 16 or older. There are age limits, so ask early. You apply again each year. The money can run out and the due dates change every year, so apply as early as you can. Your caseworker can help you. You can also open the Arizona ETV listing in Find Resources.",
      es: "El Bono de Educación y Capacitación (ETV) es dinero para estudiar después de la preparatoria — universidad, escuela técnica o capacitación para un trabajo. Puede ser hasta unos $5,000 al año, según lo que necesites. No es un préstamo, así que no lo tienes que devolver. Puedes calificar si estuviste en cuidado de crianza a los 16 años o después. Hay límites de edad, así que pregunta pronto. Tienes que solicitarlo de nuevo cada año. El dinero se puede acabar y las fechas cambian cada año, así que solicítalo lo antes posible. Tu trabajador/a de casos te puede ayudar. También puedes abrir el ETV de Arizona en Encuentra Recursos.",
    },
    keywords: {
      en: ["etv", "education and training voucher", "voucher", "money for school", "money for college", "pay for college", "college money", "grant", "scholarship", "tuition"],
      es: ["etv", "vale de educacion", "bono de educacion", "dinero para la escuela", "dinero para la universidad", "pagar la universidad", "beca", "colegiatura"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-etv-deadline","q-az-tuition-waiver"],
  },

  {
    id: "q-etv-deadline",
    question: {
      en: "When is the ETV deadline?",
      es: "¿Cuál es la fecha límite del ETV?",
    },
    answer: {
      en: "The due date for the Education and Training Voucher (ETV) changes every year, so we don't list a date here. The best plan is to apply early — as soon as you know you want to go to school or training. You have to apply again each year, and the money can run out. To find out this year's date, ask your caseworker, or open the Arizona ETV listing in Find Resources. If you think you missed it, call anyway. Ask what you can still do and when you can apply next.",
      es: "La fecha límite del Bono de Educación y Capacitación (ETV) cambia cada año, por eso aquí no ponemos una fecha. El mejor plan es solicitarlo temprano — en cuanto sepas que quieres estudiar o capacitarte. Tienes que solicitarlo de nuevo cada año, y el dinero se puede acabar. Para saber la fecha de este año, pregúntale a tu trabajador/a de casos, o abre el ETV de Arizona en Encuentra Recursos. Si crees que ya se te pasó la fecha, llama de todos modos. Pregunta qué puedes hacer todavía y cuándo puedes solicitarlo otra vez.",
    },
    keywords: {
      en: ["etv", "deadline", "due date", "when to apply", "apply", "application", "too late", "how to apply for etv"],
      es: ["etv", "fecha limite", "cuando solicitar", "solicitar", "solicitud", "demasiado tarde", "como solicitar etv"],
    },
    category: "turning18",
    ageBands: ["16-17","18-21"],
    relatedIds: ["q-what-is-etv","q-az-tuition-waiver"],
  },

  // ── BENEFITS ────────────────────────────────────────────────────────────────

  {
    id: "q-what-is-ahcccs-yati",
    question: {
      en: "What is YATI health coverage and do I qualify?",
      es: "¿Qué es la cobertura de salud YATI y califico?",
    },
    answer: {
      en: "YATI stands for Young Adult Transitional Insurance. It is a free, full health plan for Arizona young adults who were in foster care when they turned 18. It comes from AHCCCS, which is Arizona's Medicaid program (health insurance from the state).\n\nYATI covers doctor visits, dental, vision, mental health care, and prescriptions. You pay nothing. You can have it until you turn 26.\n\nTo see if you can get it or to sign up, call AHCCCS at (602) 417-4000 or go to azahcccs.gov.",
      es: "YATI es el Seguro de Transición para Adultos Jóvenes (Young Adult Transitional Insurance). Es un plan de salud completo y gratis para adultos jóvenes de Arizona que estaban en cuidado de crianza cuando cumplieron 18. Viene de AHCCCS, que es el programa de Medicaid de Arizona (seguro médico del estado).\n\nYATI cubre visitas al doctor, dentista, vista, salud mental y medicinas con receta. Tú no pagas nada. Lo puedes tener hasta que cumplas 26.\n\nPara saber si puedes recibirlo o para inscribirte, llama a AHCCCS al (602) 417-4000 o entra a azahcccs.gov.",
    },
    keywords: {
      en: ["yati", "ahcccs", "medicaid", "health insurance", "insurance", "doctor", "health care", "medical", "dentist", "therapy", "counseling", "medicine", "prescriptions", "sick", "acccs"],
      es: ["yati", "ahcccs", "medicaid", "seguro medico", "seguro de salud", "doctor", "medico", "atencion medica", "dentista", "terapia", "consejeria", "medicina", "recetas", "enfermo"],
    },
    category: "benefits",
    ageBands: ["18-21"],
    relatedIds: ["q-snap-food-stamps","q-what-is-efc"],
  },

  {
    id: "q-snap-food-stamps",
    question: {
      en: "Can I get food stamps (SNAP)?",
      es: "¿Puedo obtener cupones de alimentos (SNAP)?",
    },
    answer: {
      en: "Yes, you may be able to if you are 18 or older and your income is low. Food stamps are also called SNAP (Supplemental Nutrition Assistance Program). Apply through the Arizona Department of Economic Security (DES) at des.az.gov or call 1-855-432-7587. It is free to apply.\n\nThere is a time limit for many adults who don't have a child under 14 at home. You can get food stamps for only 3 months in 3 years, unless you work or are in a work program for about 20 hours a week. Some people don't have to follow this rule, like people who are pregnant, who can't work because of their health, or who are Native American. Having been in foster care used to count, but it no longer does. Ask DES which rules apply to you before your 3 months run out.\n\nIf you're still in foster care, ask your caseworker if you already have SNAP set up.",
      es: "Sí, tal vez puedas si tienes 18 años o más y tus ingresos son bajos. Los cupones de alimentos también se llaman SNAP (Programa de Asistencia Nutricional Suplementaria). Pídelos en el Departamento de Seguridad Económica de Arizona (DES) en des.az.gov o llama al 1-855-432-7587. Pedirlos es gratis.\n\nHay un límite de tiempo para muchos adultos que no tienen un niño menor de 14 años en casa. Puedes recibir cupones de alimentos solo 3 meses en 3 años, a menos que trabajes o estés en un programa de trabajo unas 20 horas a la semana. Algunas personas no tienen que seguir esta regla, como las que están embarazadas, las que no pueden trabajar por su salud o las que son nativo americanas. Antes contaba haber estado en cuidado de crianza, pero ya no. Pregúntale a DES qué reglas se aplican a ti antes de que se acaben tus 3 meses.\n\nSi todavía estás en cuidado de crianza, pregúntale a tu trabajador/a de casos si ya tienes SNAP.",
    },
    keywords: {
      en: ["snap", "food stamps", "ebt", "food", "hungry", "groceries", "money for food", "nothing to eat", "nutrition assistance", "food bank"],
      es: ["snap", "estampillas de comida", "cupones de alimentos", "ebt", "comida", "hambre", "tengo hambre", "despensa", "dinero para comida", "nada que comer", "banco de comida"],
    },
    category: "benefits",
    ageBands: ["18-21"],
    relatedIds: ["q-tanf-cash-assistance","q-what-is-ahcccs-yati"],
  },

  {
    id: "q-tanf-cash-assistance",
    question: {
      en: "Can I get cash assistance (TANF)?",
      es: "¿Puedo obtener asistencia en efectivo (TANF)?",
    },
    answer: {
      en: "Only if there is a child in your home who depends on you. Cash assistance is money each month for families with low income. It is also called TANF (Temporary Assistance for Needy Families). Arizona law says a home with no dependent child can't get it. There are rules about income and work too, so ask what you would need to do.\n\nIf you have a child, you can apply through the Arizona Department of Economic Security (DES) at des.az.gov/ca, or call 1-855-432-7587.\n\nNo child? You may still be able to get food stamps (SNAP) and free health coverage. For help with rent or bills, call 2-1-1. They are open 9 a.m. to 7 p.m. every day.",
      es: "Solo si en tu hogar hay un niño o una niña que depende de ti. La asistencia en efectivo es dinero cada mes para familias con ingresos bajos. También se llama TANF (Asistencia Temporal para Familias Necesitadas). La ley de Arizona dice que un hogar sin un niño dependiente no la puede recibir. También hay reglas sobre ingresos y trabajo, así que pregunta qué tendrías que hacer.\n\nSi tienes un hijo o una hija, puedes pedirla en el Departamento de Seguridad Económica de Arizona (DES) en des.az.gov/ca, o llama al 1-855-432-7587.\n\n¿No tienes hijos? Tal vez todavía puedas recibir cupones de alimentos (SNAP) y seguro médico gratis. Para ayuda con la renta o las cuentas, llama al 2-1-1. Abren de 9 a.m. a 7 p.m. todos los días.",
    },
    keywords: {
      en: ["tanf", "cash assistance", "cash", "money", "need money", "broke", "welfare", "financial help", "bills"],
      es: ["tanf", "asistencia en efectivo", "efectivo", "dinero", "necesito dinero", "sin dinero", "ayuda economica", "cuentas"],
    },
    category: "benefits",
    ageBands: ["18-21"],
    relatedIds: ["q-snap-food-stamps","q-what-is-ahcccs-yati"],
  },

  // ── SCHOOL ──────────────────────────────────────────────────────────────────

  {
    id: "q-az-tuition-waiver",
    question: {
      en: "Can I go to college for free in Arizona?",
      es: "¿Puedo ir a la universidad gratis en Arizona?",
    },
    answer: {
      en: "Maybe — Arizona has a tuition waiver for young people who were in foster care. A waiver means the school does not charge you tuition. It works at Arizona public universities and community colleges. You may qualify if you were in foster care in Arizona at age 14 or older. You must be under 23, and there are a few other rules, so ask early. You also need to fill out the FAFSA (the free form for school money) each year. Ask your school's financial aid office about the foster care tuition waiver. Your caseworker can help too.",
      es: "Tal vez — Arizona tiene una exención de matrícula para jóvenes que estuvieron en cuidado de crianza. Una exención quiere decir que la escuela no te cobra la matrícula. Sirve en las universidades públicas y colegios comunitarios de Arizona. Puedes calificar si estuviste en cuidado de crianza en Arizona a los 14 años o después. Debes tener menos de 23 años, y hay otras reglas, así que pregunta pronto. También tienes que llenar la FAFSA (el formulario gratis para pedir dinero para estudiar) cada año. Pregunta en la oficina de ayuda financiera de tu escuela por la exención de matrícula para jóvenes de cuidado de crianza. Tu trabajador/a de casos también te puede ayudar.",
    },
    keywords: {
      en: ["tuition waiver", "free college", "college", "university", "community college", "tuition", "pay for school", "free school", "scholarship", "degree"],
      es: ["exencion de matricula", "universidad gratis", "universidad", "colegio comunitario", "matricula", "colegiatura", "pagar la escuela", "beca", "carrera"],
    },
    category: "school",
    ageBands: ["18-21"],
    relatedIds: ["q-what-is-etv","q-asu-foster-youth"],
  },

  {
    id: "q-asu-foster-youth",
    question: {
      en: "What help does Arizona State University (ASU) offer?",
      es: "¿Qué ayuda ofrece la Universidad Estatal de Arizona (ASU)?",
    },
    answer: {
      en: "Arizona State University (ASU) has a program called Bridging Success. It is for students who were in foster care. The team can help you apply, find money for school, and get a head start before classes begin. They keep helping you until you finish your degree.\n\nYou may also be able to use the Arizona tuition waiver at ASU. It can cover what you still owe for classes after your other aid. You must be under 23. It does not pay for housing, meals, or books.\n\nThinking about ASU? Talk to the team before you apply. Go to fosteryouth.asu.edu to reach them.",
      es: "La Universidad Estatal de Arizona (ASU) tiene un programa que se llama Bridging Success. Es para estudiantes que estuvieron en cuidado de crianza. El equipo te puede ayudar a solicitar, a encontrar dinero para estudiar y a empezar con ventaja antes de las clases. Te siguen ayudando hasta que termines tu carrera.\n\nTal vez también puedas usar la exención de matrícula de Arizona en ASU. Puede cubrir lo que todavía debes por las clases después de tus otras ayudas. Tienes que tener menos de 23 años. No paga vivienda, comidas ni libros.\n\n¿Piensas en ASU? Habla con el equipo antes de solicitar. Entra a fosteryouth.asu.edu para comunicarte con ellos.",
    },
    keywords: {
      en: ["asu", "arizona state", "arizona state university", "bridging success", "college support", "campus help", "sun devils"],
      es: ["asu", "universidad estatal de arizona", "apoyo universitario", "ayuda en el campus"],
    },
    category: "school",
    ageBands: ["18-21"],
    relatedIds: ["q-az-tuition-waiver","q-what-is-etv"],
  },

  {
    id: "q-etv-for-school",
    question: {
      en: "How can the ETV help me pay for school?",
      es: "¿Cómo puede el ETV ayudarme a pagar la escuela?",
    },
    answer: {
      en: "The Education and Training Voucher (ETV) can give you up to about $5,000 a year for school costs. You can use it along with other money for school, like grants and the Arizona tuition waiver. It can help with things like tuition, books, housing, rides, and school supplies. It is not a loan, so you don't pay it back. You apply again each year. Due dates change every year and the money can run out, so apply early. For help, ask your caseworker, or open the Arizona ETV listing in Find Resources.",
      es: "El Bono de Educación y Capacitación (ETV) te puede dar hasta unos $5,000 al año para gastos de la escuela. Lo puedes usar junto con otro dinero para estudiar, como becas y la exención de matrícula de Arizona. Puede ayudarte con cosas como matrícula, libros, vivienda, transporte y útiles. No es un préstamo, así que no lo tienes que devolver. Lo solicitas de nuevo cada año. Las fechas cambian cada año y el dinero se puede acabar, así que solicítalo temprano. Para recibir ayuda, pregúntale a tu trabajador/a de casos, o abre el ETV de Arizona en Encuentra Recursos.",
    },
    keywords: {
      en: ["etv", "pay for school", "money for books", "books", "tuition", "rent while in school", "college costs", "school supplies", "laptop"],
      es: ["etv", "pagar la escuela", "dinero para libros", "libros", "colegiatura", "renta mientras estudio", "gastos de universidad", "utiles escolares", "computadora"],
    },
    category: "school",
    ageBands: ["18-21"],
    relatedIds: ["q-what-is-etv","q-az-tuition-waiver"],
  },

  {
    id: "q-nau-foster-youth",
    question: {
      en: "What help does Northern Arizona University offer?",
      es: "¿Qué ayuda ofrece la Universidad del Norte de Arizona?",
    },
    answer: {
      en: "Northern Arizona University (NAU) is a public school, so you may be able to use the Arizona tuition waiver there. A waiver means the school does not charge you tuition (the cost of classes).\n\nNAU also has support for students who were in foster care. You can find it through the financial aid and student support offices.\n\nThinking about NAU? Go to nau.edu/financial-aid and ask about help for foster youth. Ask how to use the tuition waiver along with the Education and Training Voucher (money for college or job training) and any other aid you can get.",
      es: "La Universidad del Norte de Arizona (NAU) es una escuela pública, así que tal vez puedas usar ahí la exención de matrícula de Arizona. Una exención quiere decir que la escuela no te cobra la matrícula (el costo de las clases).\n\nNAU también tiene apoyo para estudiantes que estuvieron en cuidado de crianza. Lo encuentras en las oficinas de ayuda financiera y de apoyo estudiantil.\n\n¿Piensas en NAU? Entra a nau.edu/financial-aid y pregunta por la ayuda para jóvenes de cuidado de crianza. Pregunta cómo usar la exención junto con el Bono de Educación y Capacitación (dinero para la universidad o para capacitarte para un trabajo) y otras ayudas que puedas recibir.",
    },
    keywords: {
      en: ["nau", "northern arizona university", "flagstaff", "blavin scholars", "college support", "lumberjacks"],
      es: ["nau", "universidad del norte de arizona", "flagstaff", "apoyo universitario"],
    },
    category: "school",
    ageBands: ["18-21"],
    relatedIds: ["q-az-tuition-waiver","q-asu-foster-youth"],
  },

  // ── MORE TOPICS (running away, LGBTQ+, parenting, severance, two courts, complaints) ──

  {
    id: "q-ran-away",
    question: {
      en: "What happens if I run away or leave my placement?",
      es: "¿Qué pasa si me escapo o me voy de donde vivo?",
    },
    answer: {
      en: "Wanting to leave does not make you a bad person. It usually means something is wrong, and that matters. If you leave, the adults on your case have to report you as missing, and people will look for you, because they need to know you are safe. It can be very unsafe to be out on your own. If you already left, your safety comes first. If you are in danger, call 911. You can call your caseworker or your lawyer and tell them where you are and why you left. You can call or text 988 any time just to talk. You can also call the DCS (Department of Child Safety) hotline at 1-888-767-2445, day or night. If you are thinking about leaving, tell your lawyer or caseworker what is wrong first. You can ask to move to a different home.",
      es: "Querer irte no te hace una mala persona. Casi siempre quiere decir que algo anda mal, y eso importa. Si te vas, los adultos de tu caso tienen que reportar que no saben dónde estás, y habrá personas buscándote, porque necesitan saber que estás a salvo. Estar solo/a en la calle puede ser muy peligroso. Si ya te fuiste, tu seguridad es lo primero. Si estás en peligro, llama al 911. Puedes llamar a tu trabajador/a de casos o a tu abogado/a y decirles dónde estás y por qué te fuiste. Puedes llamar o enviar un mensaje al 988 a cualquier hora solo para hablar. También puedes llamar a la línea de DCS (Departamento de Seguridad Infantil) al 1-888-767-2445, de día o de noche. Si estás pensando en irte, primero dile a tu abogado/a o a tu trabajador/a de casos qué anda mal. Puedes pedir que te cambien a otro hogar.",
    },
    answer1012: {
      en: "Wanting to run away does not mean you are bad. It means something feels wrong, and that is important. Being out alone is not safe. Before you go anywhere, tell a grown-up you trust what is wrong — your caseworker, your lawyer, or a teacher. You can ask to live somewhere else. If you already left, call 911 if you are in danger. You can also call 1-888-767-2445 any time, day or night, and someone will help you get to a safe place. You can call or text 988 if you just want to talk.",
      es: "Querer escaparte no quiere decir que seas malo/a. Quiere decir que algo se siente mal, y eso es importante. Estar solo/a en la calle no es seguro. Antes de irte a algún lado, dile a un adulto de confianza qué está mal — tu trabajador/a de casos, tu abogado/a o un maestro/a. Puedes pedir vivir en otro lugar. Si ya te fuiste, llama al 911 si estás en peligro. También puedes llamar al 1-888-767-2445 a cualquier hora, de día o de noche, y alguien te ayudará a llegar a un lugar seguro. Puedes llamar o enviar un mensaje al 988 si solo quieres hablar.",
    },
    keywords: {
      en: ["run away", "runaway", "ran away", "running away", "run", "leave", "leaving", "left", "escape", "sneak out", "awol", "on the run", "i want to leave", "i want to go home", "walk out", "missing", "will i get in trouble", "go back", "runing away", "runaway"],
      es: ["escapar", "escaparme", "me escape", "huir", "hui", "irme", "me fui", "me quiero ir", "quiero irme a mi casa", "fugarme", "fuga", "salirme", "desaparecido", "me voy a meter en problemas", "regresar", "escapé"],
    },
    category: "safety",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-dont-like-foster-home","q-feel-unsafe-placement","q-crisis-numbers"],
  },

  {
    id: "q-lgbtq-respect",
    question: {
      en: "I'm LGBTQ+. Will I be safe and respected in foster care?",
      es: "Soy LGBTQ+. ¿Voy a estar seguro/a y me van a respetar en el cuidado de crianza?",
    },
    answer: {
      en: "You deserve to be safe and treated with respect, just as you are. Nothing is wrong with you. No one should hurt you, bully you, call you names, or punish you because of who you are or who you like. If that is happening, tell your lawyer or your caseworker. If your caseworker does not help, ask for their supervisor, or call the DCS Ombudsman at 1-877-527-0765. You choose who you tell about yourself and when. What you tell your lawyer is private, so your lawyer can be a safe person to start with. If you ever feel very down or alone, you can call or text 988 any time.",
      es: "Mereces estar seguro/a y que te traten con respeto, tal como eres. No hay nada malo en ti. Nadie debe lastimarte, molestarte, insultarte ni castigarte por ser quien eres o por quien te gusta. Si eso está pasando, dile a tu abogado/a o a tu trabajador/a de casos. Si tu trabajador/a de casos no te ayuda, pide hablar con su supervisor/a, o llama al Ombudsman (defensor del pueblo) de DCS al 1-877-527-0765. Tú decides a quién le cuentas sobre ti y cuándo. Lo que le dices a tu abogado/a es privado, así que tu abogado/a puede ser una persona segura para empezar. Si alguna vez te sientes muy triste o solo/a, puedes llamar o enviar un mensaje al 988 a cualquier hora.",
    },
    answer1012: {
      en: "You should be safe and treated kindly, just the way you are. Nothing is wrong with you. No one should be mean to you or hurt you because of who you are. If someone is, tell a grown-up you trust — your lawyer, your caseworker, or a teacher. You will not be in trouble for telling.",
      es: "Debes estar seguro/a y que te traten con cariño, tal como eres. No hay nada malo en ti. Nadie debe ser malo contigo ni lastimarte por ser quien eres. Si alguien lo hace, dile a un adulto de confianza — tu abogado/a, tu trabajador/a de casos o un maestro/a. No te vas a meter en problemas por decirlo.",
    },
    keywords: {
      en: ["lgbtq", "lgbt", "gay", "lesbian", "bi", "bisexual", "trans", "transgender", "queer", "nonbinary", "non binary", "pronouns", "my name", "coming out", "come out", "gender", "i like boys", "i like girls", "they make fun of me", "homophobic", "respect", "lgtbq", "lgbtq+"],
      es: ["lgbtq", "lgbt", "gay", "lesbiana", "bisexual", "trans", "transgenero", "queer", "no binario", "pronombres", "mi nombre", "salir del closet", "genero", "me gustan los chicos", "me gustan las chicas", "se burlan de mi", "respeto"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-what-are-my-rights","q-rights-ignored","q-feel-unsafe-placement"],
  },

  {
    id: "q-pregnant-or-parenting",
    question: {
      en: "I'm pregnant or I have a baby. What help can I get?",
      es: "Estoy embarazada o tengo un bebé. ¿Qué ayuda puedo recibir?",
    },
    answer: {
      en: "You are not in trouble, and you do not have to handle this alone. You can get health care for you and your baby. Tell your caseworker and your lawyer as soon as you feel ready, so they can help you see a doctor and plan. You have choices, and the adults on your case should explain them without pushing you. Being in foster care does not mean your baby is in foster care too. Ask your lawyer how this works for you, and ask your caseworker about a home where you and your baby can stay together, parenting classes, and help with things like diapers and child care. This is true if you are going to be a dad, too. Your lawyer can explain your rights as a parent.",
      es: "No estás en problemas, y no tienes que pasar por esto solo/a. Puedes recibir atención médica para ti y para tu bebé. Dile a tu trabajador/a de casos y a tu abogado/a en cuanto te sientas listo/a, para que te ayuden a ver a un doctor y a hacer un plan. Tienes opciones, y los adultos de tu caso deben explicártelas sin presionarte. Que tú estés en cuidado de crianza no quiere decir que tu bebé también lo esté. Pregúntale a tu abogado/a cómo funciona esto en tu caso, y pregúntale a tu trabajador/a de casos por un hogar donde tú y tu bebé puedan estar juntos, clases para padres y ayuda con cosas como pañales y cuidado de niños. Esto también aplica si vas a ser papá. Tu abogado/a puede explicarte tus derechos como mamá o papá.",
    },
    keywords: {
      en: ["pregnant", "pregnancy", "baby", "my baby", "having a baby", "im pregnant", "teen mom", "teen dad", "teen parent", "parenting", "i have a kid", "my child", "my son", "my daughter", "will they take my baby", "prenatal", "diapers", "daycare", "child care", "pregnet", "pregnate", "prego"],
      es: ["embarazada", "embarazo", "bebe", "mi bebe", "voy a tener un bebe", "estoy embarazada", "mama adolescente", "papa adolescente", "tengo un hijo", "tengo una hija", "mi hijo", "mi hija", "me van a quitar a mi bebe", "prenatal", "pañales", "guarderia", "cuidado de niños", "enbarazada"],
    },
    category: "rights",
    ageBands: ["13-15","16-17","18-21"],
    relatedIds: ["q-what-does-attorney-do","q-caseworker-role","q-what-is-ahcccs-yati"],
  },

  {
    id: "q-what-is-severance",
    question: {
      en: "What does it mean if my parents' rights are ended (severance)?",
      es: "¿Qué significa que terminen los derechos de mis padres (severance)?",
    },
    answer: {
      en: "Sometimes a judge decides that a child cannot safely go back home, even after the parents were given time and help. The judge can then end the parents' legal rights. Adults may call this \"termination of parental rights,\" \"TPR,\" or \"severance.\" It means your parents no longer make legal decisions for you, and you could be adopted or have a guardian. It is a big decision, and it does not happen fast. It is never your fault. It does not mean your parents do not love you, and it is okay to still love and miss them. You may have big feelings about it — sad, mad, relieved, or all of these. Tell your lawyer what you want. Ask if you can still see or talk to your parents, brothers, sisters, and other family. Ask your caseworker about someone to talk to about your feelings.",
      es: "A veces un juez decide que un niño o joven no puede volver a su casa de forma segura, aun después de darles tiempo y ayuda a los padres. Entonces el juez puede terminar los derechos legales de los padres. Los adultos le dicen \"terminación de la patria potestad,\" \"TPR\" o \"severance.\" Quiere decir que tus padres ya no toman decisiones legales por ti, y que podrías ser adoptado/a o tener un tutor. Es una decisión muy grande, y no pasa rápido. Nunca es tu culpa. No quiere decir que tus padres no te quieran, y está bien seguir queriéndolos y extrañándolos. Puedes sentir muchas cosas — tristeza, enojo, alivio, o todo junto. Dile a tu abogado/a lo que tú quieres. Pregunta si todavía puedes ver o hablar con tus padres, hermanos, hermanas y otros familiares. Pregúntale a tu trabajador/a de casos por alguien con quien hablar de lo que sientes.",
    },
    answer1012: {
      en: "Sometimes a judge decides that a kid cannot go back home, because it would not be safe. Then the judge says the parents are no longer in charge of that kid. Grown-ups call this \"severance.\" This is never your fault. It does not mean your mom or dad do not love you. It is okay to still love them and miss them. It is okay to feel sad, mad, or mixed up. Tell your lawyer or your caseworker how you feel and what you want. You can ask them, \"Can I still see my family?\"",
      es: "A veces un juez decide que un niño no puede volver a su casa, porque no sería seguro. Entonces el juez dice que los padres ya no están a cargo de ese niño. Los adultos le dicen \"severance.\" Esto nunca es tu culpa. No quiere decir que tu mamá o tu papá no te quieran. Está bien seguir queriéndolos y extrañarlos. Está bien sentirte triste, enojado/a o confundido/a. Dile a tu abogado/a o a tu trabajador/a de casos cómo te sientes y qué quieres. Puedes preguntarles: \"¿Todavía puedo ver a mi familia?\"",
    },
    keywords: {
      en: ["severance", "sever", "severed", "tpr", "termination", "terminate", "parental rights", "rights taken away", "lose their rights", "never go home", "cant go home", "adopted", "adoption", "will i be adopted", "guardian", "guardianship", "forever", "not my parents anymore", "severence", "terminaton"],
      es: ["severance", "terminacion", "terminar derechos", "patria potestad", "derechos de mis padres", "les quitaron sus derechos", "perder sus derechos", "nunca volver a casa", "no puedo volver a casa", "adoptado", "adoptada", "adopcion", "me van a adoptar", "tutor", "tutela", "para siempre", "ya no son mis padres"],
    },
    category: "case",
    ageBands: ["10-12","13-15","16-17"],
    relatedIds: ["q-what-is-reunification","q-what-is-permanency-hearing","q-contact-parents"],
  },

  {
    id: "q-juvenile-court-and-foster-care",
    question: {
      en: "I'm in foster care and I also got in trouble with the law. What now?",
      es: "Estoy en cuidado de crianza y también tengo un problema con la ley. ¿Qué pasa ahora?",
    },
    answer: {
      en: "Some young people have two court cases at the same time. One is the foster care case, which is about keeping you safe. The other is a juvenile court case, which is about something you are accused of doing. You have the right to a lawyer in each case. Sometimes it is the same lawyer, and often it is two different lawyers. Tell each lawyer about the other case, so they can work together and nothing surprises you. You may also have a probation officer as well as your caseworker. Before you answer questions from police or a probation officer about what happened, ask to talk to your lawyer first. Having two cases does not make you a bad person. Many young people in foster care go through this, and you still have all of your rights.",
      es: "Algunos jóvenes tienen dos casos en el tribunal al mismo tiempo. Uno es el caso de cuidado de crianza, que se trata de mantenerte seguro/a. El otro es un caso en el tribunal de menores, que se trata de algo que dicen que hiciste. Tienes derecho a un/a abogado/a en cada caso. A veces es la misma persona, y muchas veces son dos abogados diferentes. Cuéntale a cada abogado/a sobre el otro caso, para que trabajen juntos y nada te tome por sorpresa. También puedes tener un/a oficial de libertad condicional además de tu trabajador/a de casos. Antes de contestar preguntas de la policía o de un/a oficial de libertad condicional sobre lo que pasó, pide hablar primero con tu abogado/a. Tener dos casos no te hace una mala persona. Muchos jóvenes en cuidado de crianza pasan por esto, y sigues teniendo todos tus derechos.",
    },
    keywords: {
      en: ["juvenile", "juvie", "juvenile court", "delinquency", "probation", "probation officer", "po", "arrested", "got arrested", "police", "cops", "charges", "in trouble with the law", "detention", "locked up", "two cases", "two lawyers", "public defender", "crime", "ticket", "juvinile", "probashun"],
      es: ["tribunal de menores", "corte juvenil", "juvenil", "delincuencia", "libertad condicional", "probatoria", "oficial de probatoria", "arrestado", "arrestada", "me arrestaron", "policia", "cargos", "problemas con la ley", "detencion", "encerrado", "dos casos", "dos abogados", "defensor publico", "delito", "multa"],
    },
    category: "court",
    ageBands: ["13-15","16-17"],
    relatedIds: ["q-right-to-lawyer","q-what-does-attorney-do","q-what-is-dependency-hearing"],
  },

  {
    id: "q-make-a-complaint",
    question: {
      en: "How do I make a complaint?",
      es: "¿Cómo presento una queja?",
    },
    answer: {
      en: "You are allowed to complain when something is not right. You will not be in trouble for it. If you are under 18, Arizona law says the people who take care of you can't get back at you for an honest complaint, like having you moved or cutting your visits. Here are the steps:\n\n1. Tell your caseworker what is wrong and what you want to change.\n2. If that does not fix it, ask to talk to your caseworker's supervisor.\n3. Still not fixed? Call the DCS (Department of Child Safety) Ombudsman at 1-877-527-0765. Their job is to listen to complaints about DCS.\n4. Tell your lawyer at any step. Your lawyer can bring the problem to the judge.\n\nIt helps to write down what happened and when. If you are not safe, do not wait — call 911, or the DCS hotline at 1-888-767-2445.",
      es: "Tienes permiso de quejarte cuando algo no está bien. No te vas a meter en problemas por eso. Si tienes menos de 18 años, la ley de Arizona dice que las personas que te cuidan no pueden tomar represalias por una queja honesta, como hacer que te muevan o quitarte visitas. Estos son los pasos:\n\n1. Dile a tu trabajador/a de casos qué está mal y qué quieres que cambie.\n2. Si eso no lo arregla, pide hablar con el/la supervisor/a de tu trabajador/a de casos.\n3. ¿Todavía no se arregla? Llama al Ombudsman (defensor del pueblo) de DCS (Departamento de Seguridad Infantil) al 1-877-527-0765. Su trabajo es escuchar quejas sobre DCS.\n4. Dile a tu abogado/a en cualquier paso. Tu abogado/a puede llevar el problema ante el juez.\n\nAyuda escribir qué pasó y cuándo. Si no estás seguro/a, no esperes — llama al 911, o a la línea de DCS al 1-888-767-2445.",
    },
    answer1012: {
      en: "If something is not right, you can say so. You will not be in trouble. First, tell your caseworker. If that does not help, tell your lawyer or another grown-up you trust, like a teacher. They can help you tell the right people, even the judge. If you are not safe, call 911 or 1-888-767-2445 right away.",
      es: "Si algo no está bien, lo puedes decir. No te vas a meter en problemas. Primero, dile a tu trabajador/a de casos. Si eso no ayuda, dile a tu abogado/a o a otro adulto de confianza, como un maestro/a. Ellos te pueden ayudar a decírselo a las personas correctas, hasta al juez. Si no estás seguro/a, llama al 911 o al 1-888-767-2445 de inmediato.",
    },
    keywords: {
      en: ["complaint", "complain", "make a complaint", "file a complaint", "grievance", "report", "report my caseworker", "report my foster parent", "report group home", "report staff", "who do i tell", "tell on", "not fair", "unfair", "nobody listens", "complant", "complaint form", "retaliation", "get back at me", "punished for telling", "moved because i told"],
      es: ["queja", "quejarme", "presentar una queja", "poner una queja", "reportar", "reportar a mi trabajador", "reportar a mi padre de crianza", "reportar al hogar grupal", "reportar al personal", "a quien le digo", "no es justo", "injusto", "nadie me escucha", "represalias", "se desquitan", "me castigan por hablar", "me movieron por hablar"],
    },
    category: "rights",
    ageBands: ["10-12","13-15","16-17","18-21"],
    relatedIds: ["q-rights-ignored","q-what-is-ombudsman","q-what-does-attorney-do"],
  },

]; // end QUESTIONS
