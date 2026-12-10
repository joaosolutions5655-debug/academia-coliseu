export const WHATSAPP_NUMBER = "5579999989919";
export const PHONE_DISPLAY = "(79) 3303-6888";
export const PHONE_TEL = "+557933036888";
export const ADDRESS = "R. Des. Gervásio Prata, 25 — Ponto Novo, Aracaju/SE";
export const INSTAGRAM = "coliseufitcenter";

/** Horário por dia (0 = domingo). null = fechado. */
export const HOURS: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: { open: 5, close: 22 },
  2: { open: 5, close: 22 },
  3: { open: 5, close: 22 },
  4: { open: 5, close: 22 },
  5: { open: 5, close: 22 },
  6: { open: 9, close: 13 },
};

/** Hora local de Aracaju (UTC-3, sem horário de verão). */
export function aracajuNow(date: Date = new Date()): { day: number; hour: number } {
  const local = new Date(date.getTime() - 3 * 60 * 60 * 1000);
  return { day: local.getUTCDay(), hour: local.getUTCHours() + local.getUTCMinutes() / 60 };
}

export function isOpen(date: Date = new Date()): boolean {
  const { day, hour } = aracajuNow(date);
  const h = HOURS[day];
  return !!h && hour >= h.open && hour < h.close;
}

export function maskPhone(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export type Lead = { nome: string; whatsapp: string; plano: string; horario: string; objetivo: string };

export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function leadMessage(l: Lead): string {
  return [
    "Olá, Junior! Quero fazer minha pré-matrícula na Academia Coliseu.",
    `Nome: ${l.nome}`,
    `WhatsApp: ${l.whatsapp}`,
    `Plano: ${l.plano}`,
    `Melhor horário: ${l.horario}`,
    `Objetivo: ${l.objetivo}`,
  ].join("\n");
}
