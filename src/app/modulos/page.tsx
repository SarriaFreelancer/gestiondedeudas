"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  WalletCards,
  CheckSquare,
  PiggyBank,
  History,
  LineChart,
  Coins,
  ShieldAlert,
  User,
  Users,
  FileText,
  Cookie,
  ArrowRight,
  Sparkles,
  ArrowLeft,
  Calendar,
  Layers,
} from "lucide-react";
import { useFinancial } from "@/context/FinancialContext";
import { useBudget } from "@/context/BudgetContext";
import { formatCOP } from "@/lib/formatters";

export default function ModulosHubPage() {
  const { deudas, usuario } = useFinancial();
  const { summary } = useBudget();

  const isSuperAdmin = usuario?.email === "davidjuanmontano7@gmail.com";

  // Cálculos rápidos para los badges en los cuadritos
  const deudasActivasCount = deudas.filter(
    (d) => d.estado === "ACTIVA" || d.estado === "EN_MORA"
  ).length;

  const cuotasMoraCount = deudas.reduce((acc, d) => acc + (d.cuotasEnMora || 0), 0);

  // Módulos organizados para cuadrícula de 3 en 3
  const modulos = [
    {
      id: "dashboard",
      title: "Dashboard",
      subtitle: "Resumen global",
      badge: `${deudasActivasCount} activas`,
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      icon: LayoutDashboard,
      iconColor: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20 hover:border-blue-500/50",
      href: "/",
    },
    {
      id: "presupuesto",
      title: "Presupuesto",
      subtitle: "Salario y gastos",
      badge: summary?.saldoDisponible !== undefined ? formatCOP(summary.saldoDisponible) : "Activo",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      icon: Coins,
      iconColor: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20 hover:border-emerald-500/50",
      href: "/presupuesto",
    },
    {
      id: "deudas",
      title: "Mis Deudas",
      subtitle: "Bancos y créditos",
      badge: `${deudas.length} total`,
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      icon: WalletCards,
      iconColor: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20 hover:border-cyan-500/50",
      href: "/deudas",
    },
    {
      id: "cuotas",
      title: "Cuotas",
      subtitle: "Checklist y pagos",
      badge: cuotasMoraCount > 0 ? `${cuotasMoraCount} en mora` : "Al día",
      badgeColor:
        cuotasMoraCount > 0
          ? "bg-rose-500/10 text-rose-400 border-rose-500/20 animate-pulse"
          : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      icon: CheckSquare,
      iconColor: cuotasMoraCount > 0 ? "text-rose-400" : "text-amber-400",
      bgColor: cuotasMoraCount > 0 ? "bg-rose-500/10" : "bg-amber-500/10",
      borderColor: "border-amber-500/20 hover:border-amber-500/50",
      href: "/cuotas",
    },
    {
      id: "abonos",
      title: "Abonos",
      subtitle: "Alivios de capital",
      badge: "Extra",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      icon: PiggyBank,
      iconColor: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20 hover:border-purple-500/50",
      href: "/abonos",
    },
    {
      id: "historial",
      title: "Historial",
      subtitle: "Movimientos",
      badge: "Auditoría",
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      icon: History,
      iconColor: "text-indigo-400",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20 hover:border-indigo-500/50",
      href: "/historial",
    },
    {
      id: "reportes",
      title: "Reportes",
      subtitle: "Proyección bola de nieve",
      badge: "Gráficos",
      badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
      icon: LineChart,
      iconColor: "text-teal-400",
      bgColor: "bg-teal-500/10",
      borderColor: "border-teal-500/20 hover:border-teal-500/50",
      href: "/reportes",
    },
    {
      id: "perfil",
      title: "Mi Perfil",
      subtitle: "Ajustes y cuenta",
      badge: "Seguridad",
      badgeColor: "bg-slate-500/10 text-slate-400 border-slate-500/20",
      icon: User,
      iconColor: "text-slate-300",
      bgColor: "bg-slate-500/10",
      borderColor: "border-slate-700/40 hover:border-slate-500/50",
      href: "/perfil",
    },
    ...(isSuperAdmin
      ? [
          {
            id: "superadmin",
            title: "SuperAdmin",
            subtitle: "Gestión de usuarios",
            badge: "Admin",
            badgeColor: "bg-blue-600/20 text-blue-300 border-blue-500/30",
            icon: Users,
            iconColor: "text-blue-400",
            bgColor: "bg-blue-600/15",
            borderColor: "border-blue-500/30 hover:border-blue-400",
            href: "/admin/usuarios",
          },
        ]
      : [
          {
            id: "terminos",
            title: "Términos",
            subtitle: "Términos y privacidad",
            badge: "Legal",
            badgeColor: "bg-slate-500/10 text-slate-400 border-slate-500/20",
            icon: FileText,
            iconColor: "text-slate-400",
            bgColor: "bg-slate-500/10",
            borderColor: "border-slate-700/40 hover:border-slate-500/50",
            href: "/terminos",
          },
        ]),
  ];

  return (
    <div className="space-y-5 pb-6">
      {/* Encabezado Principal */}
      <div className="flex items-center justify-between p-4 sm:p-6 rounded-3xl bg-[#091122]/90 border border-blue-900/40 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title="Volver al inicio"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-blue-500/10 text-blue-400">
                <Layers className="w-4 h-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Centro de Módulos
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Acceso directo a todas las herramientas financieras
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Sistema Activo</span>
        </div>
      </div>

      {/* Cuadrícula de 3 por fila */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-5">
        {modulos.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.id}
              href={m.href}
              className={`group flex flex-col justify-between p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#091122]/90 border ${m.borderColor} backdrop-blur-xl hover:bg-[#0E1A33] active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl relative overflow-hidden`}
            >
              {/* Resplandor decorativo en hover */}
              <div
                className={`absolute -top-10 -right-10 w-24 h-24 rounded-full ${m.bgColor} blur-2xl pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity`}
              />

              {/* Fila Superior de la tarjeta: Icono y Badge */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-1.5 mb-2 sm:mb-4">
                <div
                  className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl ${m.bgColor} ${m.iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {m.badge && (
                  <span
                    className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${m.badgeColor}`}
                  >
                    {m.badge}
                  </span>
                )}
              </div>

              {/* Títulos y Subtítulo */}
              <div className="text-center sm:text-left mt-auto">
                <h3 className="text-xs sm:text-base font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors truncate">
                  {m.title}
                </h3>
                <p className="hidden sm:block text-[11px] text-slate-400 truncate mt-0.5">
                  {m.subtitle}
                </p>

                {/* Badge en móvil pequeño debajo */}
                {m.badge && (
                  <span
                    className={`sm:hidden inline-block mt-1 px-1.5 py-0.5 rounded-md text-[9px] font-semibold border ${m.badgeColor} max-w-full truncate`}
                  >
                    {m.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Enlaces Legales y Políticas al pie del Hub */}
      <div className="p-4 rounded-2xl bg-[#08101E] border border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Plataforma Mis Deudas • Sistema protegido con cifrado JWT</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/terminos" className="hover:text-white transition-colors flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Términos</span>
          </Link>
          <Link href="/cookies" className="hover:text-white transition-colors flex items-center gap-1">
            <Cookie className="w-3.5 h-3.5 text-amber-400" />
            <span>Cookies</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
