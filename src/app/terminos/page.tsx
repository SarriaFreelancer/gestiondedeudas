import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield, FileText, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Términos y Condiciones | Mis Deudas",
  description: "Términos y condiciones de uso de la plataforma Mis Deudas.",
};

export default function TerminosPage() {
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
          <FileText className="w-6 h-6 text-blue-400" />
          <h1 className="text-2xl sm:text-3xl font-black text-white">Términos y Condiciones de Uso</h1>
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#091122]/95 border border-blue-900/40 backdrop-blur-xl text-slate-300 space-y-6 text-sm leading-relaxed">
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-300 flex items-start gap-3">
          <Shield className="w-5 h-5 shrink-0 mt-0.5 text-blue-400" />
          <p className="text-xs sm:text-sm">
            Última actualización: Noviembre 2026. Al registrarte o utilizar la plataforma <strong>Mis Deudas</strong>, aceptas cumplir con los siguientes términos y condiciones de servicio.
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            1. Propósito de la Plataforma
          </h2>
          <p>
            <strong>Mis Deudas</strong> es una herramienta de organización y gestión financiera personal diseñada para asistir a los usuarios en el seguimiento de sus créditos, cuotas, salarios y presupuestos mensuales. No constituye asesoramiento financiero oficial ni una entidad prestamista o bancaria.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            2. Privacidad y Seguridad de los Datos
          </h2>
          <p>
            Toda la información financiera ingresada (montos de deudas, fechas de cuotas, salarios y gastos) pertenece exclusivamente al usuario. Tus datos personales y financieros están aislados mediante autenticación encriptada y tokens seguros JWT.
          </p>
          <p>
            El superadministrador de la plataforma solo cuenta con métricas agregadas y estadísticas de servicio para garantizar la estabilidad técnica, respetando íntegramente la privacidad de tus transacciones individuales.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            3. Responsabilidad del Usuario
          </h2>
          <p>
            El usuario es el único responsable de la exactitud de los valores registrados y del resguardo de su contraseña. La plataforma incluye funciones de vencimiento automático de sesión por inactividad para proteger el acceso no autorizado en dispositivos compartidos.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            4. Modificaciones del Servicio
          </h2>
          <p>
            Nos reservamos el derecho de actualizar la interfaz, implementar nuevas herramientas de proyección financiera y optimizar la seguridad del sistema en cualquier momento para beneficio de la comunidad de usuarios.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-800 text-xs text-slate-500">
          Si tienes dudas o inquietudes sobre estos términos, puedes escribirnos directamente a{" "}
          <span className="text-blue-400 font-mono">davidjuanmontano7@gmail.com</span>.
        </div>
      </div>
    </div>
  );
}
