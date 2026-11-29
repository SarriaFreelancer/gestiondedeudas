"use client";

import React, { useState, useMemo } from "react";
import { Bell, AlertTriangle, Clock, CheckCircle, ChevronRight, X } from "lucide-react";
import { useFinancial } from "@/context/FinancialContext";
import { formatCOP, formatDate } from "@/lib/formatters";
import Link from "next/link";

export const NotificationBell: React.FC = () => {
  const { deudas } = useFinancial();
  const [isOpen, setIsOpen] = useState(false);

  // Calcular alertas en tiempo real
  const alertas = useMemo(() => {
    const lista: {
      id: string;
      tipo: "MORA" | "PROXIMA";
      titulo: string;
      mensaje: string;
      monto: number;
      entidad: string;
      fecha?: Date;
    }[] = [];

    const hoy = new Date();
    const hoyTimestamp = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime();

    deudas.forEach((deuda) => {
      // 1. Cuotas en Mora
      if (deuda.cuotasEnMora > 0 && Number(deuda.valorVencidoMora) > 0) {
        lista.push({
          id: `mora-${deuda.id}`,
          tipo: "MORA",
          titulo: `¡Cuotas vencidas en ${deuda.entidad}!`,
          mensaje: `Tienes ${deuda.cuotasEnMora} cuota(s) en mora. Evita cargos adicionales pagando cuanto antes.`,
          monto: Number(deuda.valorVencidoMora),
          entidad: deuda.entidad,
        });
      }

      // 2. Cuotas por vencer mañana o en los próximos 2 días
      if (deuda.cuotas && Array.isArray(deuda.cuotas)) {
        deuda.cuotas.forEach((cuota: any) => {
          if (cuota.estado === "PENDIENTE") {
            const fVenc = new Date(cuota.fechaVencimiento);
            const vencTimestamp = new Date(fVenc.getFullYear(), fVenc.getMonth(), fVenc.getDate()).getTime();
            const diffDias = Math.round((vencTimestamp - hoyTimestamp) / (1000 * 60 * 60 * 24));

            if (diffDias === 1) {
              lista.push({
                id: `proxima-1-${cuota.id}`,
                tipo: "PROXIMA",
                titulo: `¡Mañana vence tu cuota de ${deuda.entidad}!`,
                mensaje: `Cuota #${cuota.numeroCuota} por vencer mañana. Recuerda pagarla a tiempo.`,
                monto: Number(cuota.valor),
                entidad: deuda.entidad,
                fecha: fVenc,
              });
            } else if (diffDias === 0) {
              lista.push({
                id: `proxima-0-${cuota.id}`,
                tipo: "PROXIMA",
                titulo: `¡Hoy vence tu cuota de ${deuda.entidad}!`,
                mensaje: `Hoy es tu fecha límite de pago para la Cuota #${cuota.numeroCuota}.`,
                monto: Number(cuota.valor),
                entidad: deuda.entidad,
                fecha: fVenc,
              });
            }
          }
        });
      }
    });

    return lista;
  }, [deudas]);

  const totalAlertas = alertas.length;

  return (
    <div className="relative">
      {/* Botón Campana */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        title="Notificaciones de vencimientos"
      >
        <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
        {totalAlertas > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center animate-pulse shadow-md shadow-red-500/50">
            {totalAlertas > 9 ? "9+" : totalAlertas}
          </span>
        )}
      </button>

      {/* Menú Desplegable de Notificaciones */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0B1426] border border-blue-900/60 shadow-2xl z-50 overflow-hidden animate-in fade-in duration-150">
            <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-[#080E1C]">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Notificaciones de Pagos
                </h4>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
                {totalAlertas} {totalAlertas === 1 ? "alerta" : "alertas"}
              </span>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
              {alertas.length === 0 ? (
                <div className="p-6 text-center space-y-1.5">
                  <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-xs font-bold text-slate-200">¡Todo al día!</p>
                  <p className="text-[11px] text-slate-400">
                    No tienes cuotas vencidas ni pagos inmediatos para mañana.
                  </p>
                </div>
              ) : (
                alertas.map((alerta) => (
                  <div
                    key={alerta.id}
                    className={`p-3.5 transition-colors ${
                      alerta.tipo === "MORA"
                        ? "bg-red-950/20 hover:bg-red-950/30"
                        : "bg-amber-950/20 hover:bg-amber-950/30"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`p-1.5 rounded-lg flex-shrink-0 ${
                          alerta.tipo === "MORA"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-amber-500/20 text-amber-400"
                        }`}
                      >
                        {alerta.tipo === "MORA" ? (
                          <AlertTriangle className="w-4 h-4" />
                        ) : (
                          <Clock className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span
                          className={`text-xs font-bold block ${
                            alerta.tipo === "MORA" ? "text-red-300" : "text-amber-300"
                          }`}
                        >
                          {alerta.titulo}
                        </span>
                        <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                          {alerta.mensaje}
                        </p>
                        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-800/40">
                          <span className="font-mono text-xs font-extrabold text-white">
                            {formatCOP(alerta.monto)}
                          </span>
                          <Link
                            href="/cuotas"
                            onClick={() => setIsOpen(false)}
                            className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
                          >
                            <span>Ir a pagar</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
