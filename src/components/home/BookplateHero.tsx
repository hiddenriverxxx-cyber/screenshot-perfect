/**
 * Original bookplate illustration, drawn by hand as vector shapes.
 * Palette comes from the homepage CSS tokens so it stays in step with the page.
 */
export function BookplateHero() {
  const cx = 260;
  const cy = 236;
  const rays = Array.from({ length: 40 }, (_, index) => {
    const angle = (index * 9 * Math.PI) / 180;
    const inner = index % 2 === 0 ? 50 : 62;
    const outer = index % 2 === 0 ? 270 : 230;
    return {
      x1: cx + Math.cos(angle) * inner,
      y1: cy + Math.sin(angle) * inner,
      x2: cx + Math.cos(angle) * outer,
      y2: cy + Math.sin(angle) * outer,
    };
  });

  const stars: [number, number, number][] = [
    [150, 148, 5],
    [372, 152, 5],
    [118, 236, 3.5],
    [404, 226, 3.5],
    [260, 110, 4],
  ];

  const leaves: [number, number, number, number][] = [
    [196, 478, -152, 0.95],
    [178, 468, -22, 0.95],
    [158, 452, -158, 0.9],
    [142, 434, -28, 0.9],
    [128, 412, -168, 0.84],
    [117, 388, -36, 0.84],
    [109, 362, -178, 0.78],
    [106, 336, -44, 0.78],
    [108, 310, -188, 0.72],
    [114, 286, -54, 0.72],
    [124, 264, -198, 0.66],
    [136, 246, -62, 0.62],
    [150, 232, -210, 0.58],
  ];

  return (
    <svg
      className="bookplate-hero"
      viewBox="0 0 520 650"
      role="img"
      aria-label="原创藏书票插画：一本摊开的旧书、羽毛笔、墨水瓶与月桂枝，下方饰带写着 EX LIBRIS"
    >
      <title>原创藏书票：EX LIBRIS</title>
      <defs>
        <linearGradient id="bp-plate" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="var(--paper-light)" />
          <stop offset="0.55" stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--paper-deep)" />
        </linearGradient>
        <radialGradient id="bp-sky" cx="50%" cy="34%" r="72%">
          <stop offset="0" stopColor="var(--paper-light)" />
          <stop offset="0.62" stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--paper-deep)" />
        </radialGradient>
        <linearGradient id="bp-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--sage)" />
          <stop offset="1" stopColor="var(--sage-deep)" />
        </linearGradient>
        <clipPath id="bp-oval-clip">
          <ellipse cx="260" cy="302" rx="174" ry="234" />
        </clipPath>
        <path id="bp-leaf" d="M 0 0 C 9 -13 25 -17 38 -10 C 27 3 12 8 0 0 Z" />
      </defs>

      {/* plate and rules */}
      <rect
        x="14"
        y="14"
        width="492"
        height="622"
        rx="9"
        fill="url(#bp-plate)"
        stroke="var(--ink)"
        strokeWidth="1.9"
      />
      <rect
        x="25"
        y="25"
        width="470"
        height="600"
        rx="6"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.3"
      />
      <rect
        x="31"
        y="31"
        width="458"
        height="588"
        rx="4"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.6"
        opacity="0.4"
      />

      {/* corner flourishes */}
      {[
        [46, 46, 1, 1],
        [474, 46, -1, 1],
        [46, 604, 1, -1],
        [474, 604, -1, -1],
      ].map(([x, y, sx, sy], index) => (
        <g
          key={index}
          transform={`translate(${x} ${y}) scale(${sx} ${sy})`}
          fill="none"
          stroke="var(--oxblood)"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M 0 24 C 0 11 11 0 24 0" />
          <path d="M 0 12 C 0 5 5 0 12 0" opacity="0.75" />
          <path d="M 9 9 L 17 17 M 17 9 L 9 17" stroke="var(--gold)" strokeWidth="1.1" />
          <circle cx="24" cy="24" r="2.2" fill="var(--gold)" stroke="none" />
        </g>
      ))}

      {/* running head */}
      <g fill="var(--ink)" fontFamily="'PT Sans', sans-serif" fontSize="8.5" letterSpacing="2.8">
        <text x="260" y="47" textAnchor="middle" opacity="0.78">
          PRIVATE EDITION · VOL. I
        </text>
      </g>
      <path d="M 106 43 L 142 43 M 378 43 L 414 43" stroke="var(--gold)" strokeWidth="1" />

      {/* oval medallion */}
      <ellipse
        cx="260"
        cy="302"
        rx="187"
        ry="247"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.8"
        strokeDasharray="1 7"
        strokeLinecap="round"
        opacity="0.55"
      />
      <ellipse
        cx="260"
        cy="302"
        rx="174"
        ry="234"
        fill="url(#bp-sky)"
        stroke="var(--oxblood)"
        strokeWidth="3.2"
      />
      <ellipse
        cx="260"
        cy="302"
        rx="164"
        ry="224"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.15"
      />

      <g clipPath="url(#bp-oval-clip)">
        {/* sun rays */}
        <g stroke="var(--gold)" strokeWidth="1.15" opacity="0.3">
          {rays.map((ray, index) => (
            <line key={index} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />
          ))}
        </g>
        <circle
          cx={cx}
          cy={cy}
          r="46"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1"
          opacity="0.45"
        />
        <circle
          cx={cx}
          cy={cy}
          r="58"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.8"
          strokeDasharray="2 6"
          opacity="0.5"
        />

        {/* stars */}
        {stars.map(([x, y, s], index) => (
          <path
            key={index}
            d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
            fill="var(--oxblood)"
            opacity="0.8"
          />
        ))}

        {/* laurel branches, mirrored */}
        {[false, true].map((mirror) => (
          <g
            key={mirror ? "right" : "left"}
            transform={mirror ? "translate(520 0) scale(-1 1)" : undefined}
          >
            <path
              d="M 222 486 C 170 476 118 428 104 358 C 96 316 102 276 126 240"
              fill="none"
              stroke="var(--sage-deep)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {leaves.map(([x, y, angle, scale], index) => (
              <use
                key={index}
                href="#bp-leaf"
                transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
                fill={index % 3 === 1 ? "var(--gold)" : "var(--sage)"}
                stroke="var(--ink)"
                strokeWidth="0.85"
                opacity="0.92"
              />
            ))}
            {/* tiny berries */}
            <circle cx="168" cy="452" r="3" fill="var(--oxblood)" />
            <circle cx="137" cy="410" r="2.7" fill="var(--oxblood)" />
            <circle cx="116" cy="356" r="2.4" fill="var(--oxblood)" />
          </g>
        ))}

        {/* open book — cover, pages, spine */}
        <g>
          <path
            d="M 252 416 C 205 386 142 380 92 398 L 86 508 C 140 490 205 496 252 526 Z"
            fill="var(--oxblood-deep)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 268 416 C 315 386 378 380 428 398 L 434 508 C 380 490 315 496 268 526 Z"
            fill="var(--oxblood-deep)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 254 408 C 210 380 148 374 100 390 L 94 492 C 146 476 208 484 254 512 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 266 408 C 310 380 372 374 420 390 L 426 492 C 374 476 312 484 266 512 Z"
            fill="var(--paper-light)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* page edges */}
          <path
            d="M 94 498 C 146 483 208 490 254 517"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.4"
          />
          <path
            d="M 94 503 C 146 489 208 495 252 521"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="0.8"
            opacity="0.5"
          />
          <path
            d="M 426 498 C 374 483 312 490 266 517"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.4"
          />
          <path
            d="M 426 503 C 374 489 312 495 268 521"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="0.8"
            opacity="0.5"
          />

          {/* text lines on the pages */}
          <g
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.46"
          >
            <path d="M 122 410 C 156 402 196 408 232 424" />
            <path d="M 118 424 C 154 416 196 422 232 439" />
            <path d="M 116 438 C 152 431 194 437 228 453" />
            <path d="M 114 452 C 146 446 182 451 212 464" />
            <path d="M 398 410 C 364 402 324 408 288 424" />
            <path d="M 402 424 C 366 416 324 422 288 439" />
            <path d="M 404 438 C 368 431 326 437 292 453" />
            <path d="M 406 452 C 374 446 340 451 312 463" />
          </g>
          <path
            d="M 312 463 C 324 458 334 450 344 438"
            fill="none"
            stroke="var(--oxblood)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* spine and ribbon marker */}
          <path
            d="M 254 408 C 258 434 258 486 254 512 L 266 512 C 262 486 262 434 266 408 Z"
            fill="var(--gold-soft)"
            stroke="var(--ink)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M 256 512 L 262 540 L 256 532 L 250 540 L 254 512 Z"
            fill="var(--oxblood)"
            stroke="var(--ink)"
            strokeWidth="1"
          />
        </g>

        {/* quill — shaft and two vane lobes */}
        <g>
          <path
            d="M 248 312 C 252 270 274 228 308 190 C 338 156 374 126 404 104 C 398 142 378 184 348 220 C 318 256 284 288 248 312 Z"
            fill="var(--oxblood)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 262 294 C 294 278 330 258 356 232 C 384 204 400 170 404 136 C 410 168 400 206 376 240 C 350 276 306 300 262 294 Z"
            fill="var(--oxblood-deep)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <g
            fill="none"
            stroke="var(--gold-soft)"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.72"
          >
            <path d="M 272 282 C 276 254 292 226 314 202" />
            <path d="M 288 264 C 300 258 316 248 330 234" />
            <path d="M 302 244 C 320 232 338 216 352 198" />
            <path d="M 320 222 C 338 208 356 190 370 170" />
            <path d="M 340 196 C 356 180 372 160 384 140" />
            <path d="M 360 166 C 372 152 384 134 392 118" />
          </g>
          <path
            d="M 136 488 C 180 420 250 302 318 204 C 348 160 374 130 402 102"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 138 486 C 182 418 252 300 320 202 C 350 158 376 128 402 102"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>

        {/* inkwell */}
        <g>
          <path
            d="M 112 486 C 108 506 110 526 120 538 L 150 538 C 160 526 162 506 158 486 Z"
            fill="url(#bp-glass)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 122 471 L 148 471 L 153 486 L 117 486 Z"
            fill="var(--sage)"
            stroke="var(--ink)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M 124 458 L 146 458 L 149 472 L 121 472 Z"
            fill="var(--gold)"
            stroke="var(--ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 121 500 C 119 512 121 524 126 533"
            fill="none"
            stroke="var(--paper-light)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M 136 500 L 146 512 L 136 524 L 126 512 Z"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1"
            opacity="0.9"
          />
          <path d="M 136 505 L 141 512 L 136 519 L 131 512 Z" fill="var(--oxblood)" />
        </g>
      </g>

      {/* ribbon banner */}
      <g>
        <path
          d="M 86 554 L 58 542 L 70 578 L 58 614 L 86 602 Z"
          fill="var(--oxblood-deep)"
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M 434 554 L 462 542 L 450 578 L 462 614 L 434 602 Z"
          fill="var(--oxblood-deep)"
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M 86 554 L 434 554 L 456 578 L 434 602 L 86 602 L 64 578 Z"
          fill="var(--oxblood)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 86 554 L 100 578 L 86 602 M 434 554 L 420 578 L 434 602"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.1"
          opacity="0.55"
        />
        <path
          d="M 74 578 L 446 578"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.9"
          opacity="0.55"
        />
        <text
          x="260"
          y="589"
          textAnchor="middle"
          fill="var(--paper-light)"
          fontFamily="'Abril Fatface', serif"
          fontSize="31"
          letterSpacing="5"
        >
          EX LIBRIS
        </text>
        <circle cx="108" cy="578" r="2.2" fill="var(--gold-soft)" />
        <circle cx="412" cy="578" r="2.2" fill="var(--gold-soft)" />
      </g>

      <text
        x="260"
        y="625"
        textAnchor="middle"
        fill="var(--ink)"
        fontFamily="'PT Sans', sans-serif"
        fontSize="8.5"
        letterSpacing="2.4"
        opacity="0.68"
      >
        PLACEHOLDER PRESS · PLATE No. 01
      </text>
    </svg>
  );
}
