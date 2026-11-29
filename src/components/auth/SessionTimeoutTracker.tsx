"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

// Tiempo de inactividad permitido: 30 minutos (1800000 ms)
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;

export const SessionTimeoutTracker: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Si ya estamos en login o páginas públicas, no trackear inactividad
    if (pathname === "/login" || pathname === "/terminos" || pathname === "/cookies") {
      return;
    }

    const resetTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(async () => {
        try {
          await fetch("/api/auth/logout", { method: "POST" });
        } catch (e) {
          console.error("Error al cerrar sesión por inactividad:", e);
        } finally {
          window.location.href = "/login?expired=1";
        }
      }, INACTIVITY_TIMEOUT_MS);
    };

    // Eventos de interacción del usuario
    const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click"];

    events.forEach((evt) => {
      window.addEventListener(evt, resetTimer, { passive: true });
    });

    // Iniciar temporizador
    resetTimer();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      events.forEach((evt) => {
        window.removeEventListener(evt, resetTimer);
      });
    };
  }, [pathname, router]);

  return null;
};
