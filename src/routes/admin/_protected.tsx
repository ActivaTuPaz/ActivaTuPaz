import { useState, useEffect } from "react";
import { createFileRoute, redirect, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { isAuthenticated, logout, subscribeToAuth } from "@/lib/auth";
import { LayoutDashboard, LogOut, FileText, Inbox, Menu, X, ExternalLink, HelpCircle, MessageSquareQuote, Phone, Loader2 } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/admin/_protected")({
  head: () => ({
    meta: [
      { title: "Panel de Control — Lorena Calcopietro" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: () => {
    if (typeof window !== "undefined" && !isAuthenticated()) {
      throw redirect({
        to: "/admin/login",
      });
    }
  },
  component: AdminLayout,
});

const adminNavItems = [
  { to: "/admin", label: "Hero Section", icon: LayoutDashboard, exact: true },
  { to: "/admin/metodologia", label: "Metodología", icon: FileText, exact: false },
  { to: "/admin/sesiones", label: "Sesiones Indiv.", icon: FileText, exact: false },
  { to: "/admin/programas", label: "Programas", icon: FileText, exact: false },
  { to: "/admin/experiencias", label: "Experiencias", icon: MessageSquareQuote, exact: false },
  { to: "/admin/preguntas-frecuentes", label: "Preguntas Frec.", icon: HelpCircle, exact: false },
  { to: "/admin/contacto", label: "Contacto", icon: Phone, exact: false },
  { to: "/admin/entrevistas", label: "Entrevistas", icon: Inbox, exact: false },
] as const;

function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authState, setAuthState] = useState<"checking" | "authenticated" | "unauthenticated">("checking");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  // Verificación real de sesión contra Firebase Auth (impide bypass manipulando localStorage)
  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      if (user) {
        setAuthState("authenticated");
      } else {
        setAuthState("unauthenticated");
        navigate({ to: "/admin/login", replace: true });
      }
    });
    return unsubscribe;
  }, [navigate]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
  };

  if (authState !== "authenticated") {
    return (
      <div className="h-screen bg-sand flex flex-col items-center justify-center gap-3 text-earth">
        <Loader2 className="size-8 animate-spin text-sage" />
        <p className="text-xs uppercase tracking-widest text-earth/50">
          Verificando sesión...
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-sand flex text-earth overflow-hidden">
      <Toaster position="top-right" richColors />

      {/* Sidebar Desktop */}
      <aside className="w-64 bg-cream border-r border-earth/10 flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-earth/10">
          <span className="font-serif text-xl tracking-tight uppercase block text-earth">
            Lorena Admin
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {adminNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-earth/5 transition-colors [&.active]:bg-sage/15 [&.active]:text-sage"
              activeOptions={{ exact: item.exact }}
            >
              <item.icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-earth/10 space-y-1.5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center w-full gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-earth/70 hover:bg-earth/5 hover:text-earth transition-colors"
          >
            <ExternalLink className="size-4 shrink-0" />
            Ver sitio web
          </a>
          <button
            onClick={handleLogout}
            className="flex items-center w-full gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-rose/15 hover:text-rose transition-colors cursor-pointer"
          >
            <LogOut className="size-4 shrink-0" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Drawer Móvil */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-earth/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-cream h-full flex flex-col shadow-2xl animate-fade">
            <div className="p-5 border-b border-earth/10 flex items-center justify-between">
              <span className="font-serif text-lg tracking-tight uppercase text-earth">
                Lorena Admin
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
                className="p-2 rounded-full hover:bg-earth/5 text-earth/70"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              {adminNavItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-earth/5 transition-colors [&.active]:bg-sage/15 [&.active]:text-sage"
                  activeOptions={{ exact: item.exact }}
                >
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-earth/10 space-y-1.5">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center w-full gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-earth/70 hover:bg-earth/5 hover:text-earth transition-colors"
              >
                <ExternalLink className="size-4 shrink-0" />
                Ver sitio web
              </a>
              <button
                onClick={handleLogout}
                className="flex items-center w-full gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-rose/15 hover:text-rose transition-colors cursor-pointer"
              >
                <LogOut className="size-4 shrink-0" />
                Cerrar Sesión
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header móvil */}
        <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3.5 bg-cream/95 backdrop-blur-md border-b border-earth/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              className="p-2 -ml-1 rounded-xl bg-earth/5 text-earth hover:bg-earth/10 transition-colors"
            >
              <Menu className="size-5" />
            </button>
            <span className="font-serif text-lg uppercase text-earth">Lorena Admin</span>
          </div>
          <div className="flex items-center gap-1">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="Ver sitio web"
              className="p-2 text-earth/70 hover:text-sage transition-colors"
            >
              <ExternalLink className="size-4" />
            </a>
            <button
              onClick={handleLogout}
              aria-label="Cerrar sesión"
              className="p-2 text-earth/70 hover:text-rose transition-colors"
            >
              <LogOut className="size-5" />
            </button>
          </div>
        </header>
        
        <div className="p-5 sm:p-6 md:p-10 max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
