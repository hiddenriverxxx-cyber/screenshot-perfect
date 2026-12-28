import type { HwSpec } from "./handwriting";
import { FeatherPen } from "./FeatherPen";

type Props = {
  spec: HwSpec;
  variant: "note" | "closing";
  label: string;
  /** Margin notes are pure handwriting; only the foot-of-page note carries the quill. */
  pen?: boolean;
};

/**
 * Renders the complete handwriting as pre-typeset single-line SVG paths.
 * Without JavaScript every stroke is visible; GSAP takes over on the client
 * and draws each stroke in order with DrawSVGPlugin + MotionPathPlugin.
 */
export function HandwritingSvg({ spec, variant, label, pen = true }: Props) {
  const first = spec.strokes[0]?.start ?? ([0, 0] as [number, number]);

  return (
    <svg
      className={`hw-svg hw-svg--${variant}`}
      viewBox={spec.viewBox}
      role="img"
      aria-label={label}
      data-hw-root={spec.id}
      data-hw-variant={variant}
      focusable="false"
    >
      <title>{label}</title>
      <g className="hw-strokes" aria-hidden="true">
        {spec.strokes.map((stroke, index) => (
          <path
            key={`${spec.id}-stroke-${index}`}
            className="hw-stroke"
            data-hw-stroke
            data-len={stroke.length}
            data-sx={stroke.start[0]}
            data-sy={stroke.start[1]}
            d={stroke.d}
          />
        ))}
      </g>
      <g className="hw-hops" aria-hidden="true">
        {spec.jumps.map((jump, index) => (
          <path
            key={`${spec.id}-hop-${index}`}
            className="hw-hop"
            data-hw-hop
            data-dist={jump.dist}
            d={jump.d}
          />
        ))}
      </g>
      {pen ? (
        <g
          className="hw-pen-pos"
          data-hw-pen
          transform={`translate(${first[0]} ${first[1]})`}
          aria-hidden="true"
        >
          <FeatherPen />
        </g>
      ) : null}
    </svg>
  );
}
