/*
 * Archivo nuevo del port (prueba del modo Simple Lyrics). Licensed AGPL-3.0-or-later (see LICENSE).
 */
import { describe, expect, it } from "vitest";
import { wordGradientAt } from "./token-animation";

describe("wordGradientAt", () => {
	it("barre desde -20% en modo normal y desde -50% en Simple Lyrics", () => {
		expect(wordGradientAt("not-sung", 0, false)).toBe(-20);
		expect(wordGradientAt("not-sung", 0, true)).toBe(-50);
		expect(wordGradientAt("active", 0, false)).toBe(-20);
		expect(wordGradientAt("active", 0, true)).toBe(-50);
	});

	it("el borde llega a 70% antes de terminar la palabra en Simple Lyrics, y a 100% al cantarla", () => {
		expect(wordGradientAt("active", 1, true)).toBe(70);
		expect(wordGradientAt("active", 1, false)).toBe(100);
		expect(wordGradientAt("sung", 1, true)).toBe(100);
		expect(wordGradientAt("sung", 1, false)).toBe(100);
	});
});
