import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, CheckCircle2, Clock, Compass, Download, FileText, Headphones, Heart, Instagram, Leaf, MessageCircle, Sparkles, Sun, TreeDeciduous, Zap } from "lucide-react";
import lorenaReal from "@/assets/lorena-real.jpg";
import todoEsDivino from "@/assets/todo-es-divino.jpg";
import handsCup from "@/assets/hands-cup.jpg";
import exploradoraImg from "@/assets/exploradora.webp";
import familiaImg from "@/assets/familia.webp";
import desdeLaRaiz from "@/assets/desde-la-raiz.jpg";
import mujerRenace from "@/assets/mujer-renace.jpg";
import mentoriaMaestras from "@/assets/mentoria-maestras.jpg";
import darYRecibir from "@/assets/dar-y-recibir.jpg";
import { WHATSAPP_URL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/contact";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useRef, useState } from "react";
import { getHeroData, defaultHeroData, HeroData, getMethodologyData, defaultMethodologyData, MethodologyData, getSessionsData, defaultSessionsData, SessionsData } from "@/lib/admin-data";
import { MagicBackground } from "@/components/ui/magic-background";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [heroData, methodologyData, sessionsData] = await Promise.all([
      getHeroData(),
      getMethodologyData(),
      getSessionsData()
    ]);
    return { heroData, methodologyData, sessionsData };
  },
  head: () => ({
    meta: [
      { title: "Lorena Calcopietro | Biodecodificación Emocional" },
      { name: "description", content: "Acompañamiento terapéutico en biodecodificación y constelaciones familiares. Sanar desde la raíz para habitar el presente." },
      { name: "keywords", content: "biodecodificación, constelaciones familiares, sanación emocional, terapia bioemocional, La Plata, online" },
      { property: "og:title", content: "Lorena Calcopietro | Biodecodificación Emocional" },
      { property: "og:description", content: "Sanar desde la raíz. Terapia bioemocional y constelaciones familiares." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: lorenaReal },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Lorena Calcopietro — Biodecodificación Emocional",
          description:
            "Acompañamiento terapéutico en biodecodificación y constelaciones familiares. Online y presencial en La Plata, Argentina.",
          image: lorenaReal,
          areaServed: "AR",
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            addressLocality: "La Plata",
            addressCountry: "AR",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            reviewCount: "3",
            bestRating: "5",
          },
          review: [
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              author: { "@type": "Person", name: "Daiana" },
              reviewBody:
                "Gracias Lore por tu entrega, por tu amor, por tu generosidad. Gracias por tu empatía, por tratar mis heridas con tanto respeto, por llenarlas de luz, de conciencia.",
            },
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              author: { "@type": "Person", name: "Daiana" },
              reviewBody:
                "Las sesiones con Lore son realmente mágicas. Hicimos registros, biodecodificación y constelaciones familiares, y cada encuentro fue un antes y un después.",
            },
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              author: { "@type": "Person", name: "Virginia" },
              reviewBody:
                `Llegué a Lore con un dolor físico en la pierna derecha, de hacía meses, por un estiramiento muy profundo que hice, enojada y sumado a mi cambio radical de vida, de ser empleada con horario y sueldo fijo, a ser emprendedora y mamá full time. Lore me dijo: vamos a buscar la emoción detrás de ese dolor. Y así fue como, encuentro tras encuentro, fueron apareciendo emociones reprimidas y heridas del pasado, que inevitablemente tuve que volver a abrir para poder comenzar a sanar "ese dolor físico" que solo se traducía en emociones no vistas, no aceptadas. Y luego de cada encuentro sentía mucho alivio, como si me quitara muchas mochilas de mi espalda. El dolor físico dejó de ocupar espacio en mi mente y comencé a ocuparme de las verdaderas emociones que salían de cada encuentro, el verdadero dolor. El proceso no sólo cambió mi energía, sino la de mi hijos, la de mi familia, mi entorno. Comencé a hacerme cargo de lo que realmente sentía y dejar de buscar responsables afuera, comencé a ocuparme de mi y darme mis tiempos, mis momentos, a mirarme y reconocerme, valorarme, y tanto mas. Este proceso me ayudó a ver desde otra perspectiva el dolor.`,
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "¿Las sesiones online funcionan igual que las presenciales?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sí. La energía y la información del sistema familiar viajan más allá del espacio físico. Acompaño a personas de todo el mundo con la misma profundidad.",
              },
            },
            {
              "@type": "Question",
              name: "¿Qué diferencia hay entre una sesión suelta y un programa?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Una sesión abre, da claridad y alivio. Un programa sostiene el proceso en el tiempo, ancla cambios y permite trabajar capas más profundas con continuidad.",
              },
            },
            {
              "@type": "Question",
              name: "¿En cuánto tiempo voy a ver cambios?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Cada proceso es único. Muchas personas notan apertura desde la primera sesión; los cambios profundos suelen anclarse con el acompañamiento sostenido.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const programasList = [
  {
    img: desdeLaRaiz,
    alt: "Hojas de salvia en niebla matinal",
    eyebrow: "Acompañamiento individual",
    title: "Desde la Raíz",
    text: "Un viaje profundo hacia tu historia familiar para liberar lealtades invisibles y desatar nudos sistémicos.",
    to: "/desde-la-raiz",
    accent: "rose" as const,
    priceLabel: "4 encuentros · 2 meses",
    note: "Inversión disponible al entrar al programa",
  },
  {
    img: mujerRenace,
    alt: "Forma orgánica en tonos rosa empolvado",
    eyebrow: "Experiencia femenina",
    title: "Mujer Re-Nace",
    text: "Un espacio sagrado para reencontrarte con tu esencia y recuperar tu poder creador.",
    to: "/mujer-re-nace",
    accent: "rose" as const,
    priceLabel: "12 encuentros semanales",
    note: "Inversión disponible al entrar al programa",
  },
  {
    img: mentoriaMaestras,
    alt: "Espacio de mentoría y acompañamiento terapéutico",
    eyebrow: "Para terapeutas y guías",
    title: "Mentoría para Maestras",
    text: "Armá tu propio método terapéutico. De tener muchas herramientas a estructurar tus sesiones y acompañar con seguridad.",
    to: "/mentoria-maestras",
    accent: "rose" as const,
    priceLabel: "6 encuentros individuales",
    note: "Inversión disponible al entrar al programa",
  },
  {
    img: darYRecibir,
    alt: "Manos abiertas en gesto de dar y recibir",
    eyebrow: "Exclusivo para mujeres",
    title: "Dar y Recibir",
    text: "Liberá las creencias limitantes sobre dar y recibir. Aprendé a merecer amor, cuidado y abundancia sin culpa.",
    to: "/dar-y-recibir",
    accent: "rose" as const,
    priceLabel: "Programa individual intensivo",
    note: "Inversión disponible al entrar al programa",
  },
];

const beneficios = [
  { icon: Leaf, title: "Liberar memorias", text: "Soltás cargas familiares y patrones que se repiten sin entender por qué." },
  { icon: Sun, title: "Habitar el cuerpo", text: "Aprendés a escuchar el síntoma como mensajero, no como enemigo." },
  { icon: Heart, title: "Reencontrar tu eje", text: "Volvés a sentir calma, claridad y dirección en tu vida cotidiana." },
  { icon: Sparkles, title: "Vivir con coherencia", text: "Alineás lo que sentís, pensás y hacés desde un lugar más libre." },
];

const testimonios = [
  {
    title: "\"Trató mis heridas con tanto respeto\"",
    quote:
      "Gracias Lore por tu entrega, por tu amor, por tu generosidad. Gracias por tu empatía, por tratar mis heridas con tanto respeto, por llenarlas de luz, de conciencia. Gracias por abrazarme y sostenerme en este proceso, sin dudas no fuiste una elección casual. Te honro y deseo que todo lo que das se multiplique en tu vida.",
    name: "Daiana",
    place: "Chajarí, Entre Ríos",
    proceso: "Biodecodificación + Constelaciones",
    palette: "rose",
  },
  {
    title: "\"Cada encuentro fue un antes y un después\"",
    quote:
      "Vengo haciendo un trabajo interno y las sesiones con Lore son realmente mágicas para mí. Hicimos registros, biodecodificación y constelaciones familiares, y cada encuentro fue un antes y un después. Lore acompaña con una sensibilidad y una amorosidad enormes. Súper agradecida por el proceso y por ella.",
    name: "Daiana",
    place: "Buenos Aires",
    proceso: "Registros + Biodecodificación",
    palette: "sage",
  },
  {
    title: "\"Cambió mi energía y la de mi familia\"",
    quote:
      "Llegué a Lore con un dolor físico en la pierna derecha, de hacía meses, por un estiramiento muy profundo que hice, enojada y sumado a mi cambio radical de vida, de ser empleada con horario y sueldo fijo, a ser emprendedora y mamá full time. Lore me dijo: vamos a buscar la emoción detrás de ese dolor. Y así fue como, encuentro tras encuentro, fueron apareciendo emociones reprimidas y heridas del pasado, que inevitablemente tuve que volver a abrir para poder comenzar a sanar \"ese dolor físico\" que solo se traducía en emociones no vistas, no aceptadas. Y luego de cada encuentro sentía mucho alivio, como si me quitara muchas mochilas de mi espalda. El dolor físico dejó de ocupar espacio en mi mente y comencé a ocuparme de las verdaderas emociones que salían de cada encuentro, el verdadero dolor. El proceso no sólo cambió mi energía, sino la de mi hijos, la de mi familia, mi entorno. Comencé a hacerme cargo de lo que realmente sentía y dejar de buscar responsables afuera, comencé a ocuparme de mi y darme mis tiempos, mis momentos, a mirarme y reconocerme, valorarme, y tanto mas. Este proceso me ayudó a ver desde otra perspectiva el dolor.",
    name: "Virginia",
    place: "Chajarí, Entre Ríos",
    proceso: "Biodecodificación Emocional",
    palette: "peach",
  },
  {
    title: "\"Escucharme y permitirme sentir también es parte de sanar\"",
    quote:
      "La biodecodificación fue una experiencia de mucho aprendizaje, reflexión y conexión conmigo misma. Me permitió mirar hacia adentro, reconocer emociones, comprender situaciones desde otra perspectiva y darle un lugar a todo aquello que muchas veces guardamos en silencio sin intención. Que cada proceso tiene su tiempo y que no siempre necesitamos tener todas las respuestas para seguir avanzando. Hoy elijo seguir creciendo, soltar lo que ya no me hace bien y confiar en mi proceso. Gracias Lore de corazón, sos una gran persona.",
    name: "Natalia",
    place: "Ciudad Autónoma de Bs As",
    proceso: "Biodecodificación Emocional",
    palette: "bloom",
  },
];

const paletteStyles: Record<string, { bg: string; ring: string; chip: string; quote: string }> = {
  rose:  { bg: "bg-gradient-to-br from-rose/20 via-cream to-peach/20", ring: "ring-rose/30", chip: "bg-rose/20 text-earth", quote: "text-rose/60" },
  sage:  { bg: "bg-gradient-to-br from-sage/20 via-cream to-mint/25", ring: "ring-sage/30", chip: "bg-sage/25 text-earth", quote: "text-sage/70" },
  peach: { bg: "bg-gradient-to-br from-peach/25 via-cream to-rose/15", ring: "ring-peach/30", chip: "bg-peach/30 text-earth", quote: "text-clay/70" },
  bloom: { bg: "bg-gradient-to-br from-bloom/20 via-cream to-rose/15", ring: "ring-bloom/30", chip: "bg-bloom/25 text-earth", quote: "text-bloom/70" },
  mint:  { bg: "bg-gradient-to-br from-mint/25 via-cream to-sage/20", ring: "ring-mint/40", chip: "bg-mint/35 text-earth", quote: "text-sage/70" },
};


function Index() {
  const { heroData, methodologyData, sessionsData } = Route.useLoaderData();

  const exploradoraCard = sessionsData.cards.find(
    (c) => c.slug === "exploradora" || c.title.toLowerCase().includes("explora")
  );
  const exploradoraPrice = exploradoraCard?.price || "$45.000";
  const exploradoraDuration = exploradoraCard?.duration || "30 minutos";
  const exploradoraWaMessage = "Hola Lorena, quiero reservar una Sesión Exploradora de 30 minutos.";
  const exploradoraWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(exploradoraWaMessage)}`;

  const constelacionesCard = sessionsData.cards.find(
    (c) => c.slug === "constelaciones" || c.title.toLowerCase().includes("constela")
  );
  const constelacionesPrice = constelacionesCard?.price || "$85.000";
  const constelacionesDuration = constelacionesCard?.duration || "90 minutos";
  const constelacionesWaMessage = "Hola Lorena, quiero reservar una sesión individual de Constelaciones Familiares.";
  const constelacionesWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(constelacionesWaMessage)}`;

  const renderTitle = (title: string) => {
    // Allows wrapping text in *asterisks* to make it italic and bloom colored
    const parts = title.split(/\*(.*?)\*/g);
    return parts.map((part, i) => 
      i % 2 === 1 ? <span key={i} className="italic text-bloom">{part}</span> : part
    );
  };

  return (
    <div className="bg-sand">
      {/* HERO */}
      <section
        className="relative px-6 pt-12 pb-20 overflow-hidden"
        style={{
          background:
            "radial-gradient(120% 80% at 10% 0%, color-mix(in oklab, var(--mint) 35%, transparent) 0%, transparent 55%), radial-gradient(100% 70% at 100% 20%, color-mix(in oklab, var(--peach) 40%, transparent) 0%, transparent 60%), radial-gradient(90% 60% at 50% 100%, color-mix(in oklab, var(--bloom) 30%, transparent) 0%, transparent 65%), var(--sand)",
        }}
      >
        <MagicBackground />
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="order-2 md:order-1">
            <span className="eyebrow text-sage mb-6 inline-block animate-fade">
              Biodecodificación · Constelaciones · Registros
            </span>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] text-balance mb-6 animate-reveal" style={{ animationDelay: "120ms" }}>
              {renderTitle(heroData.title)}
            </h1>
            <p className="text-base md:text-lg text-earth/70 leading-relaxed mb-8 text-pretty animate-reveal max-w-lg whitespace-pre-line" style={{ animationDelay: "240ms" }}>
              {heroData.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 animate-reveal" style={{ animationDelay: "360ms" }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-earth text-sand px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-earth/90 transition-all duration-500 active:scale-95 shadow-soft"
              >
                <MessageCircle className="size-4" /> Agendar Sesión 1 a 1
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-medium tracking-wide border border-earth/15 hover:border-earth/40 hover:bg-earth/5 transition-all duration-300 active:scale-95 shadow-soft"
              >
                Ver Programas y Acompañamientos
              </a>
            </div>
            <Link
              to="/recursos"
              className="mt-6 inline-flex items-center gap-3 text-xs text-earth/70 hover:text-earth transition-colors group animate-reveal"
              style={{ animationDelay: "480ms" }}
            >
              <span className="size-8 rounded-full bg-mint/30 grid place-items-center group-hover:bg-mint/50 transition-colors">
                <Download className="size-3.5 text-earth" />
              </span>
              <span className="underline underline-offset-4 decoration-earth/20">
                {heroData.ctaText}
              </span>
            </Link>
            <div className="mt-6 flex items-center gap-3 text-xs text-earth/60">
              <span className="size-1.5 rounded-full bg-mint" />
              <span>Sesiones presenciales en La Plata y online en todo el mundo</span>
            </div>
          </div>

          <div className="order-1 md:order-2 relative animate-reveal flex justify-center">
            <img
              src={heroData.mainImage}
              alt="Lorena Calcopietro, terapeuta en biodecodificación emocional"
              width={1024}
              height={1280}
              className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-[500px] aspect-[4/5] object-cover rounded-[2.5rem] ring-1 ring-earth/10 shadow-lift"
            />
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-10 px-6 bg-beige/30 border-b border-earth/5">
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="space-y-1">
            <p className="font-serif text-2xl text-earth">+10 años</p>
            <p className="text-[11px] uppercase tracking-widest text-earth/50">Acompañando procesos</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-2xl text-earth">Online</p>
            <p className="text-[11px] uppercase tracking-widest text-earth/50">En todo el mundo</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-2xl text-earth">La Plata</p>
            <p className="text-[11px] uppercase tracking-widest text-earth/50">Presencial</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-2xl text-earth">3 en 1</p>
            <p className="text-[11px] uppercase tracking-widest text-earth/50">Registros · Bio · Constelaciones</p>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-beige/40 py-24 px-6 border-y border-earth/5">
        <blockquote className="font-serif text-3xl md:text-5xl text-center italic text-balance leading-tight max-w-3xl mx-auto text-earth">
          “Lo que no se expresa con palabras, se manifiesta en el cuerpo como síntoma.”
        </blockquote>
      </section>

      {/* QUÉ ES */}
      <section className="py-24 px-6">
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="eyebrow text-rose">Metodología</span>
            <h2 className="font-serif text-4xl md:text-5xl text-balance leading-tight">
              {renderTitle(methodologyData.title)}
            </h2>
            <p className="text-base text-earth/70 leading-relaxed text-pretty whitespace-pre-line">
              {methodologyData.description}
            </p>
            <div className="grid gap-4 pt-4">
              {methodologyData.cards.map((card, idx) => {
                const Icon = card.icon === "leaf" ? Leaf : card.icon === "heart" ? Heart : card.icon === "sun" ? Sun : Sparkles;
                const accent = idx % 2 === 0 ? "sage" : "rose";
                const iconColor = accent === "sage" ? "text-sage" : "text-rose";
                const iconBg = accent === "sage" ? "bg-sage/15" : "bg-rose/15";
                return (
                  <div key={card.id} className="bg-cream ring-1 ring-earth/5 p-6 rounded-3xl">
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`size-10 ${iconBg} rounded-full grid place-items-center`}>
                        <Icon className={`size-4 ${iconColor}`} />
                      </div>
                      <h3 className="font-serif text-xl italic">{card.title}</h3>
                    </div>
                    <p className="text-sm text-earth/60 leading-relaxed whitespace-pre-line">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="order-first md:order-last">
            <img
              src={methodologyData.image}
              alt="Metodología"
              loading="lazy"
              width={1024}
              height={768}
              className="w-full aspect-[4/5] object-cover rounded-3xl ring-1 ring-earth/5 shadow-soft"
            />
          </div>
        </div>
      </section>

      {/* NUEVA SECCIÓN SERVICIOS */}
      <section id="servicios" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#E8E2D9] border-t border-earth/5">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16">
            <span className="eyebrow text-rose">Modalidades</span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-earth mt-2 sm:mt-3 mb-3 sm:mb-4">
              ¿Cómo podemos {renderTitle("*trabajar*")} juntos?
            </h2>
            <p className="text-earth/70 text-sm sm:text-base md:text-lg text-pretty max-w-xl mx-auto">
              Elegí la opción que mejor se adapte a vos. Desde un encuentro puntual para destrabar algo urgente, hasta procesos profundos de transformación de varias semanas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 md:gap-10">
            {/* Tarjeta A: Sesión Exploradora (Etapa Inicial) */}
            <div className="bg-sand rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-5 sm:p-7 md:p-10 lg:p-12 shadow-soft flex flex-col h-full border border-earth/10 relative overflow-hidden group hover:border-earth/20 transition-colors duration-500">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-mint/20 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-mint/30 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-peach/20 rounded-full blur-2xl -ml-10 -mb-10" />
              
              <div className="relative z-10 flex-1">
                <span className="eyebrow text-sage mb-2 sm:mb-3 block text-[11px] sm:text-xs">Etapa inicial · Primer acercamiento</span>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-earth mb-2 sm:mb-3">Sesión Exploradora</h3>
                <p className="text-earth/70 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 text-pretty leading-relaxed">
                  Un espacio íntimo y accesible de 30 minutos para poner en palabras lo que estás viviendo, bajar el ritmo y dar tu primer paso con calma y claridad.
                </p>
                
                <ul className="space-y-2.5 sm:space-y-3.5 mb-5 sm:mb-8">
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-mint/20 flex items-center justify-center shrink-0 mt-0.5 text-sage">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-earth/80 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">30 minutos dedicados exclusivamente a vos para escuchar tu historia.</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-mint/20 flex items-center justify-center shrink-0 mt-0.5 text-sage">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-earth/80 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">Ordenamos el caos inicial y ponemos nombre a lo que pide ser visto.</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-mint/20 flex items-center justify-center shrink-0 mt-0.5 text-sage">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-earth/80 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">Te llevás una orientación consciente sobre el camino más adecuado para avanzar.</span>
                  </li>
                </ul>
              </div>
              
              <div className="relative z-10 flex flex-col sm:flex-row gap-2.5 sm:gap-3 mt-auto pt-4 sm:pt-6 md:pt-8 border-t border-earth/10">
                <a
                  href={exploradoraWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-earth text-sand px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full text-xs font-medium tracking-wide hover:bg-earth/90 transition-all duration-300 active:scale-95 shadow-soft"
                >
                  <MessageCircle className="size-3.5" /> Reservar Sesión Exploradora
                </a>
                <a
                  href="#por-donde-empezar"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full text-xs font-medium tracking-wide border border-earth/20 text-earth hover:border-earth/50 hover:bg-earth/5 transition-all duration-300 active:scale-95 shadow-soft"
                >
                  Ver sesión exploradora
                </a>
              </div>
            </div>

            {/* Tarjeta B: Programas */}
            <div className="bg-earth text-sand rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-5 sm:p-7 md:p-10 lg:p-12 shadow-lift flex flex-col h-full relative overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-rose/15 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-rose/25 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-sand/5 rounded-full blur-2xl -ml-10 -mb-10" />
              
              <div className="relative z-10 flex-1">
                <span className="eyebrow text-rose mb-2 sm:mb-3 block text-[11px] sm:text-xs">Procesos profundos · Transformación</span>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3">Programas y Formaciones</h3>
                <p className="text-sand/80 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 text-pretty leading-relaxed">
                  Experiencias intensivas (grupales o individuales) de varias semanas para quienes buscan una transformación de raíz, ritualizada y sostenida en el tiempo.
                </p>
                
                <ul className="space-y-2.5 sm:space-y-3.5 mb-5 sm:mb-8">
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-rose/20 flex items-center justify-center shrink-0 mt-0.5 text-rose">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-sand/90 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">Encuentros semanales recurrentes para anclar e integrar los cambios.</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-rose/20 flex items-center justify-center shrink-0 mt-0.5 text-rose">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-sand/90 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">Grupos exclusivos de mujeres, mentorías y procesos 1 a 1 de meses.</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3.5">
                    <div className="size-5 sm:size-6 rounded-full bg-rose/20 flex items-center justify-center shrink-0 mt-0.5 text-rose">
                      <CheckCircle2 className="size-3.5 sm:size-4" />
                    </div>
                    <span className="text-sand/90 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed">Material de apoyo exclusivo, ejercicios en casa y soporte continuo.</span>
                  </li>
                </ul>
              </div>
              
              <div className="relative z-10 flex flex-col sm:flex-row gap-2.5 sm:gap-3 mt-auto pt-4 sm:pt-6 md:pt-8 border-t border-sand/10">
                <a
                  href="#programas"
                  className="inline-flex items-center justify-center gap-2 bg-sand text-earth px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full text-xs font-medium tracking-wide hover:bg-white transition-all duration-300 active:scale-95 shadow-soft"
                >
                  Ver Próximas Fechas y Programas <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN DESTACADA: SESIÓN EXPLORADORA (PUERTA DE ENTRADA Y GUÍA) */}
      <section id="por-donde-empezar" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-sand border-t border-earth/5">
        {/* Fondo sutil con resplandor orgánico e imagen exploradora como tatuaje / marca de agua */}
        <div aria-hidden className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-sage/15 via-bloom/10 to-rose/10 blur-3xl rounded-full opacity-60" />
          <img
            src={exploradoraImg}
            alt=""
            className="absolute right-0 sm:right-16 md:right-28 lg:right-40 xl:right-48 top-16 sm:top-1/2 sm:-translate-y-1/2 w-48 sm:w-80 md:w-96 lg:w-[420px] max-h-[70%] sm:max-h-[85%] object-contain select-none pointer-events-none opacity-20 sm:opacity-60 lg:opacity-85 transition-opacity"
          />
        </div>

        <div className="max-w-screen-xl mx-auto relative z-10">
          <div className="max-w-3xl space-y-6 sm:space-y-8 animate-fade">
            {/* Badges superiores */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-sage/15 text-sage text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                <Compass className="size-3 sm:size-3.5 shrink-0" />
                <span>El punto de partida · Tu primer acercamiento</span>
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-earth/70 bg-cream/90 border border-earth/10 px-2.5 sm:px-3 py-1 rounded-full shadow-xs">
                {exploradoraDuration} · {exploradoraPrice}
              </span>
            </div>

            {/* Título de impacto Garamond */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-earth leading-[1.14] sm:leading-[1.08] text-balance">
              ¿No sabés por dónde empezar?{" "}
              <span className="italic text-bloom block sm:inline">Empecemos por conocernos.</span>
            </h2>

            {/* Párrafos de copywriting curado */}
            <div className="space-y-3 sm:space-y-4 text-earth/75 text-sm sm:text-base md:text-lg leading-relaxed font-light text-pretty">
              <p>
                A veces sabemos que algo nos duele, nos incomoda o se repite en nuestras vidas, pero no sabemos con exactitud por dónde empezar a mirarlo o qué tipo de ayuda buscar.
              </p>
              <p>
                La <strong className="font-medium text-earth">Sesión Exploradora</strong> es un puente de confianza y escucha: 30 minutos dedicados exclusivamente a vos para bajar el ritmo, ordenar el caos inicial y sentir si mi mirada terapéutica resuena con lo que estás necesitando hoy.
              </p>
            </div>

            {/* 3 micro-pilares diferenciadores adaptados a móvil (fila compacta en móvil, columnas en tablet/desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1 sm:pt-2">
              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-sage/15 text-sage grid place-items-center shrink-0 sm:mb-2">
                  <Sparkles className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">Claridad inicial</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Ponemos en orden lo que sentís para empezar a comprender el origen de tu malestar.
                  </p>
                </div>
              </div>

              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-bloom/15 text-bloom grid place-items-center shrink-0 sm:mb-2">
                  <Clock className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">30 min exclusivos</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Tiempo dedicado 1 a 1 para escuchar tu historia y poner palabras a lo que pide ser visto.
                  </p>
                </div>
              </div>

              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-rose/15 text-rose grid place-items-center shrink-0 sm:mb-2">
                  <Compass className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">Hoja de ruta</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Te llevás una orientación consciente sobre el camino más adecuado para tu momento.
                  </p>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={exploradoraWaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-earth text-sand px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-medium tracking-wide hover:bg-earth/90 transition-all duration-300 shadow-soft hover:shadow-lift active:scale-95 group text-center"
              >
                <MessageCircle className="size-4 group-hover:scale-110 transition-transform" />
                <span>Reservar Sesión Exploradora</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform ml-1" />
              </a>

              <Link
                to="/sesiones/$slug"
                params={{ slug: "exploradora" }}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-earth/80 hover:text-earth border border-earth/20 bg-cream/70 hover:bg-cream transition-all duration-300 shadow-soft text-center"
              >
                <span>Ver detalles completos</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN DESTACADA: CONSTELACIONES FAMILIARES */}
      <section id="sesiones" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-beige/40 border-t border-earth/5">
        {/* Fondo sutil con resplandor orgánico e imagen familia como tatuaje / marca de agua (a la derecha en móvil, a la izquierda en escritorio) */}
        <div aria-hidden className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/2 right-0 sm:right-auto sm:left-1/3 translate-x-1/4 sm:-translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-bloom/15 via-peach/10 to-sage/10 blur-3xl rounded-full opacity-60" />
          <img
            src={familiaImg}
            alt=""
            className="absolute right-0 sm:right-auto left-auto sm:left-16 md:left-32 lg:left-40 xl:left-48 top-16 sm:top-1/2 sm:-translate-y-1/2 w-48 sm:w-80 md:w-96 lg:w-[420px] max-h-[70%] sm:max-h-[85%] object-contain select-none pointer-events-none opacity-20 sm:opacity-60 lg:opacity-85 transition-opacity"
          />
        </div>

        <div className="max-w-screen-xl mx-auto relative z-10">
          <div className="max-w-3xl ml-auto space-y-6 sm:space-y-8 animate-fade">
            {/* Badges superiores */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-bloom/15 text-bloom text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                <TreeDeciduous className="size-3 sm:size-3.5 shrink-0" />
                <span>Mirada sistémica · Tu Árbol Genealógico</span>
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-earth/70 bg-cream/90 border border-earth/10 px-2.5 sm:px-3 py-1 rounded-full shadow-xs">
                {constelacionesDuration} · {constelacionesPrice}
              </span>
            </div>

            {/* Título de impacto Garamond */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-earth leading-[1.14] sm:leading-[1.08] text-balance">
              Constelaciones Familiares{" "}
              <span className="italic text-bloom block sm:inline">Sanar la raíz para liberar tu presente.</span>
            </h2>

            {/* Párrafos de copywriting curado */}
            <div className="space-y-3 sm:space-y-4 text-earth/75 text-sm sm:text-base md:text-lg leading-relaxed font-light text-pretty">
              <p>
                Nadie camina solo en la vida: somos la continuidad de un sistema familiar con sus amores, sus duelos no resueltos, sus exclusiones y sus secretos.
              </p>
              <p>
                En esta sesión individual de <strong className="font-medium text-earth">Constelaciones Familiares</strong>, configuramos tu árbol con elementos simbólicos para mirar con infinito respeto lo que fue, devolver con amor lo que no te pertenece y recuperar la fuerza de tu propio lugar en la vida.
              </p>
            </div>

            {/* 3 micro-pilares diferenciadores adaptados a móvil (fila compacta en móvil, columnas en tablet/desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1 sm:pt-2">
              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-sage/15 text-sage grid place-items-center shrink-0 sm:mb-2">
                  <TreeDeciduous className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">Desatar lealtades</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Reconocé y soltá con amor mandatos, culpas y destinos ajenos que repetías por lealtad inconsciente.
                  </p>
                </div>
              </div>

              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-bloom/15 text-bloom grid place-items-center shrink-0 sm:mb-2">
                  <Heart className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">Orden en los vínculos</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Restablecemos el orden en tu clan para que cada integrante ocupe su lugar y cese el conflicto interno.
                  </p>
                </div>
              </div>

              <div className="bg-cream/90 backdrop-blur-sm border border-earth/10 rounded-2xl p-3.5 sm:p-4 shadow-soft flex sm:flex-col items-start gap-3 sm:gap-2">
                <div className="size-9 rounded-xl bg-rose/15 text-rose grid place-items-center shrink-0 sm:mb-2">
                  <Sparkles className="size-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-earth font-semibold mb-0.5 sm:mb-1">Alivio y fuerza</h3>
                  <p className="text-xs text-earth/65 leading-relaxed">
                    Te llevás frases sanadoras, alivio corporal y la bendición de tu linaje para caminar tu propia vida.
                  </p>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={constelacionesWaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-earth text-sand px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-medium tracking-wide hover:bg-earth/90 transition-all duration-300 shadow-soft hover:shadow-lift active:scale-95 group text-center"
              >
                <MessageCircle className="size-4 group-hover:scale-110 transition-transform" />
                <span>Reservar Constelaciones Familiares</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform ml-1" />
              </a>

              <Link
                to="/sesiones/$slug"
                params={{ slug: "constelaciones" }}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-earth/80 hover:text-earth border border-earth/20 bg-cream/70 hover:bg-cream transition-all duration-300 shadow-soft text-center"
              >
                <span>Ver detalles completos</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Enlace hacia programas */}
            <div className="pt-2 text-left">
              <p className="text-xs sm:text-sm text-earth/70">
                ¿Buscás un proceso de transformación más profundo y sostenido?{" "}
                <a
                  href="#programas"
                  className="font-medium text-rose hover:text-rose/80 border-b border-rose/40 pb-0.5 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Conocé los programas <ArrowRight className="size-3.5" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS / PROGRAMAS */}
      <section id="programas" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-earth text-sand">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-6 sm:mb-10 md:mb-16 max-w-2xl">
            <span className="eyebrow text-rose">Programas</span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl mt-2 sm:mt-3 mb-2 sm:mb-4 text-balance">
              Conocé mis programas
            </h2>
            <p className="text-sand/70 text-xs sm:text-sm md:text-base max-w-xl">
              Procesos diseñados para tu evolución personal con un enfoque
              integral, humano y profesional.
            </p>
          </div>

          {/* Indicador móvil para deslizar */}
          <div className="lg:hidden flex items-center justify-start sm:justify-center mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-rose drop-shadow-[0_0_8px_rgba(212,163,158,0.95)] drop-shadow-[0_0_16px_rgba(212,163,158,0.6)] animate-pulse">
              <Sparkles className="size-3.5 text-rose" />
              <span>Deslizá para ver más programas</span>
              <ArrowRight className="size-3.5 text-rose" />
            </span>
          </div>

          <Carousel
            opts={{ align: "start", loop: false }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 sm:-ml-6 items-stretch">
              {programasList.map((p) => (
                <CarouselItem
                  key={p.title}
                  className="pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 h-auto"
                >
                  <ProgramCard
                    img={p.img}
                    alt={p.alt}
                    eyebrow={p.eyebrow}
                    title={p.title}
                    text={p.text}
                    to={p.to}
                    accent={p.accent}
                    priceLabel={p.priceLabel}
                    note={p.note}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>

            {programasList.length > 1 && (
              <div className={`flex items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-10 md:mt-12 ${programasList.length <= 3 ? "lg:hidden" : ""}`}>
                <CarouselPrevious className="static translate-y-0 size-10 sm:size-12 md:size-14 border-sand/20 bg-sand/10 hover:bg-sand hover:text-earth text-sand transition-all shadow-soft cursor-pointer" />
                <CarouselNext className="static translate-y-0 size-10 sm:size-12 md:size-14 border-sand/20 bg-sand/10 hover:bg-sand hover:text-earth text-sand transition-all shadow-soft cursor-pointer" />
              </div>
            )}
          </Carousel>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <span className="eyebrow text-sage text-[10px] sm:text-xs">Beneficios</span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl mt-2 sm:mt-3 text-balance">
              Lo que vas a vivir
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {beneficios.map((b) => (
              <div
                key={b.title}
                className="bg-cream ring-1 ring-earth/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 hover:shadow-soft transition-all duration-300 flex sm:flex-col items-start gap-3.5 sm:gap-0"
              >
                <div className="size-9 sm:size-10 bg-sage/15 rounded-xl sm:rounded-full grid place-items-center shrink-0 mt-0.5 sm:mt-0 sm:mb-5">
                  <b.icon className="size-4 text-sage" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg sm:text-xl italic mb-1 sm:mb-2 text-earth leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-earth/60 leading-relaxed">
                    {b.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRASE EMOCIONAL */}
      <section className="bg-beige/40 py-24 px-6 border-y border-earth/5">
        <p className="font-serif text-3xl md:text-4xl italic text-center text-balance max-w-3xl mx-auto leading-tight text-earth">
          El cuerpo grita lo que el alma calla. El cambio comienza cuando decidís escuchar.
        </p>
      </section>


      {/* TESTIMONIOS */}
      <TestimoniosCarrusel />


      {/* CTA FINAL */}
      <section className="py-24 px-6 bg-beige/60 border-t border-earth/10">
        <div className="max-w-screen-md mx-auto text-center bg-earth text-sand rounded-[2.5rem] px-8 py-16 md:py-20 shadow-lift">
          <span className="eyebrow text-rose">Próximo paso</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-6 text-balance">
            ¿Comenzamos tu proceso?
          </h2>
          <p className="text-sand/70 max-w-md mx-auto mb-10">
            Escribime por WhatsApp o Instagram. Conversemos sobre lo que estás
            atravesando y veamos si este es tu momento.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-sand text-earth px-8 py-4 rounded-full text-sm font-medium hover:bg-rose hover:text-earth transition-colors duration-500"
            >
              <MessageCircle className="size-4" /> Escribir por WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-medium border border-sand/30 hover:border-sand transition-colors"
            >
              <Instagram className="size-4" /> Seguir en Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProgramCard({
  img,
  alt,
  eyebrow,
  title,
  text,
  to,
  accent = "rose",
  priceLabel,
  note,
}: {
  img: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  to: string;
  accent?: string;
  priceLabel: string;
  note: string;
}) {
  const accentColor = "text-rose border-rose/40 hover:text-rose/80";
  return (
    <article className="group flex flex-col h-full gap-3.5 sm:gap-5 md:gap-6">
      <div className="overflow-hidden rounded-2xl sm:rounded-3xl ring-1 ring-sand/10">
        <img
          src={img}
          alt={alt}
          loading="lazy"
          width={1024}
          height={768}
          className="w-full aspect-[16/10] sm:aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1">
        <span className="eyebrow text-sand/50 text-[10px] sm:text-xs tracking-wider block mb-1">{eyebrow}</span>
        <h3 className="font-serif text-2xl sm:text-3xl mt-1 sm:mt-2 mb-2 sm:mb-3 leading-snug">{title}</h3>
        <p className="text-xs sm:text-sm text-sand/70 mb-3.5 sm:mb-5 max-w-md leading-relaxed">{text}</p>
        <div className="mt-auto flex flex-col gap-0.5 sm:gap-1 mb-3.5 sm:mb-5 pb-3 sm:pb-5 border-b border-sand/15 max-w-md">
          <p className="eyebrow text-sand/40 text-[10px] sm:text-xs uppercase tracking-wider">{priceLabel}</p>
          <p className="text-[11px] sm:text-xs text-sand/50">{note}</p>
        </div>
        <Link to={to} className={`inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium border-b pb-1 w-fit transition-colors active:scale-95 ${accentColor}`}>
          Ver detalles e inversión <ArrowRight className="size-3.5 sm:size-4" />
        </Link>
      </div>
    </article>
  );
}

function TestimonioCard({ t, p }: { t: any, p: any }) {
  const [expanded, setExpanded] = useState(false);
  const maxLength = 220;
  const isLong = t.quote.length > maxLength;
  
  return (
    <figure
      className={`relative h-full flex flex-col ${p.bg} ring-1 ${p.ring} rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-5 sm:p-8 md:p-14 shadow-soft`}
    >
      <span
        className={`font-serif text-[5rem] sm:text-[7rem] md:text-[8rem] leading-none ${p.quote} absolute top-1 sm:top-2 left-3 sm:left-6 select-none opacity-30 sm:opacity-40 pointer-events-none`}
        aria-hidden
      >
        “
      </span>
      <div className="relative flex flex-col h-full flex-1">
        <div className="mb-3 sm:mb-6">
          <span
            className={`inline-block ${p.chip} eyebrow rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs`}
          >
            {t.proceso}
          </span>
        </div>
        
        <h4 className="font-serif text-xl sm:text-2xl md:text-3xl text-earth mb-3 sm:mb-6 italic leading-snug">
          {t.title}
        </h4>
        
        <blockquote className="font-serif text-sm sm:text-base md:text-xl leading-relaxed text-earth/90 mb-5 sm:mb-8 flex-1">
          {expanded || !isLong ? t.quote : `${t.quote.substring(0, maxLength)}...`}
          {isLong && (
            <button 
              onClick={() => setExpanded(!expanded)} 
              className="block mt-2 sm:mt-4 cursor-pointer text-xs sm:text-sm font-sans font-medium text-earth hover:text-rose transition-colors underline underline-offset-4"
            >
              {expanded ? "Leer menos" : "Leer más"}
            </button>
          )}
        </blockquote>
        
        <figcaption className="flex items-center gap-2.5 sm:gap-3 mt-auto pt-4 sm:pt-6 border-t border-earth/10">
          <div className="size-8 sm:size-10 rounded-full bg-earth/10 grid place-items-center font-serif text-earth text-xs sm:text-sm shrink-0 font-medium">
            {t.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-earth text-xs sm:text-sm">{t.name}</p>
            <p className="eyebrow text-earth/50 text-[10px] sm:text-xs">{t.place}</p>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

function TestimoniosCarrusel() {
  const [api, setApi] = useState<CarouselApi>();

  return (
    <section className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
      {/* fondo cálido */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-rose/15 via-peach/10 to-sage/15" />
        <div className="absolute top-10 -left-20 h-72 w-72 rounded-full bg-rose/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sage/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-56 w-56 rounded-full bg-bloom/20 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-14">
          <span className="eyebrow text-rose text-[10px] sm:text-xs">Experiencias</span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl mt-2 sm:mt-3 italic text-earth text-balance">
            Voces que florecieron
          </h2>
          <p className="text-xs sm:text-sm text-earth/60 mt-2 sm:mt-3 max-w-xl mx-auto">
            Historias de quienes se animaron a mirar adentro y abrazar su proceso.
          </p>
        </div>

        <Carousel
          opts={{ align: "center", loop: true }}
          setApi={setApi}
          className="mx-auto"
        >
          <CarouselContent className="items-stretch">
            {testimonios.map((t, i) => {
              const p = paletteStyles[t.palette] ?? paletteStyles.rose;
              return (
                <CarouselItem key={i} className="basis-full md:basis-4/5 lg:basis-3/4 h-auto">
                  <TestimonioCard t={t} p={p} />
                </CarouselItem>
              );
            })}
          </CarouselContent>

          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-10 md:mt-12">
            <CarouselPrevious className="static translate-y-0 size-10 sm:size-12 md:size-14 border-earth/20 bg-cream hover:bg-white text-earth hover:text-rose transition-colors shadow-soft cursor-pointer" />
            <CarouselNext className="static translate-y-0 size-10 sm:size-12 md:size-14 border-earth/20 bg-cream hover:bg-white text-earth hover:text-rose transition-colors shadow-soft cursor-pointer" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
