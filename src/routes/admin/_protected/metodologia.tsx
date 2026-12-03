import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  getMethodologyData,
  saveMethodologyData,
  uploadFile,
  MethodologyData,
  ModalityCardData,
} from "@/lib/admin-data";
import { Save, Image as ImageIcon, Upload, List, Loader2, Layers, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/metodologia")({
  component: AdminMethodologyPage,
});

function AdminMethodologyPage() {
  const [data, setData] = useState<MethodologyData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getMethodologyData().then(setData);
  }, []);

  const handleSave = async () => {
    if (data) {
      setSaving(true);
      try {
        await saveMethodologyData(data);
        toast.success("Cambios guardados con éxito", {
          description: "Metodología y Modalidades fueron actualizadas en la web.",
        });
      } catch (err) {
        toast.error("Error al guardar los cambios");
      } finally {
        setSaving(false);
      }
    }
  };

  if (!data)
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="size-8 animate-spin text-earth/50" />
      </div>
    );

  const updateModalityCard = (
    side: "cardLeft" | "cardRight",
    patch: Partial<ModalityCardData>
  ) => {
    setData({
      ...data,
      modalities: {
        ...data.modalities,
        [side]: {
          ...data.modalities[side],
          ...patch,
        },
      },
    });
  };

  const updateModalityItem = (
    side: "cardLeft" | "cardRight",
    itemIndex: 0 | 1 | 2,
    value: string
  ) => {
    const nextItems: [string, string, string] = [...data.modalities[side].items] as [
      string,
      string,
      string,
    ];
    nextItems[itemIndex] = value;
    updateModalityCard(side, { items: nextItems });
  };

  const renderModalityCardEditor = (
    side: "cardLeft" | "cardRight",
    badgeLabel: string,
    accentClass: string
  ) => {
    const card = data.modalities[side];
    return (
      <div className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 space-y-5 flex flex-col">
        <div className="flex items-center justify-between border-b border-earth/10 pb-3">
          <span className={`eyebrow ${accentClass}`}>{badgeLabel}</span>
          <span className="text-[11px] text-earth/45">Estructura fija (3 puntos)</span>
        </div>

        <div>
          <label className="eyebrow text-earth/60 block mb-2">Etiqueta Superior (Eyebrow)</label>
          <input
            type="text"
            value={card.eyebrow}
            onChange={(e) => updateModalityCard(side, { eyebrow: e.target.value })}
            className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors"
          />
        </div>

        <div>
          <label className="eyebrow text-earth/60 block mb-2">Título de la Tarjeta</label>
          <input
            type="text"
            value={card.title}
            onChange={(e) => updateModalityCard(side, { title: e.target.value })}
            className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-base font-serif focus:outline-none focus:border-sage transition-colors"
          />
        </div>

        <div>
          <label className="eyebrow text-earth/60 block mb-2">Descripción</label>
          <textarea
            value={card.description}
            onChange={(e) => updateModalityCard(side, { description: e.target.value })}
            rows={3}
            className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
          />
        </div>

        <div className="space-y-3 pt-2 border-t border-earth/10">
          <label className="eyebrow text-earth/60 block">Puntos destacados (3 ítems fijos)</label>
          {([0, 1, 2] as const).map((idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <div className="size-6 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0 mt-2">
                <CheckCircle2 className="size-3.5" />
              </div>
              <textarea
                value={card.items[idx]}
                onChange={(e) => updateModalityItem(side, idx, e.target.value)}
                rows={2}
                className="flex-1 bg-sand/50 border border-earth/10 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-12 pb-20 animate-fade">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Metodología y Modalidades</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Editá los textos, la imagen y las tarjetas fijas de "¿Qué es la biodecodificación?" y "¿Cómo podemos trabajar juntos?".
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

      {/* BLOQUE 1: ¿QUÉ ES LA BIODECODIFICACIÓN? */}
      <div className="space-y-6">
        <div className="border-b border-earth/10 pb-3">
          <span className="eyebrow text-rose">Sección 1</span>
          <h2 className="font-serif text-2xl md:text-3xl text-earth mt-1">
            ¿Qué es la biodecodificación?
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Textos Principales */}
            <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8">
              <h3 className="font-serif text-xl text-earth mb-6 flex items-center gap-2">
                <List className="size-5 text-sage" /> Textos Principales
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Título Principal</label>
                  <textarea
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                    rows={2}
                    className="w-full bg-sand/50 border border-earth/10 rounded-2xl px-4 py-3 text-lg font-serif focus:outline-none focus:border-sage transition-colors resize-none"
                  />
                  <p className="text-xs text-earth/50 mt-1.5">
                    Tip: escribí entre asteriscos (ej. <span className="font-mono text-earth/70">*biodecodificación*</span>) para destacar en cursiva y color.
                  </p>
                </div>
                <div>
                  <label className="eyebrow text-earth/60 block mb-2">Descripción General</label>
                  <textarea
                    value={data.description}
                    onChange={(e) => setData({ ...data, description: e.target.value })}
                    rows={4}
                    className="w-full bg-sand/50 border border-earth/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
                  />
                </div>
              </div>
            </section>

            {/* 2 Tarjetas Fijas */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-earth flex items-center gap-2">
                  <List className="size-5 text-bloom" /> Tarjetas Principales (2 fijas)
                </h3>
                <span className="text-xs text-earth/50">Solo edición para preservar el diseño</span>
              </div>

              <div className="grid gap-5">
                {data.cards.slice(0, 2).map((card, index) => (
                  <div key={card.id} className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-earth/5 pb-2">
                      <span className="eyebrow text-earth/50">Tarjeta {index + 1}</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 items-end">
                      <div>
                        <label className="eyebrow text-earth/60 block mb-2">Ícono</label>
                        <select
                          value={card.icon}
                          onChange={(e) => {
                            const newCards = [...data.cards];
                            newCards[index] = { ...newCards[index], icon: e.target.value };
                            setData({ ...data, cards: newCards });
                          }}
                          className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-sage transition-colors cursor-pointer"
                        >
                          <option value="leaf">Hoja (Leaf)</option>
                          <option value="heart">Corazón (Heart)</option>
                          <option value="sun">Sol (Sun)</option>
                          <option value="sparkles">Destellos (Sparkles)</option>
                        </select>
                      </div>
                      <div>
                        <label className="eyebrow text-earth/60 block mb-2">Título</label>
                        <input
                          type="text"
                          value={card.title}
                          onChange={(e) => {
                            const newCards = [...data.cards];
                            newCards[index] = { ...newCards[index], title: e.target.value };
                            setData({ ...data, cards: newCards });
                          }}
                          className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-sage transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="eyebrow text-earth/60 block mb-2">Descripción</label>
                      <textarea
                        value={card.description}
                        onChange={(e) => {
                          const newCards = [...data.cards];
                          newCards[index] = { ...newCards[index], description: e.target.value };
                          setData({ ...data, cards: newCards });
                        }}
                        rows={2}
                        className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Imagen */}
          <div className="space-y-6">
            <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8">
              <h3 className="font-serif text-xl text-earth mb-6 flex items-center gap-2">
                <ImageIcon className="size-5 text-rose" /> Imagen de Sección
              </h3>

              <div className="space-y-4">
                <label className="eyebrow text-earth/60 block">Fotografía Metodología</label>
                <div className="relative group overflow-hidden rounded-2xl ring-1 ring-earth/10 aspect-[4/5] bg-sand">
                  {data.image ? (
                    <img src={data.image} alt="Metodología" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-earth/30">
                      <ImageIcon className="size-12" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-earth/40 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex items-center justify-center">
                    <label className="cursor-pointer bg-cream text-earth px-4 py-2 rounded-full text-sm font-medium shadow-soft flex items-center gap-2 hover:bg-sand transition-colors">
                      <Upload className="size-4" /> Cambiar
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            toast.loading("Subiendo imagen...", { id: "upload-meth" });
                            try {
                              const url = await uploadFile(file, "images");
                              setData({ ...data, image: url });
                              toast.success("Imagen subida", { id: "upload-meth" });
                            } catch (err) {
                              toast.error("Error al subir la imagen", { id: "upload-meth" });
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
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
                        toast.loading("Subiendo imagen...", { id: "upload-meth" });
                        try {
                          const url = await uploadFile(file, "images");
                          setData({ ...data, image: url });
                          toast.success("Imagen subida", { id: "upload-meth" });
                        } catch (err) {
                          toast.error("Error al subir la imagen", { id: "upload-meth" });
                        }
                      }
                    }}
                  />
                </label>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* BLOQUE 2: ¿CÓMO PODEMOS TRABAJAR JUNTOS? (MODALIDADES) */}
      <div className="space-y-6 pt-4">
        <div className="border-b border-earth/10 pb-3">
          <span className="eyebrow text-sage">Sección 2 · Modalidades</span>
          <h2 className="font-serif text-2xl md:text-3xl text-earth mt-1">
            ¿Cómo podemos trabajar juntos?
          </h2>
          <p className="text-earth/60 text-sm mt-1">
            Editá el encabezado y las 2 tarjetas fijas que comparan el primer acercamiento con los procesos profundos.
          </p>
        </div>

        {/* Encabezado de Modalidades */}
        <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8">
          <h3 className="font-serif text-xl text-earth mb-6 flex items-center gap-2">
            <Layers className="size-5 text-rose" /> Encabezado de Modalidades
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="eyebrow text-earth/60 block mb-2">Etiqueta Superior</label>
              <input
                type="text"
                value={data.modalities.eyebrow}
                onChange={(e) =>
                  setData({
                    ...data,
                    modalities: { ...data.modalities, eyebrow: e.target.value },
                  })
                }
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors"
              />
            </div>
            <div>
              <label className="eyebrow text-earth/60 block mb-2">Título Principal</label>
              <input
                type="text"
                value={data.modalities.title}
                onChange={(e) =>
                  setData({
                    ...data,
                    modalities: { ...data.modalities, title: e.target.value },
                  })
                }
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-base font-serif focus:outline-none focus:border-sage transition-colors"
              />
              <p className="text-xs text-earth/50 mt-1">
                Usá <span className="font-mono text-earth/70">*trabajar*</span> para cursiva y color.
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="eyebrow text-earth/60 block mb-2">Descripción</label>
              <textarea
                value={data.modalities.description}
                onChange={(e) =>
                  setData({
                    ...data,
                    modalities: { ...data.modalities, description: e.target.value },
                  })
                }
                rows={2}
                className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
              />
            </div>
          </div>
        </section>

        {/* 2 Tarjetas Fijas de Modalidades */}
        <div className="grid lg:grid-cols-2 gap-6">
          {renderModalityCardEditor("cardLeft", "Tarjeta Izquierda (Clara)", "text-sage")}
          {renderModalityCardEditor("cardRight", "Tarjeta Derecha (Oscura)", "text-rose")}
        </div>
      </div>

      {/* Botón guardar inferior para comodidad */}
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
