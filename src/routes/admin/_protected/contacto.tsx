import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getContactData,
  saveContactData,
  buildWhatsappUrl,
  ContactSettingsData,
} from "@/lib/admin-data";
import { Save, Loader2, MessageCircle, Instagram, Mail, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/_protected/contacto")({
  component: AdminContactoPage,
});

function AdminContactoPage() {
  const queryClient = useQueryClient();
  const [data, setData] = useState<ContactSettingsData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getContactData().then(setData);
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      await saveContactData(data);
      await queryClient.invalidateQueries({ queryKey: ["contact-data"] });
      toast.success("Datos de contacto actualizados", {
        description: "WhatsApp, Instagram y Email ya se reflejan en todos los botones del sitio.",
      });
    } catch {
      toast.error("Error al guardar los datos de contacto");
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

  const previewWaUrl = buildWhatsappUrl(data.whatsappNumber, data.whatsappMessage);

  return (
    <div className="space-y-8 pb-20 animate-fade">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-earth">Datos de Contacto</h1>
          <p className="text-earth/60 mt-2 text-sm">
            Actualizá tu número de WhatsApp, Instagram y correo electrónico en un solo lugar para toda la web.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-sage text-sand px-6 py-3 rounded-full text-sm font-medium hover:bg-sage/90 transition-colors shadow-soft cursor-pointer disabled:opacity-50 shrink-0"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {saving ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* WhatsApp */}
        <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-earth/10 pb-4">
            <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
              <MessageCircle className="size-5 text-sage" /> WhatsApp
            </h2>
            <a
              href={previewWaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-sage hover:underline"
            >
              Probar enlace <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">
              Número de WhatsApp (con código de país, sin + ni espacios)
            </label>
            <input
              type="text"
              value={data.whatsappNumber}
              onChange={(e) => setData({ ...data, whatsappNumber: e.target.value })}
              placeholder="ej: 5492216492754"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-base font-mono focus:outline-none focus:border-sage transition-colors"
            />
            <p className="text-xs text-earth/50 mt-1.5">
              Para Argentina: <span className="font-mono">549</span> + código de área sin 0 + número sin 15.
            </p>
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">
              Mensaje general precargado
            </label>
            <textarea
              value={data.whatsappMessage}
              onChange={(e) => setData({ ...data, whatsappMessage: e.target.value })}
              rows={3}
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors resize-none"
            />
          </div>
        </section>

        {/* Instagram + Email */}
        <section className="bg-cream ring-1 ring-earth/10 rounded-3xl p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-earth/10 pb-4">
            <h2 className="font-serif text-2xl text-earth flex items-center gap-2">
              <Instagram className="size-5 text-rose" /> Instagram y Correo
            </h2>
            <a
              href={data.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-rose hover:underline"
            >
              Abrir perfil <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">Usuario visible de Instagram</label>
            <input
              type="text"
              value={data.instagramHandle}
              onChange={(e) => {
                const handle = e.target.value;
                const cleanHandle = handle.replace(/^@+/, "").trim();
                setData({
                  ...data,
                  instagramHandle: handle,
                  instagramUrl: cleanHandle
                    ? `https://www.instagram.com/${cleanHandle}`
                    : data.instagramUrl,
                });
              }}
              placeholder="ej: @lorenacalcopietro.bio"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div>
            <label className="eyebrow text-earth/60 block mb-2">URL de Instagram</label>
            <input
              type="url"
              value={data.instagramUrl}
              onChange={(e) => setData({ ...data, instagramUrl: e.target.value })}
              placeholder="https://www.instagram.com/lorenacalcopietro.bio"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>

          <div className="pt-2 border-t border-earth/10">
            <label className="eyebrow text-earth/60 mb-2 flex items-center gap-1.5">
              <Mail className="size-3.5 text-sage" /> Correo Electrónico
            </label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              placeholder="ej: Lorenacalcopietro@gmail.com"
              className="w-full bg-sand/50 border border-earth/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sage transition-colors"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
