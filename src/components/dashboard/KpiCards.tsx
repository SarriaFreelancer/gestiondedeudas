"use client";

import React from "react";
import { formatCOP, formatPercentage } from "@/lib/formatters";
import { Coins, CheckCircle, Wallet, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface KpiCardsProps {
  deudaTotalInicial: number;
  totalPagado: number;
  saldoPendiente: number;
  progresoPorcentaje: number;
  cuotasMensualesActivas: number;
  cuotasEnMoraTotales?: number;
  totalEnMora?: number;
  valorCuotaMensualTotal?: number;
  totalDeudas?: number;
  deudasPagadas?: number;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  deudaTotalInicial,
  totalPagado,
  saldoPendiente,
  progresoPorcentaje,
  cuotasMensualesActivas,
}) => {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3.5 w-full">
      {/* TARJETA 1: DEUDA TOTAL INICIAL */}
      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#091122]/90 border border-slate-800/80 hover:border-blue-500/30 transition-all shadow-md">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
            <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
            Deuda Inicial
          </span>
        </div>
        <div className="min-w-0">
          <span className="text-sm sm:text-xl font-black text-white tracking-tight font-mono truncate block">
            {formatCOP(deudaTotalInicial)}
          </span>
        </div>
      </div>

      {/* TARJETA 2: TOTAL PAGADO */}
      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#091122]/90 border border-slate-800/80 hover:border-emerald-500/30 transition-all shadow-md">
        <div className="flex items-center justify-between gap-1 mb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
              Total Pagado
            </span>
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full flex-shrink-0">
            {formatPercentage(progresoPorcentaje, 1)}
          </span>
        </div>
        <div className="min-w-0">
          <span className="text-sm sm:text-xl font-black text-emerald-400 tracking-tight font-mono truncate block">
            {formatCOP(totalPagado)}
          </span>
        </div>
      </div>

      {/* TARJETA 3: SALDO PENDIENTE */}
      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#091122]/90 border border-slate-800/80 hover:border-orange-500/30 transition-all shadow-md">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 flex-shrink-0">
            <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
            Saldo Pendiente
          </span>
        </div>
        <div className="min-w-0">
          <span className="text-sm sm:text-xl font-black text-orange-400 tracking-tight font-mono truncate block">
            {formatCOP(saldoPendiente)}
          </span>
        </div>
      </div>

      {/* TARJETA 4: CUOTAS ACTIVAS */}
      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#091122]/90 border border-slate-800/80 hover:border-purple-500/30 transition-all shadow-md">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
            Cuotas Activas
          </span>
        </div>
        <div className="min-w-0 flex items-baseline gap-1.5">
          <span className="text-sm sm:text-xl font-black text-purple-300 tracking-tight font-mono">
            {cuotasMensualesActivas}
          </span>
          <span className="text-[10px] text-slate-400 font-medium">por vencer</span>
        </div>
      </div>
    </div>
  );
};
