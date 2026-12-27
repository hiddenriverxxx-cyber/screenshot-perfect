import glyphData from "./allure-glyphs.json";

/**
 * Handwriting paths for the homepage are typeset from EMS Allure, a single-line
 * SVG font, and rendered as ordinary SVG paths (never font outlines or masks).
 *
 * EMS Allure — SIL Open Font License 1.1
 * Created by Sheldon B. Michaels; SVG font conversion by Windell H. Oskay.
 * A derivative of Allura by Rob Leuschke (TypeSETit).
 * Source: https://gitlab.com/oskay/svg-fonts/-/blob/master/fonts/EMS/EMSAllure.svg
 * Full license and credits: public/licenses/EMS-Allure-OFL.txt and
 * public/licenses/EMS-Allure-Credits.txt.
 */

type Glyph = {
  advance: number;
  strokes: string[];
};

const GLYPHS = glyphData as Record<string, Glyph>;

export type HwStroke = {
  d: string;
  start: [number, number];
  end: [number, number];
  length: number;
  line: number;
  char: string;
};

export type HwLine = {
  text: string;
  x: number;
  baseline: number;
};

export type HwSpec = {
  id: string;
  viewBox: string;
  width: number;
  height: number;
  strokes: HwStroke[];
  jumps: { d: string; dist: number }[];
};

const round = (value: number) => Math.round(value * 100) / 100;

function pathFromPoints(points: [number, number][]): string {
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${round(x)} ${round(y)}`)
    .join(" ");
}

function lengthOf(points: [number, number][]): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    if (!prev || !curr) continue;
    total += Math.hypot(curr[0] - prev[0], curr[1] - prev[1]);
  }
  return total;
}

function pointsFromGlyphStroke(d: string): [number, number][] {
  const numbers = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const points: [number, number][] = [];
  for (let i = 0; i + 1 < numbers.length; i += 2) {
    const x = numbers[i];
    const y = numbers[i + 1];
    if (x === undefined || y === undefined) continue;
    points.push([x, y]);
  }
  return points;
}

function jumpBetween(a: [number, number], b: [number, number]) {
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const lift = Math.min(44, 15 + dist * 0.16);
  const cx = (a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.06;
  const cy = (a[1] + b[1]) / 2 - lift;
  return {
    d: `M ${round(a[0])} ${round(a[1])} Q ${round(cx)} ${round(cy)} ${round(b[0])} ${round(b[1])}`,
    dist: dist + lift,
  };
}

type TypesetOptions = {
  id: string;
  viewBox: string;
  width: number;
  height: number;
  scale: number;
  lines: HwLine[];
  /** Extra hand-drawn strokes (in final viewBox coordinates), drawn after the words. */
  flourishes?: [number, number][][];
};

/**
 * Typeset EMS Allure strokes into final SVG coordinates. The SVG font uses a
 * y-up baseline, so every point is flipped into the SVG's y-down space. Each
 * glyph keeps its own stroke order; nothing is merged into a whole-word path.
 */
export function typesetHandwriting({
  id,
  viewBox,
  width,
  height,
  scale,
  lines,
  flourishes = [],
}: TypesetOptions): HwSpec {
  const strokes: HwStroke[] = [];

  lines.forEach((line, lineIndex) => {
    let cursor = 0;
    for (const char of line.text) {
      const glyph = GLYPHS[char];
      if (!glyph) {
        throw new Error(`EMS Allure glyph missing for "${char}" in "${line.text}"`);
      }
      for (const source of glyph.strokes) {
        const points = pointsFromGlyphStroke(source).map(
          ([gx, gy]) =>
            [line.x + (cursor + gx) * scale, line.baseline - gy * scale] as [number, number],
        );
        strokes.push({
          d: pathFromPoints(points),
          start: points[0]!,
          end: points[points.length - 1]!,
          length: lengthOf(points),
          line: lineIndex,
          char,
        });
      }
      cursor += glyph.advance;
    }
  });

  flourishes.forEach((points, index) => {
    strokes.push({
      d: pathFromPoints(points),
      start: points[0]!,
      end: points[points.length - 1]!,
      length: lengthOf(points),
      line: lines.length,
      char: `flourish-${index}`,
    });
  });

  const jumps = strokes
    .slice(0, -1)
    .map((stroke, index) => jumpBetween(stroke.end, strokes[index + 1]!.start));

  return { id, viewBox, width, height, strokes, jumps };
}

/** Right-hand margin note — three lines for the desktop column. */
export const MARGIN_WIDE = typesetHandwriting({
  id: "margin-wide",
  viewBox: "0 0 430 340",
  width: 430,
  height: 340,
  scale: 0.075,
  lines: [
    { text: "write", x: 22, baseline: 150 },
    { text: "a little", x: 46, baseline: 214 },
    { text: "every day.", x: 18, baseline: 278 },
  ],
  flourishes: [
    [
      [18, 316],
      [72, 322],
      [140, 322],
      [214, 316],
      [268, 309],
      [298, 302],
    ],
    [
      [330, 284],
      [330, 316],
    ],
    [
      [317, 291],
      [343, 309],
    ],
  ],
});

/** Compact single-line note that sticks under the header on phones. */
export const MARGIN_STRIP = typesetHandwriting({
  id: "margin-strip",
  viewBox: "0 0 800 196",
  width: 800,
  height: 196,
  scale: 0.075,
  lines: [{ text: "write a little every day.", x: 24, baseline: 132 }],
});

/** The two sentences the quill writes by itself at the foot of the page. */
export const CLOSING_NOTE = typesetHandwriting({
  id: "closing-note",
  viewBox: "0 0 780 290",
  width: 780,
  height: 290,
  scale: 0.1,
  lines: [
    { text: "A little ink.", x: 30, baseline: 110 },
    { text: "A little wonder.", x: 56, baseline: 214 },
  ],
});
