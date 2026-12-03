import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getFaqsData, saveFaqsData, FaqsData } from "@/lib/admin-data";
import { Save, Plus, Trash2, HelpCircle, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/preguntas-frecuentes")({
  component: AdminFaqsPage,
});

function AdminFaqsPage() {
  const queryClient = useQueryClient();
  const [data, setData] = useState<FaqsData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getFaqsData().then(setData);
  }, []);

  const handleSave = async () => {
    if (!data) return;
    const cleaned = {
      items: data.items.filter((i) => i.pregunta.trim() || i.respuesta.trim()),
    };
    setSaving(true);
    try {
      await saveFaqsData(cleaned);
      setData(cleaned);
      await queryClient.invalidateQueries({ queryKey: ["faqs-data"] });
      toast.success("Cambios guardados con éxito", {
        description: "Las preguntas frecuentes de la web fueron actualizadas.",
      });
    } catch {
      toast.error("Error al guardar las preguntas frecuentes");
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
          pregunta: "",
          respuesta: "",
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
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Preguntas Frecuentes</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Editá, agregá, eliminá o reordená las preguntas frecuentes de la tarjeta flotante de tu web.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 bg-earth text-sand px-5 py-3 rounded-full text-sm font-medium hover:bg-earth/90 transition-colors shadow-soft cursor-pointer"
          >
            <Plus className="size-4" /> Nueva Pregunta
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

      {/* Lista de FAQs */}
      {data.items.length === 0 ? (
        <div className="text-center py-16 bg-cream ring-1 ring-earth/10 rounded-3xl space-y-3">
          <HelpCircle className="size-10 text-earth/30 mx-auto" />
          <p className="text-earth/55 text-sm">No hay preguntas frecuentes cargadas.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 bg-earth text-sand px-4 py-2 rounded-full text-xs font-medium hover:bg-earth/90 transition-colors cursor-pointer"
          >
            <Plus className="size-3.5" /> Agregar la primera
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {data.items.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 space-y-4 transition-all"
            >
              <div className="flex items-center justify-between gap-2 border-b border-earth/10 pb-3">
                <span className="eyebrow text-sage flex items-center gap-2">
                  <HelpCircle className="size-3.5" /> Pregunta {index + 1}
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
                    onClick={() => handleDelete(faq.id)}
                    title="Eliminar pregunta"
                    className="p-2 rounded-lg text-earth/45 hover:text-rose hover:bg-rose/10 transition-colors cursor-pointer ml-1"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="eyebrow text-earth/60 block mb-2">Pregunta</label>
                <input
                  type="text"
                  value={faq.pregunta}
                  placeholder="ej: ¿Cómo se abona la sesión?"
                  onChange={(e) => {
                    const next = [...data.items];
                    next[index] = { ...next[index], pregunta: e.target.value };
                    setData({ items: next });
                  }}
                  className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-sage transition-colors"
                />
              </div>

              <div>
                <label className="eyebrow text-earth/60 block mb-2">Respuesta</label>
                <textarea
                  value={faq.respuesta}
                  placeholder="Escribí una respuesta clara y cálida..."
                  rows={3}
                  onChange={(e) => {
                    const next = [...data.items];
                    next[index] = { ...next[index], respuesta: e.target.value };
                    setData({ items: next });
                  }}
                  className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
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
