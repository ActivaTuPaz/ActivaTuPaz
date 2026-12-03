import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getSessionsData,
  saveSessionsData,
  uploadFile,
  SessionsData,
  ManagedSessionData,
} from "@/lib/admin-data";
import {
  Save,
  Loader2,
  Compass,
  TreeDeciduous,
  ChevronDown,
  ChevronUp,
  Upload,
  Image as ImageIcon,
  DollarSign,
  LayoutTemplate,
  FileText,
  Sparkles,
  ListChecks,
  HelpCircle,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/sesiones")({
  component: AdminSessionsPage,
});

type SessionKey = keyof SessionsData;

function CollapsibleBlock({
  title,
  subtitle,
  icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="bg-cream ring-1 ring-earth/10 rounded-3xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 md:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-earth/[0.03] transition-colors cursor-pointer"
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-0.5 shrink-0">{icon}</div>
          <div className="min-w-0">
            <h3 className="font-serif text-xl text-earth leading-snug">{title}</h3>
            <p className="text-xs text-earth/55 mt-0.5">{subtitle}</p>
          </div>
        </div>
        <div className="size-8 rounded-full bg-sand flex items-center justify-center shrink-0 text-earth/60">
          {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
        </div>
      </button>
      {open && (
        <div className="px-6 md:px-8 pb-7 pt-2 border-t border-earth/10 space-y-6 animate-fade">
          {children}
        </div>
      )}
    </section>
  );
}

function AdminSessionsPage() {
  const queryClient = useQueryClient();
  const [data, setData] = useState<SessionsData | null>(null);
  const [activeTab, setActiveTab] = useState<SessionKey>("exploradora");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSessionsData().then(setData);
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      await saveSessionsData(data);
      await queryClient.invalidateQueries({ queryKey: ["sessions-data"] });
      toast.success("Cambios guardados con éxito", {
        description: "Las sesiones individuales se actualizaron en el inicio, menú y fichas de detalle.",
      });
    } catch (err) {
      toast.error("Error al guardar las sesiones");
    } finally {
      setSaving(false);
    }
  };

  if (!data) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="size-8 animate-spin text-earth/50" />
      </div>
    );
  }

  const current = data[activeTab];

  const updateCurrent = (patch: Partial<ManagedSessionData>) => {
    setData({
      ...data,
      [activeTab]: {
        ...current,
        ...patch,
      },
    });
  };

  const updateLanding = (patch: Partial<ManagedSessionData["landing"]>) => {
    updateCurrent({
      landing: {
        ...current.landing,
        ...patch,
      },
    });
  };

  const updatePillar = (idx: 0 | 1 | 2, field: "title" | "description", value: string) => {
    const nextPillars = [...current.landing.pillars] as ManagedSessionData["landing"]["pillars"];
    nextPillars[idx] = { ...nextPillars[idx], [field]: value };
    updateLanding({ pillars: nextPillars });
  };

  const updateStringArray = (
    field: "fullDesc" | "paraQuien" | "queIncluye",
    idx: number,
    value: string
  ) => {
    const next = [...current[field]];
    next[idx] = value;
    updateCurrent({ [field]: next });
  };

  return (
    <div className="space-y-8 pb-20 animate-fade">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Sesiones Individuales</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Administrá los precios, horarios, textos del inicio y fichas de detalle de tus 2 sesiones individuales.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-sage text-sand px-6 py-3 rounded-full text-sm font-medium hover:bg-sage/90 transition-colors shadow-soft cursor-pointer disabled:opacity-50 shrink-0"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {saving ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>

      {/* Selector de Sesión (2 pestañas fijas) */}
      <div className="grid sm:grid-cols-2 gap-3 bg-cream p-2 rounded-2xl ring-1 ring-earth/10">
        {(
          [
            { key: "exploradora" as const, icon: Compass, accent: "text-sage bg-sage/15" },
            { key: "constelaciones" as const, icon: TreeDeciduous, accent: "text-bloom bg-bloom/15" },
          ] as const
        ).map(({ key, icon: Icon, accent }) => {
          const item = data[key];
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl transition-all cursor-pointer text-left ${
                isActive
                  ? "bg-earth text-sand shadow-soft"
                  : "hover:bg-earth/5 text-earth"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`size-9 rounded-xl grid place-items-center shrink-0 ${
                    isActive ? "bg-sand/15 text-sand" : accent
                  }`}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-lg leading-tight truncate">{item.title}</p>
                  <p className={`text-xs truncate ${isActive ? "text-sand/70" : "text-earth/55"}`}>
                    {item.duration} · {item.price}
                  </p>
                </div>
              </div>
              <a
                href={`/sesiones/${item.slug}`}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Abrir ficha pública en nueva pestaña"
                className={`p-2 rounded-lg transition-colors shrink-0 ${
                  isActive
                    ? "text-sand/70 hover:text-sand hover:bg-sand/10"
                    : "text-earth/45 hover:text-earth hover:bg-earth/5"
                }`}
              >
                <ExternalLink className="size-3.5" />
              </a>
            </button>
          );
        })}
      </div>

      {/* BLOQUE PRINCIPAL SIEMPRE VISIBLE: DATOS CLAVE, PRECIOS Y HORARIOS */}
      <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-earth/10 pb-4">
          <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
            <DollarSign className="size-5 text-sage" /> Datos Clave, Precios y Horarios
          </h2>
          <span className="text-xs text-earth/50">
            Se sincroniza en Inicio, Menú Principal, Ficha y Entrevista
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Nombre de la Sesión</label>
            <input
              type="text"
              value={current.title}
              onChange={(e) => updateCurrent({ title: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-base font-serif focus:outline-none focus:border-sage transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Etiqueta Destacada (Badge)</label>
            <input
              type="text"
              value={current.badge}
              onChange={(e) => updateCurrent({ badge: e.target.value })}
              placeholder="ej: Ideal para comenzar"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Sub-etiqueta (Eyebrow)</label>
            <input
              type="text"
              value={current.eyebrow}
              onChange={(e) => updateCurrent({ eyebrow: e.target.value })}
              placeholder="ej: Primer acercamiento · 30 minutos"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Duración</label>
            <input
              type="text"
              value={current.duration}
              onChange={(e) => updateCurrent({ duration: e.target.value })}
              placeholder="ej: 30 minutos"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Modalidad</label>
            <input
              type="text"
              value={current.modality}
              onChange={(e) => updateCurrent({ modality: e.target.value })}
              placeholder="ej: Online (videollamada) o Presencial en La Plata"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Días y Horarios</label>
            <input
              type="text"
              value={current.schedule}
              onChange={(e) => updateCurrent({ schedule: e.target.value })}
              placeholder="ej: Horarios flexibles de lunes a viernes"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Medios de Pago</label>
            <input
              type="text"
              value={current.paymentInfo}
              onChange={(e) => updateCurrent({ paymentInfo: e.target.value })}
              placeholder="ej: Pago por transferencia (Pesos AR) o PayPal"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>
        </div>

        {/* Caja de Precio y Promo */}
        <div className="bg-sand/40 rounded-2xl p-5 ring-1 ring-earth/10 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="eyebrow text-earth/70">Inversión / Precio</span>
            <label className="inline-flex items-center gap-2.5 text-sm text-earth cursor-pointer select-none">
              <input
                type="checkbox"
                checked={current.hasPromo}
                onChange={(e) => updateCurrent({ hasPromo: e.target.checked })}
                className="size-4 accent-sage rounded cursor-pointer"
              />
              Activar precio promocional (tachado)
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="eyebrow text-earth/60 block mb-2">Precio Actual</label>
              <input
                type="text"
                value={current.price}
                onChange={(e) => updateCurrent({ price: e.target.value })}
                placeholder="ej: $45.000"
                className="w-full bg-cream border border-earth/10 rounded-xl px-4 py-2.5 text-lg font-serif font-medium focus:outline-none focus:border-sage transition-colors"
              />
            </div>
            {current.hasPromo && (
              <div>
                <label className="eyebrow text-earth/60 block mb-2">Precio Anterior (Tachado)</label>
                <input
                  type="text"
                  value={current.oldPrice}
                  onChange={(e) => updateCurrent({ oldPrice: e.target.value })}
                  placeholder="ej: $60.000"
                  className="w-full bg-cream border border-earth/10 rounded-xl px-4 py-2.5 text-lg font-serif focus:outline-none focus:border-sage transition-colors"
                />
              </div>
            )}
          </div>
        </div>

        {/* Mensaje WhatsApp */}
        <div>
          <label className="eyebrow text-earth/60 block mb-2">Mensaje precargado de WhatsApp</label>
          <input
            type="text"
            value={current.whatsappMessage}
            onChange={(e) => updateCurrent({ whatsappMessage: e.target.value })}
            className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
          />
        </div>
      </section>

      {/* BLOQUE A: SECCIÓN EN EL INICIO (LANDING) */}
      <CollapsibleBlock
        title="Sección en el Inicio (Landing Principal)"
        subtitle="Textos y los 3 recuadros destacados que aparecen en la página principal."
        icon={<LayoutTemplate className="size-5 text-bloom" />}
        defaultOpen
      >
        <div className="grid sm:grid-cols-2 gap-5 pt-3">
          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Etiqueta Superior (Pill)</label>
            <input
              type="text"
              value={current.landing.badge}
              onChange={(e) => updateLanding({ badge: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Título (parte normal)</label>
            <input
              type="text"
              value={current.landing.titlePrefix}
              onChange={(e) => updateLanding({ titlePrefix: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-base font-serif focus:outline-none focus:border-sage"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Título (parte destacada en cursiva)</label>
            <input
              type="text"
              value={current.landing.titleHighlight}
              onChange={(e) => updateLanding({ titleHighlight: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-base font-serif italic focus:outline-none focus:border-sage"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Párrafo 1</label>
            <textarea
              value={current.landing.paragraph1}
              onChange={(e) => updateLanding({ paragraph1: e.target.value })}
              rows={2}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Párrafo 2</label>
            <textarea
              value={current.landing.paragraph2}
              onChange={(e) => updateLanding({ paragraph2: e.target.value })}
              rows={3}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-earth/10">
          <span className="eyebrow text-earth/60 block">3 Recuadros destacados (fijos)</span>
          <div className="grid md:grid-cols-3 gap-4">
            {([0, 1, 2] as const).map((idx) => (
              <div key={idx} className="bg-sand/40 border border-earth/10 rounded-2xl p-4 space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-earth/45">
                  Recuadro {idx + 1}
                </span>
                <input
                  type="text"
                  value={current.landing.pillars[idx].title}
                  onChange={(e) => updatePillar(idx, "title", e.target.value)}
                  placeholder="Título"
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-sm font-serif focus:outline-none focus:border-sage"
                />
                <textarea
                  value={current.landing.pillars[idx].description}
                  onChange={(e) => updatePillar(idx, "description", e.target.value)}
                  rows={3}
                  placeholder="Descripción"
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sage resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      </CollapsibleBlock>

      {/* BLOQUE B: PÁGINA DE DETALLE — PRESENTACIÓN E IMAGEN */}
      <CollapsibleBlock
        title='Página de Detalle — Presentación e Imagen'
        subtitle='Bajada principal, párrafos, frase destacada y fotografía de "Ver detalles completos".'
        icon={<FileText className="size-5 text-sage" />}
      >
        <div className="grid lg:grid-cols-3 gap-6 pt-3">
          <div className="lg:col-span-2 space-y-4">
            <div>
              <label className="eyebrow text-earth/60 block mb-2">Bajada principal (Tagline)</label>
              <textarea
                value={current.tagline}
                onChange={(e) => updateCurrent({ tagline: e.target.value })}
                rows={2}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
              />
            </div>
            <div>
              <label className="eyebrow text-earth/60 block mb-2">
                Resumen breve (tarjeta de recomendación)
              </label>
              <textarea
                value={current.shortDesc}
                onChange={(e) => updateCurrent({ shortDesc: e.target.value })}
                rows={2}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
              />
            </div>
            <div>
              <label className="eyebrow text-earth/60 block mb-2">Frase destacada (Cita)</label>
              <input
                type="text"
                value={current.phrasesQuote}
                onChange={(e) => updateCurrent({ phrasesQuote: e.target.value })}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm italic font-serif focus:outline-none focus:border-sage"
              />
            </div>
            <div className="space-y-3 pt-2 border-t border-earth/10">
              <span className="eyebrow text-earth/60 block">
                Párrafos descriptivos ({current.fullDesc.length} fijos)
              </span>
              {current.fullDesc.map((p, idx) => (
                <textarea
                  key={idx}
                  value={p}
                  onChange={(e) => updateStringArray("fullDesc", idx, e.target.value)}
                  rows={3}
                  className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="eyebrow text-earth/60 block">Fotografía de la Ficha</label>
            <div className="relative overflow-hidden rounded-2xl ring-1 ring-earth/10 aspect-[4/5] bg-sand">
              {current.image ? (
                <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-earth/30">
                  <ImageIcon className="size-10" />
                </div>
              )}
            </div>
            <label className="w-full cursor-pointer bg-sand/70 hover:bg-sand text-earth border border-earth/10 px-4 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors">
              <Upload className="size-3.5" /> Subir nueva foto
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    toast.loading("Subiendo imagen...", { id: "upload-session-img" });
                    try {
                      const url = await uploadFile(file, "images");
                      updateCurrent({ image: url });
                      toast.success("Imagen subida", { id: "upload-session-img" });
                    } catch {
                      toast.error("Error al subir la imagen", { id: "upload-session-img" });
                    }
                  }
                }}
              />
            </label>
          </div>
        </div>
      </CollapsibleBlock>

      {/* BLOQUE C: PARA QUIÉN Y BENEFICIOS */}
      <CollapsibleBlock
        title='¿Esta sesión es para vos? y Qué te llevás'
        subtitle={`${current.paraQuien.length} situaciones y ${current.beneficios.length} beneficios fijos de la página de detalle.`}
        icon={<Sparkles className="size-5 text-rose" />}
      >
        <div className="space-y-3 pt-3">
          <span className="eyebrow text-earth/60 block">
            ¿Esta sesión es para vos? ({current.paraQuien.length} ítems fijos)
          </span>
          <div className="grid sm:grid-cols-2 gap-3">
            {current.paraQuien.map((item, idx) => (
              <textarea
                key={idx}
                value={item}
                onChange={(e) => updateStringArray("paraQuien", idx, e.target.value)}
                rows={3}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-none"
              />
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-earth/10">
          <span className="eyebrow text-earth/60 block">
            Qué te llevás de la sesión ({current.beneficios.length} tarjetas fijas)
          </span>
          <div className="grid md:grid-cols-3 gap-4">
            {current.beneficios.map((ben, idx) => (
              <div key={idx} className="bg-sand/40 border border-earth/10 rounded-2xl p-4 space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-earth/45">
                  Beneficio {idx + 1}
                </span>
                <input
                  type="text"
                  value={ben.title}
                  onChange={(e) => {
                    const next = [...current.beneficios];
                    next[idx] = { ...next[idx], title: e.target.value };
                    updateCurrent({ beneficios: next });
                  }}
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-sm font-serif focus:outline-none focus:border-sage"
                />
                <textarea
                  value={ben.description}
                  onChange={(e) => {
                    const next = [...current.beneficios];
                    next[idx] = { ...next[idx], description: e.target.value };
                    updateCurrent({ beneficios: next });
                  }}
                  rows={3}
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sage resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      </CollapsibleBlock>

      {/* BLOQUE D: EL RECORRIDO Y QUÉ INCLUYE */}
      <CollapsibleBlock
        title='El recorrido (Paso a paso) y Qué incluye'
        subtitle={`${current.pasos.length} pasos del recorrido y ${current.queIncluye.length} puntos de qué incluye.`}
        icon={<ListChecks className="size-5 text-sage" />}
      >
        <div className="space-y-3 pt-3">
          <span className="eyebrow text-earth/60 block">
            El recorrido ({current.pasos.length} pasos fijos)
          </span>
          <div className="grid sm:grid-cols-2 gap-4">
            {current.pasos.map((paso, idx) => (
              <div key={idx} className="bg-sand/40 border border-earth/10 rounded-2xl p-4 space-y-3">
                <span className="font-serif italic text-lg text-sage block">Paso {paso.numero}</span>
                <input
                  type="text"
                  value={paso.titulo}
                  onChange={(e) => {
                    const next = [...current.pasos];
                    next[idx] = { ...next[idx], titulo: e.target.value };
                    updateCurrent({ pasos: next });
                  }}
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-sm font-serif focus:outline-none focus:border-sage"
                />
                <textarea
                  value={paso.descripcion}
                  onChange={(e) => {
                    const next = [...current.pasos];
                    next[idx] = { ...next[idx], descripcion: e.target.value };
                    updateCurrent({ pasos: next });
                  }}
                  rows={2}
                  className="w-full bg-cream border border-earth/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sage resize-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-earth/10">
          <span className="eyebrow text-earth/60 block">
            Qué incluye tu sesión ({current.queIncluye.length} ítems fijos)
          </span>
          <div className="space-y-2.5">
            {current.queIncluye.map((inc, idx) => (
              <input
                key={idx}
                type="text"
                value={inc}
                onChange={(e) => updateStringArray("queIncluye", idx, e.target.value)}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage"
              />
            ))}
          </div>
        </div>
      </CollapsibleBlock>

      {/* BLOQUE E: PREGUNTAS FRECUENTES DE ESTA SESIÓN */}
      <CollapsibleBlock
        title="Preguntas Frecuentes de esta sesión"
        subtitle={`${current.faqs.length} preguntas específicas que aparecen dentro de esta ficha.`}
        icon={<HelpCircle className="size-5 text-bloom" />}
      >
        <div className="space-y-4 pt-3">
          {current.faqs.map((faq, idx) => (
            <div key={idx} className="bg-sand/40 border border-earth/10 rounded-2xl p-4 space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-earth/45">
                Pregunta {idx + 1}
              </span>
              <input
                type="text"
                value={faq.pregunta}
                onChange={(e) => {
                  const next = [...current.faqs];
                  next[idx] = { ...next[idx], pregunta: e.target.value };
                  updateCurrent({ faqs: next });
                }}
                className="w-full bg-cream border border-earth/10 rounded-xl px-3.5 py-2 text-sm font-medium focus:outline-none focus:border-sage"
              />
              <textarea
                value={faq.respuesta}
                onChange={(e) => {
                  const next = [...current.faqs];
                  next[idx] = { ...next[idx], respuesta: e.target.value };
                  updateCurrent({ faqs: next });
                }}
                rows={3}
                className="w-full bg-cream border border-earth/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-sage resize-none"
              />
            </div>
          ))}
        </div>
      </CollapsibleBlock>

      {/* Botón guardar inferior */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-sage text-sand px-6 py-3 rounded-full text-sm font-medium hover:bg-sage/90 transition-colors shadow-soft cursor-pointer disabled:opacity-50"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {saving ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>
    </div>
  );
}
