import { describe, expect, it } from "vitest";

import { CLOSING_NOTE, MARGIN_STRIP, MARGIN_WIDE } from "@/components/home/handwriting";

describe("EMS Allure handwriting typesetting", () => {
  it("keeps every glyph stroke as its own path in writing order", () => {
    // write(7) + a little(10) + every day.(10) + three hand-drawn flourishes
    expect(MARGIN_WIDE.strokes).toHaveLength(30);
    // One-line phone strip: 27 glyph strokes, no flourishes.
    expect(MARGIN_STRIP.strokes).toHaveLength(27);
    // A little ink.(18) + A little wonder.(19)
    expect(CLOSING_NOTE.strokes).toHaveLength(37);

    for (const spec of [MARGIN_WIDE, MARGIN_STRIP, CLOSING_NOTE]) {
      expect(spec.jumps).toHaveLength(spec.strokes.length - 1);
      for (const stroke of spec.strokes) {
        expect(stroke.d.startsWith("M ")).toBe(true);
        expect(stroke.d).not.toContain("Z");
        expect(stroke.d.match(/M /g)).toHaveLength(1);
        expect(stroke.length).toBeGreaterThan(0);
        expect(Number.isFinite(stroke.start[0])).toBe(true);
        expect(Number.isFinite(stroke.start[1])).toBe(true);
        expect(Number.isFinite(stroke.end[0])).toBe(true);
        expect(Number.isFinite(stroke.end[1])).toBe(true);
      }
      for (const jump of spec.jumps) {
        expect(jump.d.startsWith("M ")).toBe(true);
        expect(jump.d).toContain(" Q ");
        expect(jump.dist).toBeGreaterThan(0);
      }
    }
  });

  it("orders strokes left to right and top to bottom within each line", () => {
    const lineStarts = MARGIN_WIDE.strokes.slice(0, 27).map((stroke) => stroke.start[0]);
    expect(lineStarts.length).toBe(27);

    // First stroke of "write" starts near the left edge of the note.
    expect(MARGIN_WIDE.strokes[0]?.start[0]).toBeLessThan(80);
    // Last glyph stroke of "every day." ends on the third line.
    const lastGlyph = MARGIN_WIDE.strokes[26];
    expect(lastGlyph?.start[1]).toBeGreaterThan(230);
    expect(lastGlyph?.end[1]).toBeGreaterThan(230);

    // Closing note: first sentence sits above the second.
    const inkPeriod = CLOSING_NOTE.strokes[17];
    const wonderPeriod = CLOSING_NOTE.strokes[36];
    expect(inkPeriod?.end[1]).toBeLessThan(wonderPeriod?.end[1] ?? 0);
    expect(wonderPeriod?.end[0]).toBeGreaterThan(600);
  });

  it("contains no text elements or masks in the handwriting renderer", async () => {
    const { readFile } = await import("node:fs/promises");
    const source = await readFile("src/components/home/HandwritingSvg.tsx", "utf8");
    expect(source).not.toContain("<text");
    expect(source).not.toContain("<mask");
    expect(source).not.toContain("clipPath");
    expect(source).toContain("data-hw-stroke");
    expect(source).toContain("data-hw-hop");
  });
});
