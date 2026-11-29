import React from "react";
import Link from "next/link";
import { ArrowLeft, Cookie, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Política de Cookies | Mis Deudas",
  description: "Política de cookies y almacenamiento de sesión en Mis Deudas.",
};

export default function CookiesPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-6">
      {/* Botón Volver */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-2">
          <Cookie className="w-6 h-6 text-blue-400" />
          <h1 className="text-2xl sm:text-3xl font-black text-white">Política de Cookies</h1>
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#091122]/95 border border-blue-900/40 backdrop-blur-xl text-slate-300 space-y-6 text-sm leading-relaxed">
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
          <p className="text-xs sm:text-sm">
            En <strong>Mis Deudas</strong> no utilizamos cookies publicitarias de terceros ni rastreamos tu actividad fuera de la aplicación. Nuestras cookies son estrictamente técnicas y esenciales para tu seguridad.
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            1. ¿Qué son las cookies?
          </h2>
          <p>
            Las cookies son pequeños archivos de texto que se almacenan de manera segura en tu navegador o dispositivo al acceder a la plataforma. Permiten recordar tu sesión iniciada y aplicar las políticas de vencimiento por inactividad.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            2. Cookies utilizadas en Mis Deudas
          </h2>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="font-mono text-xs text-blue-400 font-bold">mlf_auth_session (Técnica / Esencial)</span>
              <p className="text-xs text-slate-400 mt-1">
                Almacena el token criptográfico firmado (JWT) con bandera <code>HttpOnly</code> para proteger tu inicio de sesión contra ataques XSS. Tiene una vigencia máxima de 2 horas o 30 minutos de inactividad.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="font-mono text-xs text-emerald-400 font-bold">misdeudas_cookies_accepted (Preferencia local)</span>
              <p className="text-xs text-slate-400 mt-1">
                Registra en el almacenamiento local de tu navegador que has leído y aceptado el aviso de privacidad y cookies.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            3. Control y Eliminación de Cookies
          </h2>
          <p>
            Puedes borrar o bloquear las cookies en cualquier momento desde los ajustes de privacidad de tu navegador. Ten en cuenta que si deshabilitas la cookie de sesión, no podrás iniciar sesión ni consultar tu panel financiero.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-800 text-xs text-slate-500">
          Para más información, consulta también nuestros{" "}
          <Link href="/terminos" className="text-blue-400 underline hover:text-blue-300">
            Términos y Condiciones
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
