import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, FileText, Headphones, Heart, MessageCircle, Sparkles, TreeDeciduous } from "lucide-react";
import { getHeroData } from "@/lib/admin-data";
import { useContact } from "@/hooks/use-contact";
import lorenaReal from "@/assets/lorena-real.jpg";

export const Route = createFileRoute("/recursos")({
  loader: async () => {
    const heroData = await getHeroData();
    return { heroData };
  },
  head: () => ({
    meta: [
      { title: "Recursos Gratuitos — Lorena Calcopietro | Biodecodificación" },
      { name: "description", content: "Descargá meditaciones guiadas y guías prácticas gratuitas para empezar a conectar con tu ser y ordenar tu historia familiar." },
      { property: "og:title", content: "Recursos Gratuitos | Lorena Calcopietro" },
      { property: "og:description", content: "Meditaciones guiadas y guías en PDF listas para descargar sin registro." },
      { property: "og:url", content: "/recursos" },
      { property: "og:image", content: lorenaReal },
    ],
    links: [{ rel: "canonical", href: "/recursos" }],
  }),
  component: RecursosPage,
});

function RecursosPage() {
  const { heroData } = Route.useLoaderData();
  const { whatsappUrl } = useContact();

  return (
    <div className="bg-sand min-h-screen">
      {/* HERO DE RECURSOS */}
      <section
        className="pt-16 pb-20 px-6 text-center relative overflow-hidden"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, color-mix(in oklab, var(--mint) 25%, transparent) 0%, transparent 60%), radial-gradient(70% 50% at 80% 100%, color-mix(in oklab, var(--peach) 25%, transparent) 0%, transparent 60%), var(--sand)",
        }}
      >
        <div className="max-w-screen-xl mx-auto">
          <span className="eyebrow text-sage mb-6 inline-block animate-fade">
            Regalos para vos · 100% gratuitos
          </span>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-balance mb-6 animate-reveal">
            Recursos <span className="italic text-bloom">gratuitos</span> para empezar tu camino
          </h1>
          <p className="text-base md:text-lg text-earth/70 leading-relaxed max-w-2xl mx-auto text-pretty animate-reveal" style={{ animationDelay: "120ms" }}>
            Descargá estas prácticas, ceremonias íntimas y guías que preparé con amor. Son un primer paso accesible para escuchar tu cuerpo, ordenar tu historia y abrirte a algo nuevo con calma y claridad.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-earth/60 animate-reveal" style={{ animationDelay: "240ms" }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 border border-earth/10">
              <FileText className="size-3.5 text-sage" />
              Descarga directa en PDF
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 border border-earth/10">
              <Sparkles className="size-3.5 text-bloom" />
              Sin registro ni correos
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 border border-earth/10">
              <Heart className="size-3.5 text-rose" />
              Acceso libre e inmediato
            </span>
          </div>
        </div>
      </section>

      {/* GRILLA DE RECURSOS */}
      <section className="py-16 px-6 pb-24">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {heroData.resources.map((r, index) => {
              const accent = index % 3 === 0 ? "sage" : index % 3 === 1 ? "rose" : "bloom";
              const accentBg =
                accent === "sage"
                  ? "bg-sage/15 text-sage"
                  : accent === "rose"
                  ? "bg-rose/15 text-rose"
                  : "bg-bloom/15 text-bloom";

              const catLower = r.category.toLowerCase();
              const Icon = catLower.includes("meditaci")
                ? Headphones
                : catLower.includes("gu") || catLower.includes("árbol")
                ? TreeDeciduous
                : FileText;

              return (
                <article
                  key={r.id}
                  className="group flex flex-col bg-cream ring-1 ring-earth/10 rounded-3xl p-8 hover:shadow-lift hover:-translate-y-1 transition-all duration-500 shadow-soft relative overflow-hidden"
                >
                  <div className={`size-12 rounded-2xl grid place-items-center mb-6 ${accentBg} shadow-xs`}>
                    <Icon className="size-5" />
                  </div>
                  <span className="eyebrow text-earth/50 mb-2">{r.category}</span>
                  <h2 className="font-serif text-2xl text-earth mb-3 leading-tight">{r.title}</h2>
                  <p className="text-sm text-earth/65 leading-relaxed mb-8 flex-1">{r.description}</p>

                  <a
                    href={r.fileUrl}
                    download
                    className="inline-flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-earth border-t border-earth/10 pt-5 mt-auto group-hover:text-rose transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="size-4" />
                      Descargar PDF gratis
                    </span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </article>
              );
            })}
          </div>

          {/* BANNER CTA INFERIOR */}
          <div className="mt-20 bg-beige/40 border border-earth/10 rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-soft">
            <span className="eyebrow text-sage mb-3 block">¿Sentís que es momento de dar el próximo paso?</span>
            <h3 className="font-serif text-3xl sm:text-4xl text-earth mb-4">
              Empecemos por conocernos
            </h3>
            <p className="text-earth/70 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
              La Sesión Exploradora es un espacio íntimo de 30 minutos para poner palabras a lo que estás viviendo y ordenar tu punto de partida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/sesiones/$slug"
                params={{ slug: "exploradora" }}
                className="inline-flex items-center justify-center gap-2 bg-earth text-sand px-7 py-3.5 rounded-full text-xs font-medium tracking-wide hover:bg-earth/90 transition-all duration-300 shadow-soft active:scale-95"
              >
                <span>Conocé la Sesión Exploradora</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs font-medium tracking-wide border border-earth/20 text-earth hover:border-earth/40 hover:bg-earth/5 transition-all duration-300"
              >
                <MessageCircle className="size-3.5" />
                <span>Escribime por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
