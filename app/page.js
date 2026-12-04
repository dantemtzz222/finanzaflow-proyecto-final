"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";
import TransactionForm from "@/components/TransactionForm";
import TransactionHistory from "@/components/TransactionHistory";
import SavingsGoals from "@/components/SavingsGoals";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeView, setActiveView] = useState("dashboard");

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard onNavigate={setActiveView} />;
      case "register":
        return <TransactionForm onNavigate={setActiveView} />;
      case "history":
        return <TransactionHistory onNavigate={setActiveView} />;
      case "goals":
        return <SavingsGoals />;
      default:
        return <Dashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Navbar activeView={activeView} onSelectView={setActiveView} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {renderActiveView()}
      </main>

      <Footer />
    </div>
  );
}
