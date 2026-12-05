"use client";

import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

export default function Footer() {
  const { resetDemoData } = useFinance();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          {/* Espacio visual dedicado al logotipo institucional y proyecto */}
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:col-span-6">
            <div className="flex shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 shadow-2xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-cucei.png"
                alt="Logo CUCEI"
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E1B4B]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#10B981]" />
                  Proyecto Académico
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#10B981]">
                  <CalendarDays className="h-3 w-3" />
                  Calendario: 2026-B
                </span>
              </div>

              <h2 className="text-sm font-bold text-[#1E1B4B] sm:text-base">
                FinanzaFlow — Control de Finanzas Personales
              </h2>

              <p className="flex items-start gap-1.5 text-xs text-slate-600">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E1B4B]" />
                <span>
                  <strong className="font-semibold text-[#1E1B4B]">
                    Materia:
                  </strong>{" "}
                  Desarrollo de Aplicaciones Web en la Nube y Móviles
                </span>
              </p>
            </div>
          </div>

          {/* Ficha académica: Integrantes y Profesor */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Users className="h-3.5 w-3.5 text-[#1E1B4B]" />
                <span>Integrantes</span>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#1E1B4B]">
                Dante Martínez Ruíz, Laura Mariana Macías García y Viviana Jacqueline Galaviz Cortés
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <UserCheck className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Profesor</span>
              </div>
              <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#1E1B4B]">
                ZEUS EMANUEL GUTIERREZ COBIAN
              </p>
            </div>
          </div>
        </div>

        {/* Barra inferior de estado y utilidad */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row">
          <p className="text-center sm:text-left">
            <span className="font-semibold text-[#1E1B4B]">FinanzaFlow</span>{" "}
            · Calendario{" "}
            <span className="font-semibold text-[#1E1B4B]">2026-B</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
              Guardado local activo
            </span>

            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-medium text-[#1E1B4B] transition-colors hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Restaurar ejemplo</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
