import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { FaqFloat } from "@/components/faq-float";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lorena Calcopietro | Biodecodificación Emocional" },
      { name: "description", content: "Acompañamiento terapéutico en biodecodificación emocional y constelaciones familiares. Sanar desde la raíz para vivir en libertad." },
      { name: "author", content: "Lorena Calcopietro" },
      { property: "og:title", content: "Lorena Calcopietro | Biodecodificación Emocional" },
      { property: "og:description", content: "Acompañamiento terapéutico en biodecodificación emocional y constelaciones familiares." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Lorena Calcopietro" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function scrollToSection(targetId: string) {
  const targetEl = document.getElementById(targetId);
  if (!targetEl) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 68;

  const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
  const targetRect = targetEl.getBoundingClientRect();
  const targetTop = currentScrollY + targetRect.top;

  // Encontrar el contenedor o título de contenido principal dentro de la sección
  const content = targetEl.querySelector<HTMLElement>(".max-w-screen-xl") || targetEl;
  const contentRect = content.getBoundingClientRect();
  const contentTop = currentScrollY + contentRect.top;
  const contentHeight = contentRect.height;

  const viewportHeight = window.innerHeight;
  const availableHeight = viewportHeight - headerHeight;
  const isMobile = window.innerWidth < 640;

  // Calculamos el scroll óptimo para centrar la sección en la pantalla
  let targetScrollY: number;

  if (contentHeight > 0 && contentHeight < availableHeight - 40) {
    // Si el contenido entra en el área visible, lo centramos verticalmente debajo de la cabecera
    const extraSpace = availableHeight - contentHeight;
    targetScrollY = contentTop - headerHeight - (extraSpace / 2);
  } else {
    // Si la sección es más alta o en móvil, ubicamos el contenido justo debajo del header con respiro elegante
    const topGap = isMobile ? 14 : 24;
    targetScrollY = contentTop - headerHeight - topGap;
  }

  // Asegurar que baje lo suficiente para que la sección anterior quede 100% fuera de vista
  const minScroll = targetTop - headerHeight + (isMobile ? 6 : 14);
  if (targetScrollY < minScroll) {
    targetScrollY = minScroll;
  }

  const maxScroll = document.documentElement.scrollHeight - viewportHeight;
  targetScrollY = Math.max(0, Math.min(targetScrollY, maxScroll));

  window.scrollTo({
    top: Math.round(targetScrollY),
    behavior: "smooth",
  });
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const isAdmin = router.state.location.pathname.startsWith('/admin');

  // Transiciones y desplazamientos suaves universales para todos los botones y anclas
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        const isSamePage =
          targetUrl.origin === window.location.origin &&
          targetUrl.pathname === window.location.pathname;

        if (isSamePage && targetUrl.hash) {
          const targetId = decodeURIComponent(targetUrl.hash.slice(1));
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            e.preventDefault();
            scrollToSection(targetId);
            window.history.pushState(null, "", targetUrl.hash);
          }
        }
      } catch {
        if (href.startsWith("#") && href.length > 1) {
          const targetId = decodeURIComponent(href.slice(1));
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            e.preventDefault();
            scrollToSection(targetId);
            window.history.pushState(null, "", href);
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, []);

  // Navegación suave inicial o cambio de hash
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = router.state.location.hash || window.location.hash;
    if (hash) {
      const cleanHash = hash.startsWith("#") ? hash.slice(1) : hash;
      const targetEl = document.getElementById(decodeURIComponent(cleanHash));
      if (targetEl) {
        const timer = setTimeout(() => {
          scrollToSection(decodeURIComponent(cleanHash));
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [router.state.location.pathname, router.state.location.hash]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-sand text-earth selection:bg-rose/30">
        {!isAdmin && <SiteHeader />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!isAdmin && <SiteFooter />}
        {!isAdmin && <FaqFloat />}
        {!isAdmin && <WhatsAppFloat />}
      </div>
    </QueryClientProvider>
  );
}
