import "./globals.css";
import { FinanceProvider } from "@/context/FinanceContext";

export const metadata = {
  title: "FinanzaFlow | Finanzas Personales para Universitarios",
  description:
    "Controla tus ingresos, gastos y metas de ahorro universitarias de forma simple, visual y móvil con FinanzaFlow.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#1E1B4B]">
        <FinanceProvider>{children}</FinanceProvider>
      </body>
    </html>
  );
}
