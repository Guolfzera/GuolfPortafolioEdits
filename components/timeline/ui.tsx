"use client";

import { motion } from "motion/react";

// Piezas compartidas por los paneles del estilo "Timeline"
export const panel = "rounded-md border border-[#2c2c30] bg-[#1f1f22]/75 backdrop-blur-md";
export const clipColors = ["#8f73d9", "#3fa9a1", "#d46a8c", "#d6b54a", "#5d9de0", "#6bb36b"];

export function PanelHeader({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-[#2c2c30] px-3 py-2 text-[11px] text-white/50">
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#5d9de0]" />
        {children}
      </span>
      {right}
    </div>
  );
}

// Título grande y centrado de cada sección, para saber siempre dónde se está
export function SectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <motion.div
      className="border-b border-[#2c2c30] px-4 py-5 text-center md:py-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">{title}</h2>
      <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#5d9de0]">{sub}</p>
    </motion.div>
  );
}
