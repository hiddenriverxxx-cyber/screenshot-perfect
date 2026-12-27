/** Small original ornaments shared by the homepage. */

export function HeaderMark() {
  return (
    <svg className="header-mark" viewBox="0 0 44 44" aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20.5"
        fill="var(--paper-light)"
        stroke="var(--gold)"
        strokeWidth="1.2"
      />
      <circle
        cx="22"
        cy="22"
        r="17"
        fill="none"
        stroke="var(--oxblood)"
        strokeWidth="0.8"
        strokeDasharray="1 4"
      />
      <path
        d="M 10 24 C 14 21 18 21 22 24 L 22 33 C 18 30 14 30 10 32 Z"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 34 24 C 30 21 26 21 22 24 L 22 33 C 26 30 30 30 34 32 Z"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M 22 24 L 22 33" stroke="var(--ink)" strokeWidth="1.1" />
      <path
        d="M 25 23 C 28 17 31 12 35 9 C 35 15 33 20 29 23 Z"
        fill="var(--oxblood)"
        stroke="var(--ink)"
        strokeWidth="0.9"
      />
      <path
        d="M 25 23 C 28 19 31 15 34 11"
        fill="none"
        stroke="var(--gold-soft)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function Fleuron({ className = "" }: { className?: string }) {
  return (
    <svg className={`fleuron ${className}`} viewBox="0 0 260 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M 10 16 L 102 16" opacity="0.55" />
        <path d="M 158 16 L 250 16" opacity="0.55" />
        <path
          d="M 88 16 C 94 8 102 6 108 8 C 104 13 98 16 92 16"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path
          d="M 172 16 C 166 8 158 6 152 8 C 156 13 162 16 168 16"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path d="M 78 16 L 84 11 L 90 16 L 84 21 Z" fill="currentColor" fillOpacity="0.22" />
        <path d="M 182 16 L 176 11 L 170 16 L 176 21 Z" fill="currentColor" fillOpacity="0.22" />
      </g>
      <path
        d="M 130 3 L 140 16 L 130 29 L 120 16 Z"
        fill="var(--oxblood)"
        stroke="var(--ink)"
        strokeWidth="1"
      />
      <path d="M 130 9 L 134 16 L 130 23 L 126 16 Z" fill="var(--gold-soft)" />
      <circle cx="60" cy="16" r="2.2" fill="var(--gold)" />
      <circle cx="200" cy="16" r="2.2" fill="var(--gold)" />
    </svg>
  );
}

export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <svg className={`wax-seal ${className}`} viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M 48 4 C 53 4 56 8 60 9 C 64 10 69 8 73 11 C 76 14 76 19 79 22 C 82 26 88 28 89 33 C 90 38 87 42 88 46 C 89 51 92 55 90 60 C 88 65 83 67 82 71 C 80 76 82 82 77 85 C 73 88 68 86 64 88 C 60 90 57 94 52 93 C 47 93 44 89 40 89 C 35 89 31 93 26 91 C 22 89 21 84 17 81 C 13 79 7 78 5 73 C 4 68 7 64 6 59 C 6 55 2 51 3 46 C 4 41 9 38 10 34 C 11 29 9 24 13 20 C 17 16 22 18 26 15 C 30 12 32 6 37 5 C 41 4 44 8 48 4 Z"
        fill="var(--oxblood)"
        stroke="var(--oxblood-deep)"
        strokeWidth="1.6"
      />
      <circle
        cx="48"
        cy="48"
        r="31"
        fill="none"
        stroke="var(--gold-soft)"
        strokeWidth="1.2"
        opacity="0.75"
      />
      <circle
        cx="48"
        cy="48"
        r="26.5"
        fill="none"
        stroke="var(--paper-light)"
        strokeWidth="0.8"
        strokeDasharray="1.5 4"
        opacity="0.55"
      />
      <text
        x="48"
        y="56"
        textAnchor="middle"
        fontFamily="'Abril Fatface', serif"
        fontSize="25"
        fill="var(--paper-light)"
        letterSpacing="1"
      >
        EX
      </text>
      <path
        d="M 25 27 C 32 19 42 15 52 15"
        fill="none"
        stroke="var(--paper-light)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.22"
      />
    </svg>
  );
}

type VignetteKind = "candle" | "inkwell" | "tea";

/** Three original mini bookplates used on the sample shelf cards. */
export function ShelfVignette({ kind }: { kind: VignetteKind }) {
  return (
    <svg className="shelf-vignette" viewBox="0 0 180 140" aria-hidden="true">
      <circle
        cx="90"
        cy="70"
        r="62"
        fill="var(--paper-light)"
        stroke="var(--gold)"
        strokeWidth="1.1"
      />
      <circle
        cx="90"
        cy="70"
        r="56"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.7"
        strokeDasharray="1 5"
        opacity="0.55"
      />
      {kind === "candle" && (
        <g>
          <circle cx="90" cy="38" r="20" fill="var(--gold)" opacity="0.14" />
          <rect
            x="46"
            y="96"
            width="88"
            height="13"
            rx="2.5"
            fill="var(--oxblood)"
            stroke="var(--ink)"
            strokeWidth="1.7"
          />
          <path
            d="M 54 99 L 126 99 M 54 106 L 126 106"
            stroke="var(--gold-soft)"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <rect
            x="54"
            y="83"
            width="72"
            height="13"
            rx="2.5"
            fill="var(--sage)"
            stroke="var(--ink)"
            strokeWidth="1.7"
          />
          <path
            d="M 61 86 L 119 86 M 61 93 L 119 93"
            stroke="var(--paper-light)"
            strokeWidth="0.9"
            opacity="0.55"
          />
          <rect
            x="80"
            y="46"
            width="20"
            height="37"
            rx="3"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.7"
          />
          <path
            d="M 80 51 C 84 55 83 61 82 65 C 80 61 80 56 80 51 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="0.8"
          />
          <path
            d="M 100 49 C 97 54 97 59 99 63 C 101 58 101 53 100 49 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="0.8"
          />
          <path d="M 90 45 L 90 38" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M 90 37 C 84 31 85 24 90 16 C 95 24 96 31 90 37 Z"
            fill="var(--gold)"
            stroke="var(--ink)"
            strokeWidth="1.3"
          />
          <path d="M 90 34 C 87 30 88 26 90 22 C 92 26 93 30 90 34 Z" fill="var(--oxblood)" />
          <path
            d="M 60 66 L 60 70 M 58 68 L 62 68 M 122 56 L 122 60 M 120 58 L 124 58"
            stroke="var(--gold)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="70" cy="38" r="1.8" fill="var(--gold)" />
          <circle cx="112" cy="44" r="1.5" fill="var(--oxblood)" />
        </g>
      )}
      {kind === "inkwell" && (
        <g>
          <path
            d="M 42 106 C 54 100 66 100 76 106 L 76 114 C 64 108 54 108 42 112 Z"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 42 99 C 54 93 66 93 76 99 L 76 105 C 64 99 54 99 42 105 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 47 103 C 55 100 63 100 71 103"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="0.9"
            opacity="0.45"
          />
          <path
            d="M 64 84 C 61 94 63 104 70 112 L 100 112 C 107 104 109 94 106 84 Z"
            fill="var(--sage)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 72 75 L 98 75 L 103 85 L 67 85 Z"
            fill="var(--sage-deep)"
            stroke="var(--ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 74 64 L 96 64 L 99 76 L 71 76 Z"
            fill="var(--gold)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 70 91 C 69 98 71 104 75 108"
            fill="none"
            stroke="var(--paper-light)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M 85 88 L 96 98 L 85 108 L 74 98 Z"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1"
          />
          <path d="M 85 92 L 90 98 L 85 104 L 80 98 Z" fill="var(--oxblood)" />
          {/* quill rising out of the well */}
          <path
            d="M 88 76 C 98 62 112 46 132 32"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 102 60 C 102 46 110 36 126 26 C 128 36 126 48 118 56 C 112 62 106 64 102 60 Z"
            fill="var(--oxblood)"
            stroke="var(--ink)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M 104 58 C 110 48 118 40 126 32 M 108 56 L 112 46 M 114 50 L 118 42 M 110 48 L 118 48"
            fill="none"
            stroke="var(--gold-soft)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M 52 72 L 52 76 M 50 74 L 54 74 M 122 70 L 122 74 M 120 72 L 124 72"
            stroke="var(--gold)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      )}
      {kind === "tea" && (
        <g>
          <rect
            x="48"
            y="101"
            width="84"
            height="13"
            rx="2.5"
            fill="var(--sage)"
            stroke="var(--ink)"
            strokeWidth="1.7"
          />
          <path
            d="M 55 104 L 125 104 M 55 111 L 125 111"
            stroke="var(--paper-light)"
            strokeWidth="0.9"
            opacity="0.55"
          />
          <ellipse
            cx="90"
            cy="96"
            rx="40"
            ry="7"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
          <path
            d="M 66 64 L 114 64 C 113 82 105 94 90 94 C 75 94 67 82 66 64 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 112 70 C 126 68 128 84 110 86"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="90"
            cy="64"
            rx="24"
            ry="5.5"
            fill="var(--oxblood)"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
          <path
            d="M 72 64 C 80 61 100 61 108 64"
            fill="none"
            stroke="var(--gold-soft)"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M 78 80 C 84 84 96 84 102 80"
            fill="none"
            stroke="var(--oxblood)"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.8"
          />
          <g fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
            <path d="M 82 55 C 78 49 86 45 82 38" />
            <path d="M 91 54 C 87 47 95 43 91 35" />
            <path d="M 100 55 C 96 49 104 45 100 39" />
          </g>
          <path
            d="M 130 58 C 138 50 140 40 136 30 C 144 36 146 48 138 58 Z"
            fill="var(--gold)"
            stroke="var(--ink)"
            strokeWidth="1.1"
            opacity="0.9"
          />
          <path
            d="M 44 62 L 44 66 M 42 64 L 46 64"
            stroke="var(--gold)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
