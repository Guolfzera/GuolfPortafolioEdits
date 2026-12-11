"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { site } from "@/data/site";
import { caseStudy, followers, posts, statsUpdated, type PostStat } from "@/data/stats";
import { clipColors, panel, PanelHeader, SectionTitle } from "./ui";

// Números con punto de miles (igual en servidor y cliente, sin depender del locale)
const full = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function short(n: number) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(".", ",")}M`;
  if (n >= 1e4) return `${Math.round(n / 1000)}K`;
  return full(n);
}

// Resultados como los "scopes" de un programa de edición: medidores con datos reales
export function Results() {
  return (
    <section id="resultados" className={panel}>
      <PanelHeader right={<span>Datos públicos · {statsUpdated}</span>}>Scopes: Resultados</PanelHeader>
      <SectionTitle title="Resultados" sub="Estadísticas reales de los videos que edito" />
      <CaseStudy />
      <ClientTracks />
      <div className="flex flex-col items-start justify-between gap-3 border-t border-[#2c2c30] p-4 md:flex-row md:items-center">
        <p className="max-w-2xl font-sans text-sm text-white/70">
          ¿Tienes un evento, torneo o viaje? Es cuando más se puede crecer. Armemos un plan de clips para subir
          contenido mientras pasa.
        </p>
        <a
          href={site.contact.instagram}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded bg-[#5d9de0] px-4 py-2 text-xs font-bold text-black transition-colors hover:bg-white"
        >
          Hablemos de tu contenido →
        </a>
      </div>
      <p className="border-t border-[#2c2c30] px-4 py-2 text-[10px] text-white/35">
        Fuente: Instagram, TikTok e InsTrack al {statsUpdated}. Instagram no muestra reproducciones públicas, por eso en
        los reels se muestran likes.
      </p>
    </section>
  );
}

function CaseStudy() {
  const s = caseStudy.series;
  const gains = s.slice(1).map((d, i) => ({ date: d.date, gain: d.followers - s[i].followers }));
  const peak = gains.reduce((a, b) => (b.gain > a.gain ? b : a));
  const baseline = Math.round((s[2].followers - s[0].followers) / 2);
  const total = s[s.length - 1].followers - s[0].followers;
  const eventReel = posts.find((p) => p.client === caseStudy.client && p.date.endsWith("dic 2026") && p.likes >= 40000);

  const kpis = [
    { value: `+${full(total)}`, label: `seguidores nuevos en ${s.length} días` },
    { value: full(peak.gain), label: `seguidores en un solo día (${peak.date}) · antes ≈${baseline} al día` },
    {
      value: `${String(caseStudy.engagementBefore).replace(".", ",")}% → ${caseStudy.engagementAfter.toFixed(1).replace(".", ",")}%`,
      label: "tasa de interacción de la cuenta",
    },
    ...(eventReel ? [{ value: short(eventReel.likes), label: `likes en el reel «${eventReel.title}»` }] : []),
  ];

  return (
    <div className="grid gap-4 border-b border-[#2c2c30] p-4 lg:grid-cols-[1.5fr_1fr] md:p-6">
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#d6b54a]">
          Caso real · {caseStudy.event} · {caseStudy.place}
        </p>
        <h3 className="mt-1 text-lg font-bold text-white md:text-xl">
          Seguidores de {caseStudy.client} en Instagram ({caseStudy.handle})
        </h3>
        <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-white/65">{caseStudy.text}</p>
        <FollowersChart />
      </div>
      <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            className="rounded-lg border border-white/10 bg-[#26262b] p-4"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-2xl font-bold tabular-nums text-white md:text-3xl">{k.value}</p>
            <p className="mt-1 font-sans text-xs text-white/55">{k.label}</p>
          </motion.div>
        ))}
        <a
          href={caseStudy.source}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] text-white/35 underline-offset-2 hover:text-white/70 hover:underline"
        >
          Ver historial completo en InsTrack ↗
        </a>
      </div>
    </div>
  );
}

// Línea de seguidores diarios con marcadores donde se publicaron reels del evento
function FollowersChart() {
  const s = caseStudy.series;
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 230;
  const pad = { l: 46, r: 12, t: 26, b: 26 };
  const min = Math.floor(Math.min(...s.map((d) => d.followers)) / 1000) * 1000;
  const max = Math.ceil(Math.max(...s.map((d) => d.followers)) / 1000) * 1000;
  const x = (i: number) => pad.l + (i / (s.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const line = s.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.followers).toFixed(1)}`).join(" ");
  const area = `${line} L${x(s.length - 1).toFixed(1)},${H - pad.b} L${x(0).toFixed(1)},${H - pad.b} Z`;
  const ticks = [min, (min + max) / 2, max];
  const h = hover !== null ? s[hover] : null;

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (s.length - 1));
    setHover(Math.max(0, Math.min(s.length - 1, i)));
  }

  return (
    <div className="relative mt-4 rounded-lg border border-white/10 bg-black/30 p-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full touch-pan-y"
        role="img"
        aria-label={`Seguidores de ${caseStudy.client} del ${s[0].date} al ${s[s.length - 1].date}: de ${full(s[0].followers)} a ${full(s[s.length - 1].followers)}`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="followers-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#5d9de0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#5d9de0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="rgb(255 255 255 / 0.07)" />
            <text x={pad.l - 8} y={y(t) + 3} textAnchor="end" fontSize="10" fill="rgb(255 255 255 / 0.4)">
              {short(t)}
            </text>
          </g>
        ))}
        {s.map((d, i) =>
          d.reel ? (
            <g key={d.date}>
              <line x1={x(i)} x2={x(i)} y1={pad.t - 10} y2={H - pad.b} stroke="#d6b54a" strokeOpacity="0.55" strokeDasharray="3 3" />
              <path d={`M${x(i)},${pad.t - 18} l5,5 l-5,5 l-5,-5 z`} fill="#d6b54a" />
              <text x={x(i) + 8} y={pad.t - 10} fontSize="10" fill="rgb(255 255 255 / 0.7)">
                reel
              </text>
            </g>
          ) : null,
        )}
        <motion.path
          d={area}
          fill="url(#followers-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#5d9de0"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        {[0, Math.floor((s.length - 1) / 2), s.length - 1].map((i) => (
          <text key={i} x={x(i)} y={H - 8} fontSize="10" textAnchor={i === 0 ? "start" : i === s.length - 1 ? "end" : "middle"} fill="rgb(255 255 255 / 0.4)">
            {s[i].date}
          </text>
        ))}
        {hover !== null && h && (
          <g pointerEvents="none">
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="rgb(255 255 255 / 0.35)" />
            <circle cx={x(hover)} cy={y(h.followers)} r="5" fill="#5d9de0" stroke="#161618" strokeWidth="2" />
          </g>
        )}
        <circle cx={x(s.length - 1)} cy={y(s[s.length - 1].followers)} r="4" fill="#5d9de0" stroke="#161618" strokeWidth="2" />
      </svg>
      {hover !== null && h && (
        <div
          className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 whitespace-nowrap rounded border border-white/15 bg-[#111113]/95 px-2.5 py-1.5 text-[11px] shadow-lg"
          style={{ left: `clamp(70px, ${(x(hover) / W) * 100}%, calc(100% - 70px))` }}
        >
          <p className="text-white/50">{h.date}</p>
          <p className="font-bold tabular-nums text-white">{full(h.followers)} seguidores</p>
          {hover > 0 && (
            <p className="tabular-nums text-[#6bb36b]">+{full(h.followers - s[hover - 1].followers)} ese día</p>
          )}
          {h.reel && <p className="text-[#d6b54a]">◆ Reel: {h.reel}</p>}
        </div>
      )}
    </div>
  );
}

// Una pista por creador: resumen a la izquierda y sus publicaciones como clips
function ClientTracks() {
  const names = [...new Set(posts.map((p) => p.client))];
  return (
    <div className="divide-y divide-[#2c2c30]">
      <p className="px-4 pt-4 text-[10px] uppercase tracking-[0.2em] text-white/35 md:px-6">
        Reels y TikToks editados · por creador
      </p>
      {names.map((name, ci) => {
        const list = posts.filter((p) => p.client === name).sort((a, b) => (b.views ?? b.likes) - (a.views ?? a.likes));
        const color = clipColors[ci % clipColors.length];
        const tiktok = list.every((p) => p.views);
        // Valor típico (mediana): un reel viral no infla el número del creador
        const values = list.map((p) => (tiktok ? p.views! : p.likes)).sort((a, b) => a - b);
        const mid = Math.floor(values.length / 2);
        const avg = values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
        const avgComments = list.reduce((a, p) => a + p.comments, 0) / list.length;
        const f = followers[name];
        return (
          <div key={name} className="grid gap-3 px-4 py-4 md:grid-cols-[200px_1fr] md:px-6">
            <div className="flex items-start gap-2.5">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-sm" style={{ background: color }} />
              <div>
                <p className="font-sans text-base font-semibold text-white">{name}</p>
                <p className="text-[10px] text-white/40">
                  {list[0].platform} · {list.length} {list.length === 1 ? "publicación" : "publicaciones"}
                </p>
                <p className="mt-2 text-xl font-bold tabular-nums text-white">{short(avg)}</p>
                <p className="font-sans text-[11px] text-white/50">
                  {tiktok ? "reproducciones por video" : "likes por reel"} (típico)
                  {f ? ` · ≈${Math.round((avg / f) * 100)}% de sus seguidores` : ""}
                  {!tiktok && !f ? ` · ${Math.round(avgComments)} comentarios promedio` : ""}
                </p>
              </div>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p, i) => (
                <PostCard key={p.url} post={p} color={color} index={i} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PostCard({ post: p, color, index }: { post: PostStat; color: string; index: number }) {
  const main = p.views ? { n: p.views, l: "reproducciones" } : { n: p.likes, l: "likes" };
  const extra = [
    ...(p.views ? [[p.likes, "likes"] as const] : []),
    [p.comments, "coment."] as const,
    ...(p.shares ? [[p.shares, "compart."] as const] : []),
    ...(p.saves ? [[p.saves, "guardados"] as const] : []),
  ];
  return (
    <motion.a
      href={p.url}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-lg border border-white/10 bg-[#26262b] p-3 transition-colors hover:border-[#5d9de0]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-1.5 text-[10px] text-white/40">
        <span className="h-1 w-3 rounded-full" style={{ background: color }} />
        <span>{p.platform === "TikTok" ? "TikTok" : "Reel"}</span>
        <span className="ml-auto">{p.date}</span>
      </div>
      <p className="mt-1.5 truncate font-sans text-sm text-white/80" title={p.title}>
        {p.title}
      </p>
      <p className="mt-2 text-2xl font-bold tabular-nums text-white">
        {short(main.n)} <span className="text-[11px] font-normal text-white/45">{main.l}</span>
      </p>
      <div className="mt-1 flex flex-wrap gap-x-3 text-[10px] tabular-nums text-white/45">
        {extra.map(([n, l]) => (
          <span key={l}>
            {full(n)} {l}
          </span>
        ))}
        <span className="ml-auto text-white/30 group-hover:text-[#5d9de0]">Ver ↗</span>
      </div>
    </motion.a>
  );
}
