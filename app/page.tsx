import { AuthButton } from "@/components/auth-button";
import GeoLeadDashboard from "@/components/geolead-dashboard";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071411] text-[#e8f3e9]">
      <header className="flex h-[72px] items-center justify-between border-b border-white/10 bg-[#0b1c17]/95 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#a8e063] text-[#142718] shadow-[0_0_24px_rgba(168,224,99,.22)]">
            <span className="text-lg font-black tracking-tighter">G</span>
          </div>
          <div>
            <div className="text-[15px] font-semibold tracking-tight">GeoLead</div>
            <div className="hidden text-[10px] uppercase tracking-[.2em] text-[#a8e063]/70 sm:block">Satellite intelligence</div>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-[#a8b8ad] md:flex">
          <a className="text-[#e8f3e9]" href="#analyzer">Analyzer</a>
          <a className="transition hover:text-[#a8e063]" href="#history">History</a>
          <a className="transition hover:text-[#a8e063]" href="#about">About</a>
        </nav>
        <div className="flex items-center gap-3"><Suspense fallback={<div className="h-8 w-20 animate-pulse rounded-md bg-white/10" />}><AuthButton /></Suspense></div>
      </header>
      <GeoLeadDashboard />
    </main>
  );
}
