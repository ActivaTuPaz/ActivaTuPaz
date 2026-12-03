import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import { useContact } from "@/hooks/use-contact";
import { getSessionsData, defaultSessionsData, getProgramsData, defaultProgramsData } from "@/lib/admin-data";

const utilityLinks = [
  { to: "/entrevista-previa", label: "Entrevista" },
  { to: "/recursos", label: "Recursos" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { whatsappUrl } = useContact();

  const { data: sessionsData = defaultSessionsData } = useQuery({
    queryKey: ["sessions-data"],
    queryFn: getSessionsData,
    placeholderData: defaultSessionsData,
    staleTime: 5 * 60 * 1000,
  });

  const { data: programsData = defaultProgramsData } = useQuery({
    queryKey: ["programs-data"],
    queryFn: getProgramsData,
    placeholderData: defaultProgramsData,
    staleTime: 5 * 60 * 1000,
  });

  const programLinks = [
    { to: "/desde-la-raiz" as const, label: programsData.desdeLaRaiz.name },
    { to: "/mujer-re-nace" as const, label: programsData.mujerReNace.name },
    { to: "/mentoria-maestras" as const, label: programsData.mentoriaMaestras.name },
    { to: "/dar-y-recibir" as const, label: programsData.darYRecibir.name },
  ];

  const sessionLinks = [
    { to: "/sesiones/$slug" as const, params: { slug: "exploradora" }, label: sessionsData.exploradora.title },
    { to: "/sesiones/$slug" as const, params: { slug: "constelaciones" }, label: sessionsData.constelaciones.title },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-sand/90 backdrop-blur-md border-b border-earth/5">
      <div className="px-6 py-4 flex items-center justify-between max-w-screen-xl mx-auto w-full relative gap-4">
        
        {/* Lado Izquierdo: Logo */}
        <div className="flex-1 flex justify-start min-w-0">
          <Link
            to="/"
            className="font-serif text-lg sm:text-xl tracking-tight uppercase text-earth truncate"
          >
            Lorena Calcopietro
          </Link>
        </div>

        {/* Centro: Utilidades / Links (Desktop) */}
        <nav className="hidden xl:flex flex-none justify-center gap-8 text-[11px] uppercase tracking-[0.15em] text-earth/60 font-medium items-center">
          
          <Link
            to="/"
            activeProps={{ className: "text-earth" }}
            className="hover:text-rose transition-colors duration-300"
          >
            Inicio
          </Link>

          {/* Dropdown Sesiones */}
          <div className="relative group py-4 -my-4">
            <button className="flex items-center gap-1 group-hover:text-rose transition-colors duration-300 uppercase">
              Sesiones 1 a 1 <ChevronDown className="size-3 group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-sand/95 backdrop-blur-xl border border-earth/10 rounded-2xl p-2 flex flex-col min-w-[230px] shadow-soft">
                <Link
                  to="/"
                  hash="sesiones"
                  className="px-4 py-2 hover:text-rose transition-colors text-[10px] uppercase tracking-[0.15em] whitespace-nowrap text-left text-earth/50 border-b border-earth/10 font-semibold"
                >
                  Ver todas las sesiones
                </Link>
                {sessionLinks.map((s) => (
                  <Link
                    key={s.label}
                    to={s.to}
                    params={s.params}
                    activeProps={{ className: "text-rose font-semibold" }}
                    className="px-4 py-2.5 hover:text-rose transition-colors text-[10px] uppercase tracking-[0.15em] whitespace-nowrap text-left text-earth/70"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Dropdown Programas */}
          <div className="relative group py-4 -my-4">
            <button className="flex items-center gap-1 group-hover:text-rose transition-colors duration-300 uppercase">
              Programas <ChevronDown className="size-3 group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-sand/95 backdrop-blur-xl border border-earth/10 rounded-2xl p-2 flex flex-col min-w-[220px] shadow-soft">
                {programLinks.map(p => (
                  <Link
                    key={p.label}
                    to={p.to}
                    activeProps={{ className: "text-rose font-semibold" }}
                    className="px-4 py-2.5 hover:text-rose transition-colors text-[10px] uppercase tracking-[0.15em] whitespace-nowrap text-left text-earth/70"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Dropdown Utilidades */}
          <div className="relative group py-4 -my-4">
            <button className="flex items-center gap-1 group-hover:text-rose transition-colors duration-300 uppercase">
              Utilidades <ChevronDown className="size-3 group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-sand/95 backdrop-blur-xl border border-earth/10 rounded-2xl p-2 flex flex-col min-w-[180px] shadow-soft">
                {utilityLinks.map(u => (
                  <Link
                    key={u.label}
                    to={u.to}
                    activeProps={{ className: "text-rose font-semibold" }}
                    activeOptions={{ exact: true }}
                    className="px-4 py-2.5 hover:text-rose transition-colors text-[10px] uppercase tracking-[0.15em] whitespace-nowrap text-left text-earth/70"
                  >
                    {u.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            to="/sobre-mi"
            activeProps={{ className: "text-earth" }}
            className="hover:text-rose transition-colors duration-300"
          >
            Sobre Mí
          </Link>

          <Link
            to="/contacto"
            activeProps={{ className: "text-earth" }}
            className="hover:text-rose transition-colors duration-300"
          >
            Contacto
          </Link>
        </nav>

        {/* Lado Derecho: Botón Reservar y Menú Móvil */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-earth text-sand px-6 py-2.5 rounded-full text-xs font-medium tracking-wide hover:bg-earth/90 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="size-3.5" /> Agendar Consulta
          </a>

          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden size-9 grid place-items-center text-earth shrink-0 bg-earth/5 rounded-full"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {open && (
        <nav className="xl:hidden border-t border-earth/5 bg-sand animate-fade max-h-[calc(100vh-80px)] overflow-y-auto">
          <ul className="flex flex-col px-6 py-8 gap-4">
            <li>
              <Link
                to="/"
                activeProps={{ className: "text-earth" }}
                className="block font-serif text-2xl text-earth/80 hover:text-rose transition-colors"
              >
                Inicio
              </Link>
            </li>

            <li className="pt-4 border-t border-earth/5">
              <Link
                to="/"
                hash="sesiones"
                activeProps={{ className: "text-earth" }}
                activeOptions={{ exact: true, includeHash: true }}
                className="block font-serif text-2xl text-earth/80 hover:text-rose transition-colors mb-3"
              >
                Sesiones 1 a 1
              </Link>
              <ul className="flex flex-col gap-3 pl-4 border-l-2 border-earth/10">
                {sessionLinks.map((s) => (
                  <li key={s.label}>
                    <Link
                      to={s.to}
                      params={s.params}
                      activeProps={{ className: "text-earth font-semibold" }}
                      className="block text-xs text-earth/70 hover:text-rose transition-colors uppercase tracking-widest"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            
            <li className="pt-4 border-t border-earth/5">
              <span className="block font-serif text-2xl text-earth/80 mb-4">Programas</span>
              <ul className="flex flex-col gap-4 pl-4 border-l-2 border-earth/10">
                {programLinks.map((p) => (
                  <li key={p.label}>
                    <Link
                      to={p.to}
                      activeProps={{ className: "text-earth font-semibold" }}
                      className="block text-sm text-earth/70 hover:text-rose transition-colors uppercase tracking-widest"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="pt-4 border-t border-earth/5">
              <span className="block font-serif text-2xl text-earth/80 mb-4">Utilidades</span>
              <ul className="flex flex-col gap-4 pl-4 border-l-2 border-earth/10">
                {utilityLinks.map((u) => (
                  <li key={u.label}>
                    <Link
                      to={u.to}
                      activeProps={{ className: "text-earth font-semibold" }}
                      className="block text-sm text-earth/70 hover:text-rose transition-colors uppercase tracking-widest"
                    >
                      {u.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="pt-4 border-t border-earth/5 flex flex-col gap-4">
              <Link
                to="/sobre-mi"
                activeProps={{ className: "text-earth" }}
                className="block font-serif text-2xl text-earth/80 hover:text-rose transition-colors"
              >
                Sobre Mí
              </Link>
              <Link
                to="/contacto"
                activeProps={{ className: "text-earth" }}
                className="block font-serif text-2xl text-earth/80 hover:text-rose transition-colors"
              >
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}