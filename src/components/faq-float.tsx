import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, X } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";

export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    pregunta: "¿Funciona la sesión online igual que la presencial?",
    respuesta:
      "Sí, totalmente. El acompañamiento online es igual de profundo, empático y transformador. La presencia y la resonancia emocional no dependen del formato físico. Acompaño a consultantes de toda Argentina y diversos países por videollamada con total calidez.",
  },
  {
    pregunta: "¿En cuánto tiempo se sienten los cambios?",
    respuesta:
      "Cada proceso es único. La gran mayoría de los consultantes siente alivio, mayor claridad y una nueva comprensión de su situación desde el primer encuentro. Luego, los programas o ejercicios de anclaje permiten que esa transformación se asiente en tu vida cotidiana.",
  },
  {
    pregunta: "¿Cuál es la diferencia entre la Sesión Exploradora y una sesión profunda?",
    respuesta:
      "La Sesión Exploradora (30 min) es un primer puente de confianza para poner en palabras lo que estás viviendo, ordenar el motivo de consulta y orientarte con calma. Las sesiones profundas (como Constelaciones de 90 min) abordan de lleno el árbol genealógico y desatan nudos o lealtades específicas.",
  },
  {
    pregunta: "¿Qué pasa si no puedo continuar con un programa?",
    respuesta:
      "Podemos conversarlo en cualquier momento. Si sentís que no es tu momento o necesitás una pausa, ajustamos la frecuencia o detenemos el proceso con total comprensión y respeto hacia tu ritmo.",
  },
  {
    pregunta: "¿Cómo sé si este proceso es para mí?",
    respuesta:
      "Si sentís que hay un síntoma físico, un patrón recurrente o un bloqueo vincular que te incomoda y querés mirarlo con amor y sin juicio, este espacio es para vos. La Sesión Exploradora es la puerta ideal para sentir si mi mirada terapéutica resuena con lo que estás necesitando.",
  },
];

export function FaqFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Cerrar al hacer clic fuera del card y del botón
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        cardRef.current &&
        !cardRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <>
      {/* Solapa / Botón flotante abajo a la izquierda */}
      <div className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40">
        <button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Abrir preguntas frecuentes"
          className="group flex items-center gap-2 sm:gap-2.5 bg-sand/95 backdrop-blur-md border border-earth/20 hover:border-earth/40 text-earth px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full shadow-lift hover:shadow-2xl transition-all duration-300 active:scale-95 text-xs font-medium cursor-pointer"
        >
          <div className="size-6 rounded-full bg-sage/20 text-sage flex items-center justify-center shrink-0 group-hover:bg-sage/30 transition-colors">
            <HelpCircle className="size-3.5" />
          </div>
          <span className="tracking-wide font-medium">Preguntas frecuentes</span>
          <ChevronUp
            className={`size-3.5 text-earth/60 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Tarjeta desplegable flotante */}
      <div
        ref={cardRef}
        aria-hidden={!isOpen}
        className={`fixed bottom-20 left-4 sm:left-6 z-40 bg-cream/98 backdrop-blur-xl border border-earth/15 rounded-3xl shadow-2xl w-[calc(100vw-2rem)] sm:w-[440px] max-h-[75vh] sm:max-h-[580px] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-left ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Cabecera de la tarjeta */}
        <div className="p-5 sm:p-6 border-b border-earth/10 flex items-start justify-between bg-sand/70">
          <div>
            <span className="eyebrow text-sage mb-1 block">Sacate las dudas</span>
            <h3 className="font-serif text-2xl text-earth leading-tight">Preguntas frecuentes</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar preguntas frecuentes"
            className="size-8 rounded-full bg-earth/5 hover:bg-earth/10 text-earth flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-2"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Lista de preguntas con acordeón interactivo */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5 flex-1 divide-y divide-earth/5">
          {GENERAL_FAQS.map((faq, idx) => {
            const isItemOpen = openIndex === idx;
            return (
              <div key={idx} className={idx > 0 ? "pt-2.5" : ""}>
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between text-left py-2 gap-3 text-xs sm:text-sm font-medium text-earth hover:text-rose transition-colors cursor-pointer group"
                >
                  <span className="leading-snug">{faq.pregunta}</span>
                  <ChevronDown
                    className={`size-4 text-earth/50 shrink-0 transition-transform duration-300 group-hover:text-rose ${
                      isItemOpen ? "rotate-180 text-rose" : ""
                    }`}
                  />
                </button>
                {isItemOpen && (
                  <div className="pb-3 pt-1 text-xs sm:text-sm text-earth/75 leading-relaxed font-light animate-fade">
                    <p>{faq.respuesta}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pie de la tarjeta */}
        <div className="p-3.5 sm:p-4 border-t border-earth/10 bg-sand/80 flex items-center justify-between gap-3 text-xs">
          <span className="text-earth/65">¿Tenés otra duda?</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-earth hover:text-rose font-medium border-b border-earth/20 hover:border-rose/50 pb-0.5 transition-colors"
          >
            <MessageCircle className="size-3.5 text-[#25D366]" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
