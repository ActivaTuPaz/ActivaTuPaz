import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getTestimonialsData,
  saveTestimonialsData,
  TestimonialsData,
  TestimonialPalette,
} from "@/lib/admin-data";
import { Save, Plus, Trash2, MessageSquareQuote, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/experiencias")({
  component: AdminExperienciasPage,
});

const PALETTE_OPTIONS: { value: TestimonialPalette; label: string; dot: string }[] = [
  { value: "rose", label: "Rosa empolvado", dot: "bg-rose" },
  { value: "sage", label: "Salvia", dot: "bg-sage" },
  { value: "peach", label: "Durazno", dot: "bg-peach" },
  { value: "bloom", label: "Flor (Bloom)", dot: "bg-bloom" },
  { value: "mint", label: "Menta", dot: "bg-mint" },
];

function AdminExperienciasPage() {
  const queryClient = useQueryClient();
  const [data, setData] = useState<TestimonialsData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getTestimonialsData().then(setData);
  }, []);

  const handleSave = async () => {
    if (!data) return;
    const cleaned: TestimonialsData = {
      items: data.items.filter((t) => t.quote.trim() || t.title.trim() || t.name.trim()),
    };
    setSaving(true);
    try {
      await saveTestimonialsData(cleaned);
      setData(cleaned);
      await queryClient.invalidateQueries({ queryKey: ["testimonials-data"] });
      toast.success("Experiencias guardadas con éxito", {
        description: "El carrusel de testimonios en el inicio fue actualizado.",
      });
    } catch {
      toast.error("Error al guardar las experiencias");
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = () => {
    if (!data) return;
    setData({
      items: [
        {
          id: Date.now().toString(),
          title: '"Una frase destacada del testimonio"',
          quote: "",
          name: "",
          place: "",
          proceso: "Biodecodificación Emocional",
          palette: "rose",
        },
        ...data.items,
      ],
    });
  };

  const handleDelete = (id: string) => {
    if (!data) return;
    setData({
      items: data.items.filter((item) => item.id !== id),
    });
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    if (!data) return;
    const target = index + direction;
    if (target < 0 || target >= data.items.length) return;
    const next = [...data.items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setData({ items: next });
  };

  if (!data) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="size-8 animate-spin text-earth/50" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20 animate-fade">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Experiencias</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Agregá, editá, reordená o eliminá los testimonios que aparecen en el carrusel del inicio.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 bg-earth text-sand px-5 py-3 rounded-full text-sm font-medium hover:bg-earth/90 transition-colors shadow-soft cursor-pointer"
          >
            <Plus className="size-4" /> Nueva Experiencia
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-sage text-sand px-6 py-3 rounded-full text-sm font-medium hover:bg-sage/90 transition-colors shadow-soft cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            {saving ? "Guardando..." : "Guardar Cambios"}
          </button>
        </div>
      </div>

      {/* Lista de testimonios */}
      {data.items.length === 0 ? (
        <div className="text-center py-16 bg-cream ring-1 ring-earth/10 rounded-3xl space-y-3">
          <MessageSquareQuote className="size-10 text-earth/30 mx-auto" />
          <p className="text-earth/55 text-sm">No hay experiencias cargadas.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 bg-earth text-sand px-4 py-2 rounded-full text-xs font-medium hover:bg-earth/90 transition-colors cursor-pointer"
          >
            <Plus className="size-3.5" /> Agregar la primera
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 space-y-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-earth/10 pb-3">
                <span className="eyebrow text-rose flex items-center gap-2">
                  <MessageSquareQuote className="size-4" /> Experiencia {index + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0}
                    title="Subir"
                    className="p-2 rounded-lg text-earth/50 hover:text-earth hover:bg-earth/5 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ArrowUp className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === data.items.length - 1}
                    title="Bajar"
                    className="p-2 rounded-lg text-earth/50 hover:text-earth hover:bg-earth/5 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ArrowDown className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    title="Eliminar experiencia"
                    className="p-2 rounded-lg text-earth/45 hover:text-rose hover:bg-rose/10 transition-colors cursor-pointer ml-1"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Nombre</label>
                  <input
                    type="text"
                    value={item.name}
                    placeholder="ej: Daiana"
                    onChange={(e) => {
                      const next = [...data.items];
                      next[index] = { ...next[index], name: e.target.value };
                      setData({ items: next });
                    }}
                    className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Ciudad / Provincia</label>
                  <input
                    type="text"
                    value={item.place}
                    placeholder="ej: La Plata, Buenos Aires"
                    onChange={(e) => {
                      const next = [...data.items];
                      next[index] = { ...next[index], place: e.target.value };
                      setData({ items: next });
                    }}
                    className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Proceso / Etiqueta</label>
                  <input
                    type="text"
                    value={item.proceso}
                    placeholder="ej: Biodecodificación + Constelaciones"
                    onChange={(e) => {
                      const next = [...data.items];
                      next[index] = { ...next[index], proceso: e.target.value };
                      setData({ items: next });
                    }}
                    className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Color de la Tarjeta</label>
                  <select
                    value={item.palette}
                    onChange={(e) => {
                      const next = [...data.items];
                      next[index] = {
                        ...next[index],
                        palette: e.target.value as TestimonialPalette,
                      };
                      setData({ items: next });
                    }}
                    className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage cursor-pointer"
                  >
                    {PALETTE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="eyebrow text-earth/60 block mb-2">Frase Destacada (Titular)</label>
                <input
                  type="text"
                  value={item.title}
                  placeholder='ej: "Cada encuentro fue un antes y un después"'
                  onChange={(e) => {
                    const next = [...data.items];
                    next[index] = { ...next[index], title: e.target.value };
                    setData({ items: next });
                  }}
                  className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-base font-serif italic focus:outline-none focus:border-sage"
                />
              </div>

              <div>
                <label className="eyebrow text-earth/60 block mb-2">Testimonio Completo</label>
                <textarea
                  value={item.quote}
                  rows={4}
                  placeholder="Escribí el mensaje de la persona..."
                  onChange={(e) => {
                    const next = [...data.items];
                    next[index] = { ...next[index], quote: e.target.value };
                    setData({ items: next });
                  }}
                  className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage resize-y"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Botón guardar inferior */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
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
