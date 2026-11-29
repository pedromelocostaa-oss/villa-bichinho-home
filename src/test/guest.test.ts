import { describe, it, expect } from "vitest";
import { sanitizeName, resolveLang, formatTime, keepParams } from "@/lib/guest";

describe("sanitizeName", () => {
  it("aceita letras acentuadas e espaços", () => expect(sanitizeName("José  Ângela")).toBe("José Ângela"));
  it("remove números e símbolos", () => expect(sanitizeName("<b>Ana1!</b>")).toBe("bAnab"));
  it("limita a 30 caracteres", () => expect(sanitizeName("a".repeat(40)).length).toBe(30));
});

describe("resolveLang", () => {
  it("URL vence localStorage", () => expect(resolveLang("en", "fr", ["de"])).toBe("en"));
  it("localStorage vence navegador", () => expect(resolveLang(null, "fr", ["de-DE"])).toBe("fr"));
  it("usa o navegador", () => expect(resolveLang(null, null, ["it-IT"])).toBe("it"));
  it("português como padrão", () => expect(resolveLang("xx", null, ["ja"])).toBe("pt"));
});

describe("formatTime", () => {
  it("português 14h00", () => expect(formatTime(14, 0, "pt")).toBe("14h00"));
  it("inglês 2:00 PM", () => expect(formatTime(14, 0, "en")).toBe("2:00 PM"));
});

describe("keepParams", () => {
  it("preserva só nome e lang", () => expect(keepParams("/wifi", "?nome=Ana&x=1&lang=en")).toBe("/wifi?nome=Ana&lang=en"));
});
