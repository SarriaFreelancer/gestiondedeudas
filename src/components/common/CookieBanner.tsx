"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";

export const CookieBanner: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("misdeudas_cookies_accepted");
    if (!accepted) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("misdeudas_cookies_accepted", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom duration-300">
      <div className="p-4 rounded-2xl bg-[#091122]/95 border border-blue-500/30 backdrop-blur-xl shadow-2xl shadow-blue-950/60 text-slate-200">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-white text-sm mb-1 flex items-center gap-1.5">
              <span>Uso de Cookies y Privacidad</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </p>
            <p className="text-slate-400 leading-relaxed mb-3">
              Utilizamos cookies técnicas y de sesión para mantener tu acceso seguro y proteger tus datos financieros. Al continuar, aceptas nuestros{" "}
              <Link href="/terminos" className="text-blue-400 underline hover:text-blue-300">
                Términos
              </Link>{" "}
              y{" "}
              <Link href="/cookies" className="text-blue-400 underline hover:text-blue-300">
                Política de Cookies
              </Link>
              .
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleAccept}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold shadow-md shadow-blue-600/30 transition-all text-xs"
              >
                Aceptar y Continuar
              </button>
              <button
                onClick={() => setShow(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
