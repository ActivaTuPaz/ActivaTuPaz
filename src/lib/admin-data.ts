import lorenaReal from "@/assets/lorena-real.jpg";
import handsCup from "@/assets/hands-cup.jpg";
import { SESSIONS_DETAIL, SessionDetail } from "@/data/sessions-data";
import {
  WHATSAPP_NUMBER as DEFAULT_WA_NUMBER,
  WHATSAPP_MESSAGE as DEFAULT_WA_MESSAGE,
  INSTAGRAM_URL as DEFAULT_IG_URL,
  INSTAGRAM_HANDLE as DEFAULT_IG_HANDLE,
  EMAIL as DEFAULT_EMAIL,
} from "./contact";
import { db, storage } from "./firebase";
import { doc, getDoc, setDoc, addDoc, collection, getDocs, query, orderBy } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export type ResourcePDF = {
  id: string;
  category: string;
  title: string;
  description: string;
  fileUrl: string;
};

export type HeroData = {
  title: string;
  subtitle: string;
  mainImage: string;
  secondaryImage?: string;
  ctaText: string;
  resources: ResourcePDF[];
};

export const defaultHeroData: HeroData = {
  title: "Eso que tu cuerpo repite tiene *origen*. Y tiene salida.",
  subtitle:
    "Soy Lorena Calcopietro. Acompaño a mujeres y hombres a soltar dolores físicos, patrones que se repiten y cargas heredadas — para volver a habitar el cuerpo, las relaciones y la vida con calma. +10 años de acompañamiento, online en todo el mundo y presencial en La Plata.",
  mainImage: lorenaReal,
  ctaText: "Descargá gratis · 2 meditaciones + guía del árbol genealógico",
  resources: [
    {
      id: "1",
      category: "Meditación guiada",
      title: "Conectar con tu Ser",
      description: "Una práctica de 15 minutos para volver al centro de tu pecho y reencontrarte con tu esencia.",
      fileUrl: "/recursos/meditacion-conectar-con-tu-ser.pdf",
    },
    {
      id: "2",
      category: "Meditación guiada",
      title: "Soltar pesos, cortar lealtades",
      description: "Ceremonia íntima para devolver con amor lo que no es tuyo y honrar a tu sistema familiar.",
      fileUrl: "/recursos/meditacion-cortar-lealtades-invisibles.pdf",
    },
    {
      id: "3",
      category: "Guía práctica",
      title: "Tu árbol genealógico",
      description: "Mini-libro paso a paso para armar tu árbol y descubrir las lealtades invisibles que te habitan.",
      fileUrl: "/recursos/guia-arbol-genealogico.pdf",
    },
  ],
};

export async function getHeroData(): Promise<HeroData> {
  try {
    const docRef = doc(db, "content", "hero");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<HeroData>;
      return {
        ...defaultHeroData,
        ...raw,
        resources: Array.isArray(raw.resources) ? raw.resources : defaultHeroData.resources,
      };
    }
  } catch (error) {
    console.error("Error fetching hero data", error);
  }
  return defaultHeroData;
}

export async function saveHeroData(data: HeroData): Promise<void> {
  try {
    const { secondaryImage: _removed, ...cleanData } = data;
    await setDoc(doc(db, "content", "hero"), cleanData);
  } catch (error) {
    console.error("Error saving hero data", error);
    throw error;
  }
}

// --- Methodology & Modalities Section ---

export type MethodologyCard = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type ModalityCardData = {
  eyebrow: string;
  title: string;
  description: string;
  items: [string, string, string];
};

export type ModalitiesData = {
  eyebrow: string;
  title: string;
  description: string;
  cardLeft: ModalityCardData;
  cardRight: ModalityCardData;
};

export type MethodologyData = {
  title: string;
  description: string;
  image: string;
  cards: MethodologyCard[];
  modalities: ModalitiesData;
};

export const defaultModalitiesData: ModalitiesData = {
  eyebrow: "Modalidades",
  title: "¿Cómo podemos *trabajar* juntos?",
  description:
    "Elegí la opción que mejor se adapte a vos. Desde un encuentro puntual para destrabar algo urgente, hasta procesos profundos de transformación de varias semanas.",
  cardLeft: {
    eyebrow: "Etapa inicial · Primer acercamiento",
    title: "Sesión Exploradora",
    description:
      "Un espacio íntimo y accesible de 30 minutos para poner en palabras lo que estás viviendo, bajar el ritmo y dar tu primer paso con calma y claridad.",
    items: [
      "30 minutos dedicados exclusivamente a vos para escuchar tu historia.",
      "Ordenamos el caos inicial y ponemos nombre a lo que pide ser visto.",
      "Te llevás una orientación consciente sobre el camino más adecuado para avanzar.",
    ],
  },
  cardRight: {
    eyebrow: "Procesos profundos · Transformación",
    title: "Programas y Formaciones",
    description:
      "Experiencias intensivas (grupales o individuales) de varias semanas para quienes buscan una transformación de raíz, ritualizada y sostenida en el tiempo.",
    items: [
      "Encuentros semanales recurrentes para anclar e integrar los cambios.",
      "Grupos exclusivos de mujeres, mentorías y procesos 1 a 1 de meses.",
      "Material de apoyo exclusivo, ejercicios en casa y soporte continuo.",
    ],
  },
};

export const defaultMethodologyData: MethodologyData = {
  title: "¿Qué es la *biodecodificación*?",
  description:
    "Es un camino hacia la comprensión de los mensajes ocultos detrás de nuestras dolencias físicas y patrones emocionales repetitivos. Buscamos el origen en tu historia personal y transgeneracional para liberar cargas que ya no te pertenecen.",
  image: handsCup,
  cards: [
    {
      id: "1",
      icon: "leaf",
      title: "Constelaciones familiares",
      description:
        "Exploramos los hilos invisibles que te unen a tu sistema familiar para ordenar tu lugar en el mundo.",
    },
    {
      id: "2",
      icon: "heart",
      title: "Bio-emocional",
      description:
        "Identificamos la emoción biológica que sustenta el síntoma físico para facilitar la sanación consciente.",
    },
  ],
  modalities: defaultModalitiesData,
};

function mergeModalityCard(
  raw: Partial<ModalityCardData> | undefined,
  fallback: ModalityCardData
): ModalityCardData {
  const rawItems = Array.isArray(raw?.items) ? raw.items : [];
  return {
    eyebrow: raw?.eyebrow ?? fallback.eyebrow,
    title: raw?.title ?? fallback.title,
    description: raw?.description ?? fallback.description,
    items: [
      rawItems[0] ?? fallback.items[0],
      rawItems[1] ?? fallback.items[1],
      rawItems[2] ?? fallback.items[2],
    ],
  };
}

export async function getMethodologyData(): Promise<MethodologyData> {
  try {
    const docRef = doc(db, "content", "methodology");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<MethodologyData>;
      const rawCards = Array.isArray(raw.cards) ? raw.cards : [];
      const fixedCards: MethodologyCard[] = [
        { ...defaultMethodologyData.cards[0], ...(rawCards[0] || {}), id: rawCards[0]?.id || "1" },
        { ...defaultMethodologyData.cards[1], ...(rawCards[1] || {}), id: rawCards[1]?.id || "2" },
      ];
      return {
        title: raw.title ?? defaultMethodologyData.title,
        description: raw.description ?? defaultMethodologyData.description,
        image: raw.image ?? defaultMethodologyData.image,
        cards: fixedCards,
        modalities: {
          eyebrow: raw.modalities?.eyebrow ?? defaultModalitiesData.eyebrow,
          title: raw.modalities?.title ?? defaultModalitiesData.title,
          description: raw.modalities?.description ?? defaultModalitiesData.description,
          cardLeft: mergeModalityCard(raw.modalities?.cardLeft, defaultModalitiesData.cardLeft),
          cardRight: mergeModalityCard(raw.modalities?.cardRight, defaultModalitiesData.cardRight),
        },
      };
    }
  } catch (error) {
    console.error("Error fetching methodology data", error);
  }
  return defaultMethodologyData;
}

export async function saveMethodologyData(data: MethodologyData): Promise<void> {
  try {
    const sanitized: MethodologyData = {
      ...data,
      cards: data.cards.slice(0, 2),
    };
    await setDoc(doc(db, "content", "methodology"), sanitized);
  } catch (error) {
    console.error("Error saving methodology data", error);
    throw error;
  }
}

// --- Sessions Section (2 sesiones fijas: exploradora + constelaciones) ---

export type SessionLandingPillar = {
  title: string;
  description: string;
};

export type SessionLandingConfig = {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  paragraph1: string;
  paragraph2: string;
  pillars: [SessionLandingPillar, SessionLandingPillar, SessionLandingPillar];
};

export type ManagedSessionData = {
  slug: "exploradora" | "constelaciones";
  // Datos clave sincronizados (Landing, Detalle, Navbar, Entrevista previa)
  title: string;
  eyebrow: string;
  badge: string;
  duration: string;
  modality: string;
  schedule: string;
  paymentInfo: string;
  price: string;
  hasPromo: boolean;
  oldPrice: string;
  whatsappMessage: string;
  // Bloque en Landing principal
  landing: SessionLandingConfig;
  // Bloque en Página de detalle (/sesiones/:slug)
  image: string;
  shortDesc: string;
  tagline: string;
  fullDesc: string[];
  phrasesQuote: string;
  paraQuien: string[];
  beneficios: SessionDetail["beneficios"];
  pasos: SessionDetail["pasos"];
  queIncluye: string[];
  faqs: SessionDetail["faqs"];
};

export type SessionsData = {
  exploradora: ManagedSessionData;
  constelaciones: ManagedSessionData;
};

export const defaultSessionsData: SessionsData = {
  exploradora: {
    slug: "exploradora",
    title: SESSIONS_DETAIL.exploradora.title,
    eyebrow: SESSIONS_DETAIL.exploradora.eyebrow,
    badge: SESSIONS_DETAIL.exploradora.badge || "Ideal para comenzar",
    duration: SESSIONS_DETAIL.exploradora.duration,
    modality: SESSIONS_DETAIL.exploradora.modality,
    schedule: "Horarios flexibles de lunes a viernes",
    paymentInfo: "Pago por transferencia (Pesos AR) o PayPal",
    price: SESSIONS_DETAIL.exploradora.price,
    hasPromo: Boolean(SESSIONS_DETAIL.exploradora.hasPromo),
    oldPrice: SESSIONS_DETAIL.exploradora.oldPrice || "",
    whatsappMessage: SESSIONS_DETAIL.exploradora.whatsappMessage,
    landing: {
      badge: "El punto de partida · Tu primer acercamiento",
      titlePrefix: "¿No sabés por dónde empezar?",
      titleHighlight: "Empecemos por conocernos.",
      paragraph1:
        "A veces sabemos que algo nos duele, nos incomoda o se repite en nuestras vidas, pero no sabemos con exactitud por dónde empezar a mirarlo o qué tipo de ayuda buscar.",
      paragraph2:
        "La Sesión Exploradora es un puente de confianza y escucha: 30 minutos dedicados exclusivamente a vos para bajar el ritmo, ordenar el caos inicial y sentir si mi mirada terapéutica resuena con lo que estás necesitando hoy.",
      pillars: [
        {
          title: "Claridad inicial",
          description:
            "Ponemos en orden lo que sentís para empezar a comprender el origen de tu malestar.",
        },
        {
          title: "30 min exclusivos",
          description:
            "Tiempo dedicado 1 a 1 para escuchar tu historia y poner palabras a lo que pide ser visto.",
        },
        {
          title: "Hoja de ruta",
          description:
            "Te llevás una orientación consciente sobre el camino más adecuado para tu momento.",
        },
      ],
    },
    image: SESSIONS_DETAIL.exploradora.image,
    shortDesc: SESSIONS_DETAIL.exploradora.shortDesc,
    tagline: SESSIONS_DETAIL.exploradora.tagline,
    fullDesc: [...SESSIONS_DETAIL.exploradora.fullDesc],
    phrasesQuote: SESSIONS_DETAIL.exploradora.phrasesQuote || "",
    paraQuien: [...SESSIONS_DETAIL.exploradora.paraQuien],
    beneficios: SESSIONS_DETAIL.exploradora.beneficios.map((b) => ({ ...b })),
    pasos: SESSIONS_DETAIL.exploradora.pasos.map((p) => ({ ...p })),
    queIncluye: [...SESSIONS_DETAIL.exploradora.queIncluye],
    faqs: SESSIONS_DETAIL.exploradora.faqs.map((f) => ({ ...f })),
  },
  constelaciones: {
    slug: "constelaciones",
    title: SESSIONS_DETAIL.constelaciones.title,
    eyebrow: SESSIONS_DETAIL.constelaciones.eyebrow,
    badge: SESSIONS_DETAIL.constelaciones.badge || "Transformación sistémica",
    duration: SESSIONS_DETAIL.constelaciones.duration,
    modality: SESSIONS_DETAIL.constelaciones.modality,
    schedule: "Horarios flexibles de lunes a viernes",
    paymentInfo: "Pago por transferencia (Pesos AR) o PayPal",
    price: SESSIONS_DETAIL.constelaciones.price,
    hasPromo: Boolean(SESSIONS_DETAIL.constelaciones.hasPromo),
    oldPrice: SESSIONS_DETAIL.constelaciones.oldPrice || "",
    whatsappMessage: SESSIONS_DETAIL.constelaciones.whatsappMessage,
    landing: {
      badge: "Mirada sistémica · Tu Árbol Genealógico",
      titlePrefix: "Constelaciones Familiares",
      titleHighlight: "Sanar la raíz para liberar tu presente.",
      paragraph1:
        "Nadie camina solo en la vida: somos la continuidad de un sistema familiar con sus amores, sus duelos no resueltos, sus exclusiones y sus secretos.",
      paragraph2:
        "En esta sesión individual de Constelaciones Familiares, configuramos tu árbol con elementos simbólicos para mirar con infinito respeto lo que fue, devolver con amor lo que no te pertenece y recuperar la fuerza de tu propio lugar en la vida.",
      pillars: [
        {
          title: "Desatar lealtades",
          description:
            "Reconocé y soltá con amor mandatos, culpas y destinos ajenos que repetías por lealtad inconsciente.",
        },
        {
          title: "Orden en los vínculos",
          description:
            "Restablecemos el orden en tu clan para que cada integrante ocupe su lugar y cese el conflicto interno.",
        },
        {
          title: "Alivio y fuerza",
          description:
            "Te llevás frases sanadoras, alivio corporal y la bendición de tu linaje para caminar tu propia vida.",
        },
      ],
    },
    image: SESSIONS_DETAIL.constelaciones.image,
    shortDesc: SESSIONS_DETAIL.constelaciones.shortDesc,
    tagline: SESSIONS_DETAIL.constelaciones.tagline,
    fullDesc: [...SESSIONS_DETAIL.constelaciones.fullDesc],
    phrasesQuote: SESSIONS_DETAIL.constelaciones.phrasesQuote || "",
    paraQuien: [...SESSIONS_DETAIL.constelaciones.paraQuien],
    beneficios: SESSIONS_DETAIL.constelaciones.beneficios.map((b) => ({ ...b })),
    pasos: SESSIONS_DETAIL.constelaciones.pasos.map((p) => ({ ...p })),
    queIncluye: [...SESSIONS_DETAIL.constelaciones.queIncluye],
    faqs: SESSIONS_DETAIL.constelaciones.faqs.map((f) => ({ ...f })),
  },
};

function mergeFixedStrings(raw: unknown, fallback: string[]): string[] {
  const arr = Array.isArray(raw) ? raw : [];
  return fallback.map((def, i) => (typeof arr[i] === "string" ? arr[i] : def));
}

function mergeManagedSession(
  raw: Partial<ManagedSessionData> | undefined,
  fallback: ManagedSessionData
): ManagedSessionData {
  const rawPillars = Array.isArray(raw?.landing?.pillars) ? raw.landing.pillars : [];
  const rawBeneficios = Array.isArray(raw?.beneficios) ? raw.beneficios : [];
  const rawPasos = Array.isArray(raw?.pasos) ? raw.pasos : [];
  const rawFaqs = Array.isArray(raw?.faqs) ? raw.faqs : [];

  return {
    slug: fallback.slug,
    title: raw?.title ?? fallback.title,
    eyebrow: raw?.eyebrow ?? fallback.eyebrow,
    badge: raw?.badge ?? fallback.badge,
    duration: raw?.duration ?? fallback.duration,
    modality: raw?.modality ?? fallback.modality,
    schedule: raw?.schedule ?? fallback.schedule,
    paymentInfo: raw?.paymentInfo ?? fallback.paymentInfo,
    price: raw?.price ?? fallback.price,
    hasPromo: typeof raw?.hasPromo === "boolean" ? raw.hasPromo : fallback.hasPromo,
    oldPrice: raw?.oldPrice ?? fallback.oldPrice,
    whatsappMessage: raw?.whatsappMessage ?? fallback.whatsappMessage,
    landing: {
      badge: raw?.landing?.badge ?? fallback.landing.badge,
      titlePrefix: raw?.landing?.titlePrefix ?? fallback.landing.titlePrefix,
      titleHighlight: raw?.landing?.titleHighlight ?? fallback.landing.titleHighlight,
      paragraph1: raw?.landing?.paragraph1 ?? fallback.landing.paragraph1,
      paragraph2: raw?.landing?.paragraph2 ?? fallback.landing.paragraph2,
      pillars: [
        { ...fallback.landing.pillars[0], ...(rawPillars[0] || {}) },
        { ...fallback.landing.pillars[1], ...(rawPillars[1] || {}) },
        { ...fallback.landing.pillars[2], ...(rawPillars[2] || {}) },
      ],
    },
    image: raw?.image ?? fallback.image,
    shortDesc: raw?.shortDesc ?? fallback.shortDesc,
    tagline: raw?.tagline ?? fallback.tagline,
    fullDesc: mergeFixedStrings(raw?.fullDesc, fallback.fullDesc),
    phrasesQuote: raw?.phrasesQuote ?? fallback.phrasesQuote,
    paraQuien: mergeFixedStrings(raw?.paraQuien, fallback.paraQuien),
    beneficios: fallback.beneficios.map((def, i) => ({
      ...def,
      ...(rawBeneficios[i] || {}),
    })),
    pasos: fallback.pasos.map((def, i) => ({
      ...def,
      ...(rawPasos[i] || {}),
    })),
    queIncluye: mergeFixedStrings(raw?.queIncluye, fallback.queIncluye),
    faqs: fallback.faqs.map((def, i) => ({
      ...def,
      ...(rawFaqs[i] || {}),
    })),
  };
}

export async function getSessionsData(): Promise<SessionsData> {
  try {
    const docRef = doc(db, "content", "sessions");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Record<string, any>;

      // Formato nuevo (exploradora + constelaciones)
      if (raw.exploradora || raw.constelaciones) {
        return {
          exploradora: mergeManagedSession(raw.exploradora, defaultSessionsData.exploradora),
          constelaciones: mergeManagedSession(raw.constelaciones, defaultSessionsData.constelaciones),
        };
      }

      // Migración segura desde formato legacy (cards[]) para no perder precios editados
      if (Array.isArray(raw.cards)) {
        const legacyExpl = raw.cards.find(
          (c: any) => c?.slug === "exploradora" || c?.id === "1" || String(c?.title || "").toLowerCase().includes("explora")
        );
        const legacyConst = raw.cards.find(
          (c: any) => c?.slug === "constelaciones" || c?.id === "3" || String(c?.title || "").toLowerCase().includes("constela")
        );
        return {
          exploradora: mergeManagedSession(
            legacyExpl
              ? {
                  title: legacyExpl.title,
                  duration: legacyExpl.duration,
                  price: legacyExpl.price,
                  hasPromo: legacyExpl.hasPromo,
                  oldPrice: legacyExpl.oldPrice,
                }
              : undefined,
            defaultSessionsData.exploradora
          ),
          constelaciones: mergeManagedSession(
            legacyConst
              ? {
                  title: legacyConst.title,
                  duration: legacyConst.duration,
                  price: legacyConst.price,
                  hasPromo: legacyConst.hasPromo,
                  oldPrice: legacyConst.oldPrice,
                }
              : undefined,
            defaultSessionsData.constelaciones
          ),
        };
      }
    }
  } catch (error) {
    console.error("Error fetching sessions data", error);
  }
  return defaultSessionsData;
}

export async function saveSessionsData(data: SessionsData): Promise<void> {
  try {
    await setDoc(doc(db, "content", "sessions"), data);
  } catch (error) {
    console.error("Error saving sessions data", error);
    throw error;
  }
}

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

// Upload a file to Firebase Storage and return its public URL
export async function uploadFile(file: File, folder: string = "uploads"): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("El archivo supera el tamaño máximo permitido (10 MB).");
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
  try {
    const filename = `${Date.now()}_${safeName}`;
    const storageRef = ref(storage, `${folder}/${filename}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error("Error uploading file to storage", error);
    throw error;
  }
}

export async function saveEntrevista(data: any): Promise<void> {
  try {
    const payload = {
      ...data,
      timestamp: new Date().toISOString()
    };
    await addDoc(collection(db, "entrevistas"), payload);
  } catch (error) {
    console.error("Error saving entrevista", error);
    throw error;
  }
}

export type EntrevistaData = {
  id: string;
  nombre: string;
  edad: string;
  email: string;
  telefono: string;
  ciudad: string;
  fecha_nacimiento: string;
  como_conocio: string;
  motivo_consulta: string;
  sintomas_fisicos: string;
  emociones_recurrentes: string;
  expectativas: string;
  historia_padres: string;
  historia_hermanos: string;
  historia_abuelos: string;
  hijos_embarazos: string;
  duelos_perdidas: string;
  secretos_familiares: string;
  eventos_significativos: string;
  vinculos_pareja: string;
  trabajo_vocacion: string;
  programa_interes: string;
  observaciones: string;
  consentimiento: boolean;
  timestamp: string;
};

export async function getEntrevistas(): Promise<EntrevistaData[]> {
  try {
    const q = query(collection(db, "entrevistas"), orderBy("timestamp", "desc"));
    const querySnapshot = await getDocs(q);
    const entrevistas: EntrevistaData[] = [];
    querySnapshot.forEach((docSnap) => {
      entrevistas.push({ id: docSnap.id, ...docSnap.data() } as EntrevistaData);
    });
    return entrevistas;
  } catch (error) {
    console.error("Error fetching entrevistas", error);
    return [];
  }
}

// --- Programs Section ---

export type ProgramFeature = {
  id: string;
  icon: string;
  text: string;
};

export type ProgramProcessStep = {
  id: string;
  title: string;
  description: string;
};

export type ProgramData = {
  name: string;
  cardEyebrow: string;
  cardSummary: string;
  cardPriceLabel: string;
  title: string;
  description: string;
  features: ProgramFeature[];
  processSteps?: ProgramProcessStep[];
  price: string;
  note: string;
};

export type ProgramsData = {
  desdeLaRaiz: ProgramData;
  mujerReNace: ProgramData;
  darYRecibir: ProgramData;
  mentoriaMaestras: ProgramData;
};

export const defaultProgramsData: ProgramsData = {
  desdeLaRaiz: {
    name: "Desde la Raíz",
    cardEyebrow: "Acompañamiento individual",
    cardSummary:
      "Un viaje profundo hacia tu historia familiar para liberar lealtades invisibles y desatar nudos sistémicos.",
    cardPriceLabel: "4 encuentros · 2 meses",
    title: "Un proceso pensado para transformar.",
    description:
      "Más que sesiones sueltas: un camino sostenido donde cada encuentro construye sobre el anterior y los cambios se anclan.",
    features: [
      { id: "1", icon: "calendar", text: "4 encuentros" },
      { id: "2", icon: "clock", text: "120 min" },
      { id: "3", icon: "sparkles", text: "2 meses" },
    ],
    processSteps: [
      {
        id: "1",
        title: "Sesión de escucha",
        description:
          "Espacio inicial para que pongas en palabras lo que sentís y delineemos juntas tu propósito.",
      },
      {
        id: "2",
        title: "Mapa transgeneracional",
        description:
          "Exploramos tu árbol familiar y las memorias que se manifiestan en tu presente.",
      },
      {
        id: "3",
        title: "Trabajo bio-emocional",
        description:
          "Identificamos la emoción biológica detrás del síntoma y abrimos camino a la sanación.",
      },
      {
        id: "4",
        title: "Integración",
        description:
          "Anclamos los cambios con prácticas concretas para tu vida cotidiana.",
      },
    ],
    price: "$320.000",
    note: "consultá por la opción de abonar en 2 cuotas sin recargo.",
  },
  mujerReNace: {
    name: "Mujer Re-Nace",
    cardEyebrow: "Experiencia femenina",
    cardSummary:
      "Un espacio sagrado para reencontrarte con tu esencia y recuperar tu poder creador.",
    cardPriceLabel: "12 encuentros semanales",
    title: "Una experiencia de alto valor para tu vida.",
    description:
      "No es un curso más. Es un proceso íntimo, ritualizado y sostenido para que vuelvas a vos con todo lo que sos.",
    features: [
      { id: "1", icon: "calendar", text: "12 encuentros" },
      { id: "2", icon: "clock", text: "60 min" },
      { id: "3", icon: "sparkles", text: "Semanales" },
    ],
    price: "$666.000",
    note: "consultá por la opción de abonar en 2 veces.",
  },
  darYRecibir: {
    name: "Dar y Recibir",
    cardEyebrow: "Exclusivo para mujeres",
    cardSummary:
      "Liberá las creencias limitantes sobre dar y recibir. Aprendé a merecer amor, cuidado y abundancia sin culpa.",
    cardPriceLabel: "Programa individual intensivo",
    title: "Un espacio íntimo para *soltar la deuda*.",
    description:
      "4 encuentros individuales de 60 minutos para ir al origen de la creencia y construir una nueva manera de dar y recibir.",
    features: [
      { id: "1", icon: "calendar", text: "4 encuentros" },
      { id: "2", icon: "clock", text: "60 minutos" },
    ],
    price: "$333.000",
    note: "Inversión total del programa. Escribime por WhatsApp para coordinar la forma de pago que te resulte más cómoda.",
  },
  mentoriaMaestras: {
    name: "Mentoría para Maestras",
    cardEyebrow: "Para terapeutas y guías",
    cardSummary:
      "Armá tu propio método terapéutico. De tener muchas herramientas a estructurar tus sesiones y acompañar con seguridad.",
    cardPriceLabel: "6 encuentros individuales",
    title: "Tu método. Tu mirada. Tu manera de *acompañar*.",
    description:
      "No vas a recibir un protocolo para copiar. Vas a construir tu propio mapa para acompañar.",
    features: [
      { id: "1", icon: "calendar", text: "6 encuentros" },
      { id: "2", icon: "clock", text: "60 min" },
      { id: "3", icon: "sparkles", text: "Online o presencial" },
    ],
    price: "$399.000",
    note: "1 pago o 2 pagos de $225.000.",
  },
};

function mergeProgram(
  raw: Partial<ProgramData> | undefined,
  fallback: ProgramData
): ProgramData {
  const rawFeatures = Array.isArray(raw?.features) ? raw.features : [];
  const hasProcessSteps = Array.isArray(fallback.processSteps);
  const rawProcessSteps = Array.isArray(raw?.processSteps) ? raw.processSteps : [];

  const merged: ProgramData = {
    name: raw?.name?.trim() ? raw.name : fallback.name,
    cardEyebrow: raw?.cardEyebrow ?? fallback.cardEyebrow,
    cardSummary: raw?.cardSummary ?? fallback.cardSummary,
    cardPriceLabel: raw?.cardPriceLabel ?? fallback.cardPriceLabel,
    title: raw?.title ?? fallback.title,
    description: raw?.description ?? fallback.description,
    features:
      rawFeatures.length > 0
        ? fallback.features.map((def, i) => ({
            ...def,
            ...(rawFeatures[i] || {}),
          }))
        : fallback.features,
    price: raw?.price ?? fallback.price,
    note: raw?.note ?? fallback.note,
  };

  if (hasProcessSteps) {
    merged.processSteps =
      rawProcessSteps.length > 0
        ? rawProcessSteps.slice(0, 4).map((step, i) => ({
            id: step?.id || String(i + 1),
            title: typeof step?.title === "string" ? step.title : "",
            description: typeof step?.description === "string" ? step.description : "",
          }))
        : fallback.processSteps!.map((s) => ({ ...s }));
  }

  return merged;
}

export async function getProgramsData(): Promise<ProgramsData> {
  try {
    const docRef = doc(db, "content", "programs");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<ProgramsData>;
      return {
        desdeLaRaiz: mergeProgram(raw.desdeLaRaiz, defaultProgramsData.desdeLaRaiz),
        mujerReNace: mergeProgram(raw.mujerReNace, defaultProgramsData.mujerReNace),
        darYRecibir: mergeProgram(raw.darYRecibir, defaultProgramsData.darYRecibir),
        mentoriaMaestras: mergeProgram(
          raw.mentoriaMaestras,
          defaultProgramsData.mentoriaMaestras
        ),
      };
    }
  } catch (error) {
    console.error("Error fetching programs data", error);
  }
  return defaultProgramsData;
}

export async function saveProgramsData(data: ProgramsData): Promise<void> {
  try {
    const sanitized: ProgramsData = {
      ...data,
      desdeLaRaiz: {
        ...data.desdeLaRaiz,
        processSteps: Array.isArray(data.desdeLaRaiz.processSteps)
          ? data.desdeLaRaiz.processSteps.slice(0, 4)
          : defaultProgramsData.desdeLaRaiz.processSteps,
      },
    };
    await setDoc(doc(db, "content", "programs"), sanitized);
  } catch (error) {
    console.error("Error saving programs data", error);
    throw error;
  }
}

// --- FAQs Section (Preguntas Frecuentes Flotantes) ---

export type FaqItemData = {
  id: string;
  pregunta: string;
  respuesta: string;
};

export type FaqsData = {
  items: FaqItemData[];
};

export const defaultFaqsData: FaqsData = {
  items: [
    {
      id: "1",
      pregunta: "¿Funciona la sesión online igual que la presencial?",
      respuesta:
        "Sí, totalmente. El acompañamiento online es igual de profundo, empático y transformador. La presencia y la resonancia emocional no dependen del formato físico. Acompaño a consultantes de toda Argentina y diversos países por videollamada con total calidez.",
    },
    {
      id: "2",
      pregunta: "¿En cuánto tiempo se sienten los cambios?",
      respuesta:
        "Cada proceso es único. La gran mayoría de los consultantes siente alivio, mayor claridad y una nueva comprensión de su situación desde el primer encuentro. Luego, los programas o ejercicios de anclaje permiten que esa transformación se asiente en tu vida cotidiana.",
    },
    {
      id: "3",
      pregunta: "¿Cuál es la diferencia entre la Sesión Exploradora y una sesión profunda?",
      respuesta:
        "La Sesión Exploradora (30 min) es un primer puente de confianza para poner en palabras lo que estás viviendo, ordenar el motivo de consulta y orientarte con calma. Las sesiones profundas (como Constelaciones de 90 min) abordan de lleno el árbol genealógico y desatan nudos o lealtades específicas.",
    },
    {
      id: "4",
      pregunta: "¿Qué pasa si no puedo continuar con un programa?",
      respuesta:
        "Podemos conversarlo en cualquier momento. Si sentís que no es tu momento o necesitás una pausa, ajustamos la frecuencia o detenemos el proceso con total comprensión y respeto hacia tu ritmo.",
    },
    {
      id: "5",
      pregunta: "¿Cómo sé si este proceso es para mí?",
      respuesta:
        "Si sentís que hay un síntoma físico, un patrón recurrente o un bloqueo vincular que te incomoda y querés mirarlo con amor y sin juicio, este espacio es para vos. La Sesión Exploradora es la puerta ideal para sentir si mi mirada terapéutica resuena con lo que estás necesitando.",
    },
  ],
};

export async function getFaqsData(): Promise<FaqsData> {
  try {
    const docRef = doc(db, "content", "faqs");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<FaqsData>;
      if (Array.isArray(raw.items)) {
        return {
          items: raw.items.map((item, idx) => ({
            id: item.id || String(idx + 1),
            pregunta: item.pregunta || "",
            respuesta: item.respuesta || "",
          })),
        };
      }
    }
  } catch (error) {
    console.error("Error fetching FAQs data", error);
  }
  return defaultFaqsData;
}

export async function saveFaqsData(data: FaqsData): Promise<void> {
  try {
    await setDoc(doc(db, "content", "faqs"), data);
  } catch (error) {
    console.error("Error saving FAQs data", error);
    throw error;
  }
}

// --- Testimonials / Experiencias Section ---

export type TestimonialPalette = "rose" | "sage" | "peach" | "bloom" | "mint";

export type TestimonialItem = {
  id: string;
  title: string;
  quote: string;
  name: string;
  place: string;
  proceso: string;
  palette: TestimonialPalette;
};

export type TestimonialsData = {
  items: TestimonialItem[];
};

export const defaultTestimonialsData: TestimonialsData = {
  items: [
    {
      id: "1",
      title: '"Trató mis heridas con tanto respeto"',
      quote:
        "Gracias Lore por tu entrega, por tu amor, por tu generosidad. Gracias por tu empatía, por tratar mis heridas con tanto respeto, por llenarlas de luz, de conciencia. Gracias por abrazarme y sostenerme en este proceso, sin dudas no fuiste una elección casual. Te honro y deseo que todo lo que das se multiplique en tu vida.",
      name: "Daiana",
      place: "Chajarí, Entre Ríos",
      proceso: "Biodecodificación + Constelaciones",
      palette: "rose",
    },
    {
      id: "2",
      title: '"Cada encuentro fue un antes y un después"',
      quote:
        "Vengo haciendo un trabajo interno y las sesiones con Lore son realmente mágicas para mí. Hicimos registros, biodecodificación y constelaciones familiares, y cada encuentro fue un antes y un después. Lore acompaña con una sensibilidad y una amorosidad enormes. Súper agradecida por el proceso y por ella.",
      name: "Daiana",
      place: "Buenos Aires",
      proceso: "Registros + Biodecodificación",
      palette: "sage",
    },
    {
      id: "3",
      title: '"Cambió mi energía y la de mi familia"',
      quote:
        'Llegué a Lore con un dolor físico en la pierna derecha, de hacía meses, por un estiramiento muy profundo que hice, enojada y sumado a mi cambio radical de vida, de ser empleada con horario y sueldo fijo, a ser emprendedora y mamá full time. Lore me dijo: vamos a buscar la emoción detrás de ese dolor. Y así fue como, encuentro tras encuentro, fueron apareciendo emociones reprimidas y heridas del pasado, que inevitablemente tuve que volver a abrir para poder comenzar a sanar "ese dolor físico" que solo se traducía en emociones no vistas, no aceptadas. Y luego de cada encuentro sentía mucho alivio, como si me quitara muchas mochilas de mi espalda. El dolor físico dejó de ocupar espacio en mi mente y comencé a ocuparme de las verdaderas emociones que salían de cada encuentro, el verdadero dolor. El proceso no sólo cambió mi energía, sino la de mi hijos, la de mi familia, mi entorno. Comencé a hacerme cargo de lo que realmente sentía y dejar de buscar responsables afuera, comencé a ocuparme de mi y darme mis tiempos, mis momentos, a mirarme y reconocerme, valorarme, y tanto mas. Este proceso me ayudó a ver desde otra perspectiva el dolor.',
      name: "Virginia",
      place: "Chajarí, Entre Ríos",
      proceso: "Biodecodificación Emocional",
      palette: "peach",
    },
    {
      id: "4",
      title: '"Escucharme y permitirme sentir también es parte de sanar"',
      quote:
        "La biodecodificación fue una experiencia de mucho aprendizaje, reflexión y conexión conmigo misma. Me permitió mirar hacia adentro, reconocer emociones, comprender situaciones desde otra perspectiva y darle un lugar a todo aquello que muchas veces guardamos en silencio sin intención. Que cada proceso tiene su tiempo y que no siempre necesitamos tener todas las respuestas para seguir avanzando. Hoy elijo seguir creciendo, soltar lo que ya no me hace bien y confiar en mi proceso. Gracias Lore de corazón, sos una gran persona.",
      name: "Natalia",
      place: "Ciudad Autónoma de Bs As",
      proceso: "Biodecodificación Emocional",
      palette: "bloom",
    },
  ],
};

export async function getTestimonialsData(): Promise<TestimonialsData> {
  try {
    const docRef = doc(db, "content", "testimonials");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<TestimonialsData>;
      if (Array.isArray(raw.items)) {
        return {
          items: raw.items.map((item, idx) => ({
            id: item.id || String(idx + 1),
            title: item.title || "",
            quote: item.quote || "",
            name: item.name || "",
            place: item.place || "",
            proceso: item.proceso || "",
            palette: (item.palette as TestimonialPalette) || "rose",
          })),
        };
      }
    }
  } catch (error) {
    console.error("Error fetching testimonials data", error);
  }
  return defaultTestimonialsData;
}

export async function saveTestimonialsData(data: TestimonialsData): Promise<void> {
  try {
    await setDoc(doc(db, "content", "testimonials"), data);
  } catch (error) {
    console.error("Error saving testimonials data", error);
    throw error;
  }
}

// --- Contact Global Settings ---

export type ContactSettingsData = {
  whatsappNumber: string;
  whatsappMessage: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
};

export const defaultContactData: ContactSettingsData = {
  whatsappNumber: DEFAULT_WA_NUMBER,
  whatsappMessage: DEFAULT_WA_MESSAGE,
  instagramHandle: DEFAULT_IG_HANDLE,
  instagramUrl: DEFAULT_IG_URL,
  email: DEFAULT_EMAIL,
};

export function sanitizeSafeHttpUrl(url: string | undefined, fallback: string): string {
  const trimmed = (url || "").trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Fallback if invalid URL
  }
  return fallback;
}

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[^0-9]/g, "");
}

export function buildWhatsappUrl(phone: string, message: string): string {
  const clean = sanitizePhoneNumber(phone) || DEFAULT_WA_NUMBER;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export async function getContactData(): Promise<ContactSettingsData> {
  try {
    const docRef = doc(db, "content", "contact");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const raw = docSnap.data() as Partial<ContactSettingsData>;
      return {
        whatsappNumber: sanitizePhoneNumber(raw.whatsappNumber || "") || defaultContactData.whatsappNumber,
        whatsappMessage: raw.whatsappMessage?.trim() || defaultContactData.whatsappMessage,
        instagramHandle: raw.instagramHandle?.trim() || defaultContactData.instagramHandle,
        instagramUrl: sanitizeSafeHttpUrl(raw.instagramUrl, defaultContactData.instagramUrl),
        email: raw.email?.trim() || defaultContactData.email,
      };
    }
  } catch (error) {
    console.error("Error fetching contact data", error);
  }
  return defaultContactData;
}

export async function saveContactData(data: ContactSettingsData): Promise<void> {
  try {
    const sanitized: ContactSettingsData = {
      whatsappNumber: sanitizePhoneNumber(data.whatsappNumber) || defaultContactData.whatsappNumber,
      whatsappMessage: data.whatsappMessage.trim() || defaultContactData.whatsappMessage,
      instagramHandle: data.instagramHandle.trim() || defaultContactData.instagramHandle,
      instagramUrl: sanitizeSafeHttpUrl(data.instagramUrl, defaultContactData.instagramUrl),
      email: data.email.trim() || defaultContactData.email,
    };
    await setDoc(doc(db, "content", "contact"), sanitized);
  } catch (error) {
    console.error("Error saving contact data", error);
    throw error;
  }
}
