import { describe, expect, it } from "vitest";
import { isOpen, maskPhone, leadMessage, whatsappLink } from "../lib/coliseu";

// Datas em UTC; Aracaju = UTC-3
describe("aberto agora", () => {
  it("segunda 5h abre", () => expect(isOpen(new Date("2026-12-07T08:00:00Z"))).toBe(true));
  it("segunda 4h59 fechado", () => expect(isOpen(new Date("2026-12-07T07:59:00Z"))).toBe(false));
  it("sexta 22h fecha", () => expect(isOpen(new Date("2026-12-12T01:00:00Z"))).toBe(false));
  it("sábado 12h aberto", () => expect(isOpen(new Date("2026-12-12T15:00:00Z"))).toBe(true));
  it("sábado 13h fechado", () => expect(isOpen(new Date("2026-12-12T16:00:00Z"))).toBe(false));
  it("domingo fechado", () => expect(isOpen(new Date("2026-12-13T15:00:00Z"))).toBe(false));
});

describe("whatsapp", () => {
  it("máscara", () => expect(maskPhone("79999989919")).toBe("(79) 99998-9919"));
  it("link para o Junior com dados", () => {
    const url = whatsappLink(leadMessage({ nome: "Ana", whatsapp: "(79) 9", plano: "Mensal", horario: "Manhã", objetivo: "Força" }));
    expect(url.startsWith("https://wa.me/5579999989919?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toContain("Plano: Mensal");
  });
});
