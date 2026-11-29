"use client";

import React, { useState, useEffect } from "react";
import { useBudget } from "@/context/BudgetContext";
import { BANCOS_COLOMBIA } from "@/services/savingsService";
import {
  Target,
  X,
  AlertCircle,
  Loader2,
  Save,
  Trash2,
  Building2,
  DollarSign,
  Palette,
} from "lucide-react";
import { AppAlert } from "@/lib/alerts";

export const EditGoalModal: React.FC = () => {
  const {
    isEditGoalModalOpen,
    setIsEditGoalModalOpen,
    selectedGoalForEdit,
    refreshMetas,
  } = useBudget();

  const [nombre, setNombre] = useState("");
  const [montoObjetivo, setMontoObjetivo] = useState<number>(1000000);
  const [montoActual, setMontoActual] = useState<number>(0);
  const [bancoUbicacion, setBancoUbicacion] = useState<string>("NU_CAJITA");
  const [color, setColor] = useState<string>("#10B981");
  const [fechaLimite, setFechaLimite] = useState<string>("");
  const [notas, setNotas] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedGoalForEdit) {
      setNombre(selectedGoalForEdit.nombre || "");
      setMontoObjetivo(Number(selectedGoalForEdit.montoObjetivo) || 0);
      setMontoActual(Number(selectedGoalForEdit.montoActual) || 0);
      setBancoUbicacion(selectedGoalForEdit.bancoUbicacion || "NU_CAJITA");
      setColor(selectedGoalForEdit.color || "#10B981");
      setFechaLimite(
        selectedGoalForEdit.fechaLimite
          ? new Date(selectedGoalForEdit.fechaLimite).toISOString().slice(0, 10)
          : ""
      );
      setNotas(selectedGoalForEdit.notas || "");
      setErrorMessage(null);
    }
  }, [selectedGoalForEdit]);

  if (!isEditGoalModalOpen || !selectedGoalForEdit) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setErrorMessage("El nombre de la meta es requerido.");
      return;
    }
    if (montoObjetivo <= 0) {
      setErrorMessage("El monto objetivo debe ser mayor a 0.");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/metas/${selectedGoalForEdit.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          montoObjetivo: Number(montoObjetivo),
          montoActual: Number(montoActual),
          bancoUbicacion,
          color,
          fechaLimite: fechaLimite ? new Date(fechaLimite) : null,
          notas: notas.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al actualizar la meta");
      }

      await refreshMetas();
      AppAlert.toast(`Meta "${nombre}" actualizada con éxito`, "success");
      setIsEditGoalModalOpen(false);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al actualizar la meta");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    const confirmado = await AppAlert.confirm(
      "¿Eliminar esta meta de ahorro?",
      `¿Deseas eliminar la meta "<b>${nombre}</b>"? Esta acción no se puede deshacer.`,
      {
        confirmText: "Sí, eliminar meta",
        cancelText: "Cancelar",
        isDestructive: true,
      }
    );

    if (confirmado) {
      setSubmitting(true);
      try {
        const res = await fetch(`/api/metas/${selectedGoalForEdit.id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Error al eliminar la meta");

        await refreshMetas();
        AppAlert.toast("Meta eliminada con éxito", "success");
        setIsEditGoalModalOpen(false);
      } catch (err: any) {
        setErrorMessage(err.message || "Error al eliminar");
      } finally {
        setSubmitting(false);
      }
    }
  };

  const COLOR_OPTIONS = [
    { label: "Esmeralda", hex: "#10B981" },
    { label: "Cian", hex: "#06B6D4" },
    { label: "Azul", hex: "#3B82F6" },
    { label: "Púrpura", hex: "#9333EA" },
    { label: "Rosa", hex: "#EC4899" },
    { label: "Ámbar", hex: "#F59E0B" },
    { label: "Naranja", hex: "#F97316" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md p-5 sm:p-6 rounded-3xl bg-[#151F32] border border-slate-700 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setIsEditGoalModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Editar Meta de Ahorro</h3>
            <p className="text-xs text-slate-400">
              Modifica el nombre, monto actual acumulado o banco
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Nombre de la Meta *
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Fondo de Emergencia, Cajita Nu 13%..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Saldo Acumulado (COP) *
              </label>
              <input
                type="number"
                required
                min={0}
                value={montoActual}
                onChange={(e) => setMontoActual(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 font-bold text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Meta Objetivo (COP) *
              </label>
              <input
                type="number"
                required
                min={1}
                value={montoObjetivo}
                onChange={(e) => setMontoObjetivo(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Banco / Cuenta donde reposa el dinero *</span>
            </label>
            <select
              value={bancoUbicacion}
              onChange={(e) => setBancoUbicacion(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
            >
              {Object.entries(BANCOS_COLOMBIA).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label} ({item.badge})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-pink-400" />
              <span>Color distintivo</span>
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setColor(c.hex)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    color === c.hex ? "scale-110 border-white shadow-md" : "border-transparent opacity-70"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Notas u Observaciones
            </label>
            <textarea
              rows={2}
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej. Rentabilidad 13% E.A. o respaldo ante eventualidades"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={handleDelete}
              disabled={submitting}
              className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors"
              title="Eliminar meta"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-lg shadow-purple-600/30 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Guardando...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Guardar Cambios</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
