"use client";

import { useState } from "react";
import { Activity, ArrowUpRight, CalendarDays, ChevronDown, Crosshair, Download, Layers3, MapPin, Maximize2, Minus, Plus, ScanLine, Satellite, Sparkles, Upload, Zap } from "lucide-react";

const metrics = [
  ["Vegetation health", "86.4", "+4.8%", "#a8e063"],
  ["Water stress", "12.8", "-2.1%", "#7dd3fc"],
  ["Soil moisture", "64.2", "+1.4%", "#f3c969"],
];

export default function GeoLeadDashboard() {
  const [activeLayer, setActiveLayer] = useState("NDVI");
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(12);

  return (
    <div id="analyzer" className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8 lg:py-10">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[.18em] text-[#a8e063]"><span className="h-1.5 w-1.5 rounded-full bg-[#a8e063] shadow-[0_0_10px_#a8e063]" />Live workspace</div>
          <h1 className="text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">Field intelligence, <span className="text-[#a8e063]">at a glance.</span></h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#8fa49a]">Analyze satellite imagery and surface patterns to make faster, more informed land decisions.</p>
        </div>
        <button className="flex w-fit items-center gap-2 rounded-lg border border-[#a8e063]/30 bg-[#a8e063]/10 px-4 py-2.5 text-sm font-medium text-[#c8ef9a] transition hover:bg-[#a8e063]/20"><Upload size={16} /> Import area</button>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
        <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#10231c] shadow-2xl shadow-black/20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#18382b] text-[#a8e063]"><MapPin size={16} /></div><div><div className="text-sm font-medium text-white">Santa Rosa Valley</div><div className="text-xs text-[#82998d]">38.4404° N, 122.7141° W</div></div></div>
            <div className="flex items-center gap-2 text-xs text-[#9eb0a5]"><Satellite size={14} className="text-[#a8e063]" /> Sentinel-2 · 14 Jun 2024 <ChevronDown size={14} /></div>
          </div>
          <div className="relative h-[390px] overflow-hidden bg-[#18392c] sm:h-[500px]">
            <div className={`absolute inset-0 opacity-70 transition-opacity ${showGrid ? "opacity-70" : "opacity-0"}`} style={{ backgroundImage: "linear-gradient(rgba(151,205,125,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(151,205,125,.12) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
            <div className="absolute -left-10 top-16 h-64 w-[75%] rotate-[18deg] rounded-[45%] bg-[#356b40] opacity-80 blur-[1px]" /><div className="absolute -right-20 top-8 h-72 w-[60%] rotate-[-28deg] rounded-[48%] bg-[#6d8947] opacity-70" /><div className="absolute bottom-[-100px] left-[22%] h-72 w-[80%] rotate-[12deg] rounded-[50%] bg-[#a0a45a] opacity-50" />
            <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 900 500" preserveAspectRatio="none"><path d="M0 128 C140 80 180 225 300 162 S490 52 610 154 S760 198 900 100" fill="none" stroke="#b2cf8b" strokeWidth="3" opacity=".55"/><path d="M0 330 C120 250 210 400 340 310 S550 230 680 350 S800 385 900 280" fill="none" stroke="#d0d58d" strokeWidth="2" opacity=".5"/><path d="M80 0 C160 120 120 260 230 500 M560 0 C490 130 650 250 580 500" fill="none" stroke="#aec77e" strokeWidth="2" opacity=".4"/></svg>
            <div className="absolute left-[47%] top-[41%] h-20 w-20 rounded-full border border-[#d9f3a4]/80 bg-[#c6ea7b]/20 shadow-[0_0_28px_rgba(198,234,123,.28)]"><div className="absolute inset-3 rounded-full border border-dashed border-[#e5f6bb]" /><div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" /></div>
            <div className="absolute left-4 top-4 flex flex-wrap gap-2"><span className="rounded-md border border-white/10 bg-[#0b1c17]/80 px-3 py-1.5 text-xs text-[#d4e5d5] backdrop-blur">Overlay: <b className="text-[#a8e063]">{activeLayer}</b></span><span className="rounded-md border border-white/10 bg-[#0b1c17]/80 px-3 py-1.5 text-xs text-[#9eb0a5] backdrop-blur">Cloud cover 2%</span></div>
            <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1c17]/90 p-1 backdrop-blur"><button aria-label="Zoom out" onClick={() => setZoom(Math.max(1, zoom - 1))} className="grid h-8 w-8 place-items-center rounded text-[#9eb0a5] hover:bg-white/10 hover:text-white"><Minus size={15} /></button><span className="min-w-10 text-center text-xs text-[#9eb0a5]">{zoom}×</span><button aria-label="Zoom in" onClick={() => setZoom(zoom + 1)} className="grid h-8 w-8 place-items-center rounded text-[#9eb0a5] hover:bg-white/10 hover:text-white"><Plus size={15} /></button></div>
            <div className="absolute bottom-4 right-4 flex gap-2"><button aria-label="Center map" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-[#0b1c17]/90 text-[#b8cbbd] backdrop-blur hover:text-white"><Crosshair size={16} /></button><button aria-label="Fullscreen" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-[#0b1c17]/90 text-[#b8cbbd] backdrop-blur hover:text-white"><Maximize2 size={16} /></button></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0d2019] px-4 py-3 sm:px-5"><div className="flex gap-2">{["NDVI", "Moisture", "Thermal"].map((layer) => <button key={layer} onClick={() => setActiveLayer(layer)} className={`rounded-md px-3 py-1.5 text-xs transition ${activeLayer === layer ? "bg-[#a8e063] font-semibold text-[#132415]" : "text-[#8da298] hover:bg-white/5 hover:text-white"}`}>{layer}</button>)}</div><button onClick={() => setShowGrid(!showGrid)} className="flex items-center gap-2 text-xs text-[#91a69a]"><span className={`h-3 w-3 rounded-sm border ${showGrid ? "border-[#a8e063] bg-[#a8e063]" : "border-white/20"}`} /> Coordinate grid</button></div>
        </section>

        <aside className="rounded-2xl border border-white/10 bg-[#10231c] p-5">
          <div className="mb-5 flex items-center justify-between"><div><div className="text-xs uppercase tracking-[.16em] text-[#8da298]">AI analysis</div><h2 className="mt-1 text-lg font-medium text-white">Field overview</h2></div><div className="grid h-9 w-9 place-items-center rounded-lg bg-[#a8e063]/10 text-[#a8e063]"><Sparkles size={17} /></div></div>
          <div className="mb-5 rounded-xl border border-[#a8e063]/20 bg-[#a8e063]/[.06] p-4"><div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#c9ed9e]"><Zap size={14} /> AI summary</div><p className="text-sm leading-6 text-[#b3c7b5]">Vegetation is healthy across 82% of the area. Two zones show early signs of water stress and may benefit from targeted irrigation.</p><button className="mt-3 flex items-center gap-1 text-xs font-medium text-[#a8e063]">View full report <ArrowUpRight size={13} /></button></div>
          <div className="mb-4 flex items-center justify-between"><span className="text-xs text-[#8da298]">Selected area</span><span className="text-sm font-medium text-white">2,480 ha</span></div><div className="mb-6 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#a8e063] to-[#d4ef83]" /></div>
          <div className="grid grid-cols-2 gap-3"><div className="rounded-xl border border-white/10 bg-[#0b1c17]/60 p-3"><div className="text-xs text-[#81978c]">Confidence</div><div className="mt-1 flex items-end gap-1 text-xl font-semibold text-white">94<span className="mb-0.5 text-xs font-normal text-[#a8e063]">%</span></div></div><div className="rounded-xl border border-white/10 bg-[#0b1c17]/60 p-3"><div className="text-xs text-[#81978c]">Last scan</div><div className="mt-1 text-sm font-semibold text-white">2h ago</div></div></div>
          <button className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#a8e063] text-sm font-semibold text-[#142718] transition hover:bg-[#c4ee88]"><ScanLine size={16} /> Run new analysis</button>
        </aside>
      </div>

      <section id="history" className="mt-5 grid gap-5 md:grid-cols-3">{metrics.map(([title, value, change, color]) => <div key={title} className="rounded-2xl border border-white/10 bg-[#10231c] p-5"><div className="mb-4 flex items-center justify-between"><span className="text-sm text-[#94a99d]">{title}</span><Activity size={16} style={{ color }} /></div><div className="flex items-end justify-between"><span className="text-3xl font-semibold tracking-tight text-white">{value}<small className="ml-1 text-sm font-normal text-[#84998e]">/ 100</small></span><span className="text-xs" style={{ color }}>{change}</span></div><div className="mt-4 h-1 rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${parseFloat(value)}%`, backgroundColor: color }} /></div></div>)}</section>
      <div id="about" className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#71887b]"><span className="flex items-center gap-2"><CalendarDays size={13} /> Imagery updated 14 Jun 2024</span><span className="flex items-center gap-2"><Layers3 size={13} /> 3 active data layers</span><span className="flex items-center gap-2"><Download size={13} /> Export report</span></div>
    </div>
  );
}
