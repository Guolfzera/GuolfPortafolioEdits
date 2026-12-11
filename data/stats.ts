import { parseVideo } from "@/lib/video";

// Estadísticas públicas de los videos editados (Instagram, TikTok e InsTrack).
// Para agregar un reel o TikTok: copia una línea de `posts` y cambia los números.
// Actualiza `statsUpdated` cada vez que vuelvas a revisar los números.
export const statsUpdated = "11 dic 2026";

export type PostStat = {
  client: string;
  platform: "Instagram" | "TikTok";
  url: string;
  title: string;
  date: string;
  likes: number;
  comments: number;
  views?: number; // TikTok muestra reproducciones públicas; Instagram no
  shares?: number;
  saves?: number;
};

export const posts: PostStat[] = [
  { client: "Rakyz", platform: "Instagram", url: "https://www.instagram.com/p/DaTlZ1utnsd/", title: "VERDAD XD", date: "2 jul 2026", likes: 694000, comments: 979 },
  { client: "Rakyz", platform: "Instagram", url: "https://www.instagram.com/p/DglaSh9BoTo/", title: "Estamos callando a españoles", date: "5 dic 2026", likes: 41000, comments: 330 },
  { client: "Rakyz", platform: "Instagram", url: "https://www.instagram.com/p/DgaeqCmBHOE/", title: "Déjenme comer tranquilo", date: "1 dic 2026", likes: 13000, comments: 60 },
  { client: "Blumecl", platform: "Instagram", url: "https://www.instagram.com/p/DZyQa6YR0AO/", title: "Me desdoblé en plena partida (Valorant)", date: "19 jun 2026", likes: 22000, comments: 178 },
  { client: "Blumecl", platform: "Instagram", url: "https://www.instagram.com/p/DcHmCyupz9a/", title: "No sabía que había jugadores así en CS", date: "16 ago 2026", likes: 20000, comments: 46 },
  { client: "Blumecl", platform: "Instagram", url: "https://www.instagram.com/p/DaWNTUOJ8Ql/", title: "¿Nikkicl? ¿Me parezco?", date: "3 jul 2026", likes: 18000, comments: 286 },
  { client: "Vichoobtw", platform: "TikTok", url: "https://www.tiktok.com/@vichoo/video/7670314532065037589", title: "A veces el CS trae estas joyitas", date: "4 ago 2026", likes: 3432, comments: 33, views: 58700, shares: 98, saves: 197 },
  { client: "Vichoobtw", platform: "TikTok", url: "https://www.tiktok.com/@vichoo/video/7673281443375664405", title: "Aquí está tu TikTok Andresito", date: "12 ago 2026", likes: 1462, comments: 22, views: 40400, shares: 11, saves: 76 },
  { client: "Laamomo", platform: "Instagram", url: "https://www.instagram.com/p/Db_wMAeAhZP/", title: "Es broma ya… 67", date: "13 ago 2026", likes: 1389, comments: 27 },
  { client: "Laamomo", platform: "Instagram", url: "https://www.instagram.com/p/DZ6FDQqgMmU/", title: "Mi reacción a la win de Leviatán", date: "22 jun 2026", likes: 1367, comments: 35 },
  { client: "Laamomo", platform: "Instagram", url: "https://www.instagram.com/p/DcCmQ7FgR84/", title: "Nadie me entiende…", date: "14 ago 2026", likes: 1008, comments: 205 },
];

// Seguidores en Instagram (InsTrack) para comparar likes contra el tamaño de la cuenta
export const followers: Record<string, number> = {
  Rakyz: 81900,
  Blumecl: 37772,
};

// Caso destacado: crecimiento de Rakyz durante la ElmiilloR Invitational Cup (España)
export const caseStudy = {
  client: "Rakyz",
  handle: "@rakyzlol",
  event: "ElmiilloR Invitational Cup",
  place: "España",
  source: "https://instrack.app/instagram/rakyzlol",
  text: "Rakyz viajó a España a jugar League of Legends en la ElmiilloR Invitational Cup. Mientras él jugaba, sus redes siguieron recibiendo clips del evento todos los días. Un evento así es la mejor oportunidad para crecer, y se aprovecha solo si hay alguien subiendo el contenido a tiempo.",
  engagementBefore: 7.0, // % el 28 nov
  engagementAfter: 27.57, // % el 11 dic
  // Seguidores diarios en Instagram (InsTrack)
  series: [
    { date: "28 nov", followers: 76003 },
    { date: "29 nov", followers: 76009 },
    { date: "30 nov", followers: 76017 },
    { date: "1 dic", followers: 76178, reel: "Déjenme comer tranquilo" },
    { date: "2 dic", followers: 76284 },
    { date: "3 dic", followers: 76474 },
    { date: "4 dic", followers: 76628 },
    { date: "5 dic", followers: 76815, reel: "Estamos callando a españoles" },
    { date: "6 dic", followers: 78232 },
    { date: "7 dic", followers: 79756 },
    { date: "8 dic", followers: 80792 },
    { date: "9 dic", followers: 81371 },
    { date: "10 dic", followers: 81604 },
    { date: "11 dic", followers: 81900 },
  ] as { date: string; followers: number; reel?: string }[],
};

// Estadísticas de un video de la página (se buscan por el link, da igual el formato)
export function statsFor(url: string) {
  const target = parseVideo(url);
  if (!target) return undefined;
  return posts.find((p) => {
    const v = parseVideo(p.url);
    return v?.provider === target.provider && v.id === target.id;
  });
}
