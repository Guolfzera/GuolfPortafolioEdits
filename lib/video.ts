export type Category = "marca" | "entretenimiento";

export type Video = {
  title: string;
  category: Category;
  url: string;
  client?: string;
  vertical?: boolean;
  thumbnail?: string;
  // Etiqueta de la tarjeta (por defecto, el nombre de la categoría)
  label?: string;
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "marca", label: "Marcas & Publicidad" },
  { id: "entretenimiento", label: "Entretenimiento / Reels" },
];

export const categoryLabel = (c: Category) =>
  categories.find((x) => x.id === c)?.label ?? c;

export const videoLabel = (v: Video) => v.label ?? categoryLabel(v.category);

type Parsed = { provider: "youtube" | "vimeo" | "instagram" | "tiktok"; id: string } | null;

export function parseVideo(url: string): Parsed {
  if (!url) return null;
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (yt) return { provider: "youtube", id: yt[1] };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { provider: "vimeo", id: vm[1] };
  const ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?)\/([\w-]+)/);
  if (ig) return { provider: "instagram", id: ig[1] };
  const tt = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/);
  if (tt) return { provider: "tiktok", id: tt[1] };
  return null;
}

export function embedUrl(url: string, opts: { background?: boolean } = {}) {
  const p = parseVideo(url);
  if (!p) return null;
  if (p.provider === "youtube") {
    const base = `https://www.youtube-nocookie.com/embed/${p.id}`;
    return opts.background
      ? `${base}?autoplay=1&mute=1&loop=1&playlist=${p.id}&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0`
      : `${base}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  }
  // Instagram y TikTok no tienen modo "fondo": se usa su reproductor normal
  if (p.provider === "instagram") return `https://www.instagram.com/reel/${p.id}/embed/`;
  if (p.provider === "tiktok")
    return `https://www.tiktok.com/player/v1/${p.id}?autoplay=1&description=1&music_info=0&rel=0`;
  return opts.background
    ? `https://player.vimeo.com/video/${p.id}?background=1&autoplay=1&loop=1&muted=1`
    : `https://player.vimeo.com/video/${p.id}?autoplay=1&title=0&byline=0&portrait=0`;
}

// Tipo de publicación según la plataforma (para la etiqueta de las tarjetas)
export function formatLabel(v: Video) {
  const p = parseVideo(v.url)?.provider;
  if (p === "instagram") return "Reel";
  if (p === "tiktok") return "TikTok";
  if (p === "youtube") return v.vertical ? "Short" : "YouTube";
  return "Clip";
}

// Miniatura principal + respaldos en orden por si alguna no existe
export function thumbnailUrl(video: Video): { src: string; fallbacks: string[] } | null {
  if (video.thumbnail) return { src: video.thumbnail, fallbacks: [] };
  const p = parseVideo(video.url);
  if (!p) return null;
  if (p.provider === "vimeo") return { src: `https://vumbnail.com/${p.id}.jpg`, fallbacks: [] };
  // Instagram y TikTok no permiten usar sus portadas desde otra página: hay que guardarlas en /public
  if (p.provider !== "youtube") return null;
  const base = `https://i.ytimg.com/vi/${p.id}`;
  // oar2 es la miniatura vertical (1080x1920) de los Shorts; las demás vienen en 16:9 o 4:3
  return video.vertical
    ? { src: `${base}/oar2.jpg`, fallbacks: [`${base}/hqdefault.jpg`] }
    : { src: `${base}/maxresdefault.jpg`, fallbacks: [`${base}/sddefault.jpg`, `${base}/hqdefault.jpg`] };
}

// Busca un video de la lista por su link (compara el id, así da igual el formato del link)
export function findVideo(list: Video[], url: string) {
  const target = parseVideo(url);
  if (!target) return undefined;
  return list.find((v) => {
    const p = parseVideo(v.url);
    return p?.provider === target.provider && p.id === target.id;
  });
}
