"use client";

import React, { useEffect, useState } from "react";
import { Users, Shield, DollarSign, Calendar, RefreshCw, ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { formatCOP } from "@/lib/formatters";

interface UserAdminRow {
  id: string;
  nombre: string;
  email: string;
  createdAt: string;
  totalDeudasCount: number;
  deudasActivasCount: number;
  totalValorDeuda: number;
}

export default function SuperAdminUsuariosPage() {
  const [usuarios, setUsuarios] = useState<UserAdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsuarios = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/usuarios");
      if (!res.ok) {
        if (res.status === 403) {
          throw new Error("Acceso denegado. Este módulo es exclusivo para el Superadministrador.");
        }
        throw new Error("No se pudo cargar la lista de usuarios.");
      }
      const data = await res.json();
      setUsuarios(data.usuarios || []);
    } catch (err: any) {
      setError(err.message || "Error al conectar.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const filteredUsuarios = usuarios.filter((u) => {
    const term = searchTerm.toLowerCase();
    return u.nombre.toLowerCase().includes(term) || u.email.toLowerCase().includes(term);
  });

  const totalGlobalDeudas = usuarios.reduce((sum, u) => sum + u.totalValorDeuda, 0);

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-[#091122]/90 border border-blue-900/40 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title="Volver al Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-blue-500/10 text-blue-400">
                <Shield className="w-4 h-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Panel SuperAdmin: Usuarios
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Control general de usuarios registrados y volumen global de deudas
            </p>
          </div>
        </div>

        <button
          onClick={fetchUsuarios}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-bold transition-all shadow-md"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-blue-400" : ""}`} />
          <span>Actualizar</span>
        </button>
      </div>

      {/* KPI Cards de SuperAdmin */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0B1528] border border-blue-900/30">
          <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold mb-2">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Users className="w-4 h-4" />
            </div>
            <span>Usuarios Registrados</span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{usuarios.length}</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1528] border border-emerald-900/30">
          <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold mb-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
            <span>Total Deudas en Sistema</span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-emerald-400">{formatCOP(totalGlobalDeudas)}</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1528] border border-cyan-900/30">
          <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold mb-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Shield className="w-4 h-4" />
            </div>
            <span>Privacidad de Datos</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Solo se exponen totales y saldos acumulados de los usuarios.
          </p>
        </div>
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nombre o correo electrónico..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#091122] border border-slate-800 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {error}
        </div>
      )}

      {/* Tabla o Tarjetas de Usuarios */}
      <div className="rounded-3xl bg-[#091122]/90 border border-blue-900/40 backdrop-blur-xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-sm">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-400" />
            Cargando usuarios...
          </div>
        ) : filteredUsuarios.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No se encontraron usuarios registrados.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-[#0B1528] text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Usuario</th>
                  <th className="px-5 py-3.5">Correo</th>
                  <th className="px-5 py-3.5">Registro</th>
                  <th className="px-5 py-3.5 text-center">Deudas</th>
                  <th className="px-5 py-3.5 text-right">Monto Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {filteredUsuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-4 font-sans font-semibold text-white">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs font-bold">
                          {u.nombre.charAt(0).toUpperCase()}
                        </div>
                        <span>{u.nombre}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-sans text-slate-400">{u.email}</td>
                    <td className="px-5 py-4 text-xs font-sans text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString("es-CO", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {u.totalDeudasCount} ({u.deudasActivasCount} activas)
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-bold text-emerald-400">
                      {formatCOP(u.totalValorDeuda)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
