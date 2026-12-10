import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getProgramsData,
  saveProgramsData,
  ProgramsData,
  ProgramData,
  ProgramProcessStep,
  defaultProgramsData,
} from "@/lib/admin-data";
import {
  Save,
  List,
  Loader2,
  ExternalLink,
  Tag,
  DollarSign,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/programas")({
  component: AdminProgramsPage,
});

type ProgramKey = keyof ProgramsData;

const PROGRAM_META: { key: ProgramKey; route: string }[] = [
  { key: "desdeLaRaiz", route: "/desde-la-raiz" },
  { key: "mujerReNace", route: "/mujer-re-nace" },
  { key: "mentoriaMaestras", route: "/mentoria-maestras" },
  { key: "darYRecibir", route: "/dar-y-recibir" },
];

function AdminProgramsPage() {
  const queryClient = useQueryClient();
  const [data, setData] = useState<ProgramsData | null>(null);
  const [activeKey, setActiveKey] = useState<ProgramKey>("desdeLaRaiz");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProgramsData().then(setData);
  }, []);

  const handleSave = async () => {
    if (!data) return;
    const rawSteps = data.desdeLaRaiz.processSteps || [];
    const nonEmptySteps = rawSteps.filter((s) => s.title.trim() || s.description.trim());
    const cleanedData: ProgramsData = {
      ...data,
      desdeLaRaiz: {
        ...data.desdeLaRaiz,
        processSteps: (nonEmptySteps.length > 0 ? nonEmptySteps : rawSteps).slice(0, 4),
      },
    };
    setSaving(true);
    try {
      await saveProgramsData(cleanedData);
      setData(cleanedData);
      await queryClient.invalidateQueries({ queryKey: ["programs-data"] });
      toast.success("Cambios guardados con éxito", {
        description: "Los nombres, textos, proceso e inversiones de tus programas se actualizaron en toda la web.",
      });
    } catch (err) {
      toast.error("Error al guardar los programas");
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

  const prog = data[activeKey];
  const activeRoute = PROGRAM_META.find((m) => m.key === activeKey)?.route || "/";

  const updateProg = (patch: Partial<ProgramData>) => {
    setData({
      ...data,
      [activeKey]: {
        ...prog,
        ...patch,
      },
    });
  };

  return (
    <div className="space-y-8 pb-20 animate-fade">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Programas</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Editá el nombre, la presentación en el inicio y los detalles de inversión de tus 4 programas.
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

      {/* Selector de Programa (4 pestañas fijas) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-cream p-2 rounded-2xl ring-1 ring-earth/10">
        {PROGRAM_META.map(({ key, route }) => {
          const item = data[key];
          const isActive = activeKey === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveKey(key)}
              className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl transition-all cursor-pointer text-left ${
                isActive ? "bg-earth text-sand shadow-soft" : "hover:bg-earth/5 text-earth"
              }`}
            >
              <div className="min-w-0">
                <p className="font-serif text-base leading-tight truncate">{item.name}</p>
                <p className={`text-xs mt-0.5 truncate ${isActive ? "text-sand/70" : "text-earth/55"}`}>
                  {item.price}
                </p>
              </div>
              <a
                href={route}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Ver página del programa"
                className={`p-1.5 rounded-lg shrink-0 transition-colors ${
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

      {/* BLOQUE 1: IDENTIDAD GLOBAL Y TARJETA DE INICIO */}
      <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-earth/10 pb-4">
          <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
            <Tag className="size-5 text-bloom" /> Nombre y Tarjeta en el Inicio
          </h2>
          <a
            href={activeRoute}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sage hover:underline"
          >
            Ver página pública ({activeRoute}) <ExternalLink className="size-3.5" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Nombre del Programa</label>
            <input
              type="text"
              value={prog.name}
              onChange={(e) => updateProg({ name: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-xl font-serif focus:outline-none focus:border-sage transition-colors"
            />
            <p className="text-xs text-earth/55 mt-1.5">
              Se actualiza automáticamente en el <strong>Menú Principal</strong>, <strong>Footer</strong>,{" "}
              <strong>Carrusel del Inicio</strong>, <strong>Página del Programa</strong> y{" "}
              <strong>Formulario de Entrevista Previa</strong>.
            </p>
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Etiqueta Superior (Eyebrow)</label>
            <input
              type="text"
              value={prog.cardEyebrow}
              onChange={(e) => updateProg({ cardEyebrow: e.target.value })}
              placeholder="ej: Acompañamiento individual"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Subtítulo de Encuentros (en Inicio)</label>
            <input
              type="text"
              value={prog.cardPriceLabel}
              onChange={(e) => updateProg({ cardPriceLabel: e.target.value })}
              placeholder="ej: 4 encuentros · 2 meses"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="eyebrow text-earth/60 block mb-2">Resumen Breve (Tarjeta en el Inicio)</label>
            <textarea
              value={prog.cardSummary}
              onChange={(e) => updateProg({ cardSummary: e.target.value })}
              rows={2}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
            />
          </div>
        </div>
      </section>

      {/* BLOQUE 2 (solo Desde el Origen / desdeLaRaiz): PROCESO — CÓMO TRABAJAMOS JUNTAS */}
      {activeKey === "desdeLaRaiz" && (() => {
        const steps: ProgramProcessStep[] =
          prog.processSteps && prog.processSteps.length > 0
            ? prog.processSteps
            : defaultProgramsData.desdeLaRaiz.processSteps || [];
        const canAdd = steps.length < 4;
        const canRemove = steps.length > 1;

        const handleAddStep = () => {
          if (!canAdd) return;
          updateProg({
            processSteps: [
              ...steps,
              {
                id: Date.now().toString(),
                title: "",
                description: "",
              },
            ],
          });
        };

        const handleRemoveStep = (id: string) => {
          if (!canRemove) return;
          updateProg({
            processSteps: steps.filter((s) => s.id !== id),
          });
        };

        const handleMoveStep = (index: number, direction: -1 | 1) => {
          const target = index + direction;
          if (target < 0 || target >= steps.length) return;
          const next = [...steps];
          const [moved] = next.splice(index, 1);
          next.splice(target, 0, moved);
          updateProg({ processSteps: next });
        };

        const handleUpdateStep = (
          index: number,
          field: "title" | "description",
          value: string
        ) => {
          const next = [...steps];
          next[index] = { ...next[index], [field]: value };
          updateProg({ processSteps: next });
        };

        return (
          <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-earth/10 pb-4">
              <div>
                <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
                  <Layers className="size-5 text-rose" /> Proceso — "Cómo trabajamos juntas"
                </h2>
                <p className="text-xs text-earth/55 mt-1">
                  El número (01, 02...) se asigna automáticamente. Máximo 4 tarjetas; si cargás menos, la web las centra solas.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-earth/60 bg-sand px-3 py-1.5 rounded-full ring-1 ring-earth/10">
                  {steps.length} / 4 tarjetas
                </span>
                <button
                  type="button"
                  onClick={handleAddStep}
                  disabled={!canAdd}
                  title={canAdd ? "Agregar tarjeta de proceso" : "Máximo 4 tarjetas"}
                  className="inline-flex items-center gap-1.5 bg-earth text-sand px-4 py-2 rounded-full text-xs font-medium hover:bg-earth/90 transition-colors shadow-soft cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="size-3.5" /> Agregar tarjeta
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {steps.map((step, index) => {
                const autoNumber = String(index + 1).padStart(2, "0");
                return (
                  <div
                    key={step.id}
                    className="bg-sand/50 ring-1 ring-earth/10 rounded-2xl p-5 space-y-4 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-earth/10 pb-2.5">
                      <span className="font-serif italic text-rose text-xl leading-none">
                        {autoNumber}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveStep(index, -1)}
                          disabled={index === 0}
                          title="Mover antes"
                          className="p-1.5 rounded-lg text-earth/50 hover:text-earth hover:bg-earth/5 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ArrowUp className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveStep(index, 1)}
                          disabled={index === steps.length - 1}
                          title="Mover después"
                          className="p-1.5 rounded-lg text-earth/50 hover:text-earth hover:bg-earth/5 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ArrowDown className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveStep(step.id)}
                          disabled={!canRemove}
                          title={canRemove ? "Eliminar tarjeta" : "Debe quedar al menos 1 tarjeta"}
                          className="p-1.5 rounded-lg text-earth/45 hover:text-rose hover:bg-rose/10 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer ml-1"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="eyebrow text-earth/60 block mb-1.5">Título</label>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => handleUpdateStep(index, "title", e.target.value)}
                        placeholder="ej: Sesión de escucha"
                        className="w-full bg-cream border border-earth/10 rounded-xl px-3.5 py-2 text-sm font-serif focus:outline-none focus:border-sage transition-colors"
                      />
                    </div>

                    <div className="flex-1">
                      <label className="eyebrow text-earth/60 block mb-1.5">Texto debajo</label>
                      <textarea
                        value={step.description}
                        onChange={(e) => handleUpdateStep(index, "description", e.target.value)}
                        rows={3}
                        placeholder="Descripción breve de este paso del proceso..."
                        className="w-full bg-cream border border-earth/10 rounded-xl px-3.5 py-2 text-xs leading-relaxed focus:outline-none focus:border-sage transition-colors resize-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* BLOQUE 2: INVERSIÓN Y DETALLES */}
      <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-earth/10 pb-4">
          <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
            <DollarSign className="size-5 text-sage" /> Inversión y Detalles: {prog.name}
          </h2>
        </div>

        <div className="space-y-5">
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Título de la Sección Inversión</label>
            <input
              type="text"
              value={prog.title}
              onChange={(e) => updateProg({ title: e.target.value })}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-lg font-serif focus:outline-none focus:border-sage transition-colors"
            />
            <p className="text-xs text-earth/50 mt-1">
              Tip: usá asteriscos (ej. <span className="font-mono text-earth/70">*acompañar*</span>) para destacar en cursiva.
            </p>
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Subtítulo / Descripción</label>
            <textarea
              value={prog.description}
              onChange={(e) => updateProg({ description: e.target.value })}
              rows={2}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-earth/10">
          <div className="flex items-center justify-between">
            <label className="eyebrow text-earth/60 flex items-center gap-2">
              <List className="size-4 text-sage" /> Características ({prog.features.length} etiquetas fijas)
            </label>
            <span className="text-xs text-earth/45">Edición directa sin alterar el diseño</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {prog.features.map((feat, index) => (
              <div
                key={feat.id}
                className="flex flex-col gap-2 bg-sand/50 p-3.5 rounded-2xl ring-1 ring-earth/5"
              >
                <select
                  value={feat.icon}
                  onChange={(e) => {
                    const next = [...prog.features];
                    next[index] = { ...next[index], icon: e.target.value };
                    updateProg({ features: next });
                  }}
                  className="bg-cream border border-earth/10 rounded-lg px-2.5 py-2 text-xs focus:outline-none focus:border-sage cursor-pointer"
                >
                  <option value="calendar">Calendario</option>
                  <option value="clock">Reloj</option>
                  <option value="sparkles">Destellos</option>
                  <option value="leaf">Hoja</option>
                  <option value="heart">Corazón</option>
                </select>
                <input
                  type="text"
                  value={feat.text}
                  onChange={(e) => {
                    const next = [...prog.features];
                    next[index] = { ...next[index], text: e.target.value };
                    updateProg({ features: next });
                  }}
                  placeholder="ej: 4 encuentros"
                  className="bg-cream border border-earth/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sage"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-earth/10">
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Precio Total</label>
            <input
              type="text"
              value={prog.price}
              onChange={(e) => updateProg({ price: e.target.value })}
              placeholder="ej: $320.000"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-lg font-serif focus:outline-none focus:border-sage transition-colors"
            />
          </div>
          <div>
            <label className="eyebrow text-earth/60 block mb-2">Nota de pago (opcional)</label>
            <input
              type="text"
              value={prog.note}
              onChange={(e) => updateProg({ note: e.target.value })}
              placeholder="ej: consultá por la opción de abonar en 2 cuotas"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>
        </div>
      </section>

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
