import { describe, expect, it } from "vitest";

import {
  CLOSING_NOTE,
  MARGIN_FOUR,
  MARGIN_ONE,
  MARGIN_THREE,
  MARGIN_TWO,
} from "@/components/home/handwriting";

const MARGIN_NOTES = [MARGIN_ONE, MARGIN_TWO, MARGIN_THREE, MARGIN_FOUR];
const ALL_SPECS = [...MARGIN_NOTES, CLOSING_NOTE];

describe("EMS Allure handwriting typesetting", () => {
  it("keeps every glyph stroke as its own path in writing order", () => {
    // write(7) + a little(10) + every day.(10)
    expect(MARGIN_ONE.strokes).toHaveLength(27);
    // read it(8) + aloud.(7)
    expect(MARGIN_TWO.strokes).toHaveLength(15);
    // wait for(9) + a moment.(11)
    expect(MARGIN_THREE.strokes).toHaveLength(20);
    // one more(9) + line.(6)
    expect(MARGIN_FOUR.strokes).toHaveLength(15);
    // A little ink.(18) + A little wonder.(19)
    expect(CLOSING_NOTE.strokes).toHaveLength(37);

    for (const spec of ALL_SPECS) {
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
    // First stroke of "write" starts near the left edge of the note.
    expect(MARGIN_ONE.strokes[0]?.start[0]).toBeLessThan(80);
    // Last glyph stroke of "every day." ends on the third line.
    const lastGlyph = MARGIN_ONE.strokes[26];
    expect(lastGlyph?.start[1]).toBeGreaterThan(200);
    expect(lastGlyph?.end[1]).toBeGreaterThan(200);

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
    // Margin notes are pure handwriting: the quill is opt-in.
    expect(source).toContain("pen = true");
    expect(source).toContain("{pen ?");
  });
});
