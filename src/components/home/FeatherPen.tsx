/**
 * Original feather quill artwork. The nib tip sits exactly at local (0, 0),
 * and the group is tilted around that point, so GSAP's MotionPathPlugin can
 * place the pen by setting x/y and the tip always touches the stroke.
 */
export function FeatherPen({ className }: { className?: string }) {
  return (
    <g className={className ? `hw-pen ${className}` : "hw-pen"}>
      <g transform="rotate(38)">
        {/* soft shadow under the nib */}
        <ellipse cx="3" cy="2" rx="10" ry="3.2" fill="var(--ink)" opacity="0.16" />
        {/* feather vane */}
        <path
          d="M 1 -40 C -9 -48 -19 -62 -18 -80 C -17 -96 -8 -112 8 -130 C 17 -118 28 -108 31 -92 C 35 -76 28 -62 18 -53 C 11 -46 5 -41 1 -40 Z"
          fill="var(--oxblood)"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* deeper fold on the lower vane */}
        <path
          d="M 1 -42 C 8 -50 15 -60 20 -72 C 24 -82 24 -94 20 -106 C 26 -96 28 -82 25 -70 C 21 -58 13 -48 5 -42 Z"
          fill="var(--oxblood-deep)"
          opacity="0.55"
        />
        {/* barb lines */}
        <g
          fill="none"
          stroke="var(--gold-soft)"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.72"
        >
          <path d="M 0 -55 C -5 -59 -10 -64 -14 -72" />
          <path d="M 0 -67 C -6 -72 -11 -79 -15 -88" />
          <path d="M 0 -79 C -5 -85 -9 -93 -11 -102" />
          <path d="M 2 -50 C 9 -54 16 -60 22 -68" />
          <path d="M 2 -61 C 12 -66 20 -74 26 -84" />
          <path d="M 3 -73 C 14 -79 22 -88 28 -99" />
          <path d="M 4 -87 C 12 -93 19 -102 23 -112" />
        </g>
        {/* highlight along the left edge */}
        <path
          d="M -11 -72 C -11 -86 -5 -100 2 -112"
          fill="none"
          stroke="var(--paper-light)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.32"
        />
        {/* shaft / rachis */}
        <path
          d="M 0 -30 C 0 -52 -1 -78 3 -100 C 5 -112 7 -122 8 -130"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M 0 -32 C 0 -54 -1 -78 3 -100 C 5 -112 7 -122 8 -130"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* ferrule */}
        <path
          d="M -3.6 -25 L 3.6 -25 L 3 -35 L -3 -35 Z"
          fill="var(--gold)"
          stroke="var(--ink)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* metal nib */}
        <path
          d="M 0 0 C -3.2 -6 -4.4 -14 -2.4 -22 L 0 -27 L 2.4 -22 C 4.4 -14 3.2 -6 0 0 Z"
          fill="var(--gold-soft)"
          stroke="var(--ink)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M 0 -2.5 L 0 -17.5"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <circle cx="0" cy="-17.6" r="1.25" fill="var(--ink)" />
        <path
          d="M -1.6 -10 L -1.2 -20"
          fill="none"
          stroke="var(--paper-light)"
          strokeWidth="0.7"
          opacity="0.65"
        />
      </g>
    </g>
  );
}
