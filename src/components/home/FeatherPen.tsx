/**
 * Tiny thin-line quill. The nib tip sits exactly at local (0, 0), and the group
 * is tilted around that point, so GSAP's MotionPathPlugin can place the pen by
 * setting x/y and the tip always touches the stroke. Every path is unfilled and
 * drawn with a hairline `non-scaling-stroke`, so the quill stays delicate at any
 * display size.
 */
export function FeatherPen({ className }: { className?: string }) {
  const line = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const hairline = "non-scaling-stroke" as const;

  return (
    <g className={className ? `hw-pen ${className}` : "hw-pen"}>
      <g transform="rotate(38) scale(0.72)">
        {/* feather vane */}
        <path
          {...line}
          vectorEffect={hairline}
          strokeWidth="1.15"
          d="M 2 -36 C -12 -48 -20 -66 -16 -86 C -12 -104 0 -120 14 -136 C 26 -122 36 -104 34 -84 C 32 -64 18 -46 2 -36 Z"
        />
        {/* shaft / rachis, from nib to feather tip */}
        <path
          {...line}
          vectorEffect={hairline}
          strokeWidth="1.15"
          d="M 0 -1 C 0 -34 2 -72 6 -104 C 8 -118 11 -128 14 -136"
        />
        {/* barbs, left of the shaft */}
        <g {...line} strokeWidth="0.8" opacity="0.75">
          <path vectorEffect={hairline} d="M 1 -52 C -5 -56 -10 -62 -13 -70" />
          <path vectorEffect={hairline} d="M 2 -66 C -4 -71 -9 -78 -12 -86" />
          <path vectorEffect={hairline} d="M 3 -80 C -2 -86 -6 -93 -8 -101" />
          <path vectorEffect={hairline} d="M 5 -95 C 1 -101 -2 -108 -2 -114" />
        </g>
        {/* barbs, right of the shaft */}
        <g {...line} strokeWidth="0.8" opacity="0.75">
          <path vectorEffect={hairline} d="M 3 -48 C 9 -53 15 -59 20 -67" />
          <path vectorEffect={hairline} d="M 4 -62 C 11 -68 18 -75 24 -84" />
          <path vectorEffect={hairline} d="M 5 -77 C 12 -83 19 -91 24 -100" />
          <path vectorEffect={hairline} d="M 7 -92 C 13 -98 18 -106 20 -113" />
        </g>
        {/* ferrule */}
        <path
          {...line}
          vectorEffect={hairline}
          strokeWidth="1"
          d="M -3.4 -27 L 3.4 -27 M -2.8 -31 L 2.8 -31"
        />
        {/* metal nib */}
        <path
          {...line}
          vectorEffect={hairline}
          strokeWidth="1.05"
          d="M 0 0 C -2.6 -5 -3.6 -12 -2.2 -18 L 0 -23 L 2.2 -18 C 3.6 -12 2.6 -5 0 0 Z"
        />
        <path {...line} vectorEffect={hairline} strokeWidth="0.8" d="M 0 -2.2 L 0 -14" />
      </g>
    </g>
  );
}
