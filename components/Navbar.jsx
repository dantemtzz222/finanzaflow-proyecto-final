"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  PlusCircle,
  ReceiptText,
  Target,
  Wallet,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    subtitle: "Resumen",
    icon: LayoutDashboard,
  },
  {
    id: "register",
    label: "Registrar",
    subtitle: "Nuevo movimiento",
    icon: PlusCircle,
  },
  {
    id: "history",
    label: "Historial",
    subtitle: "Movimientos",
    icon: ReceiptText,
  },
  {
    id: "goals",
    label: "Metas",
    subtitle: "Metas de ahorro",
    icon: Target,
  },
];

export default function Navbar({ activeView, onSelectView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (viewId) => {
    onSelectView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavigate("dashboard")}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E1B4B] text-white shadow-xs">
            <Wallet className="h-5 w-5 text-[#10B981]" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-[#1E1B4B] leading-none">
              FinanzaFlow
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
              Finanzas Universitarias
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1.5 rounded-xl bg-[#F8FAFC] p-1 border border-slate-200/80"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1E1B4B] text-white shadow-xs"
                    : "text-slate-600 hover:bg-white hover:text-[#1E1B4B]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#10B981]" : "text-slate-500"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-[#1E1B4B] hover:bg-slate-50 md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden shadow-sm"
        >
          <div className="grid grid-cols-1 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1E1B4B] text-white"
                      : "bg-[#F8FAFC] text-[#1E1B4B] hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? "text-[#10B981]" : "text-slate-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold leading-tight">
                        {item.label}
                      </p>
                      <p
                        className={`text-xs ${
                          isActive ? "text-indigo-200" : "text-slate-500"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
