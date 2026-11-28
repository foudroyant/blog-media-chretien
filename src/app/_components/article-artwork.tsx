import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ArtworkTheme = {
  bg: string;
  ink: string;
  accent: string;
  soft: string;
};

const THEMES: Record<string, ArtworkTheme> = {
  restoration: { bg: "#14523B", ink: "#F7F3EA", accent: "#F2D08A", soft: "#2F6B52" },
  consecration: { bg: "#EFE6D5", ink: "#14231B", accent: "#A9543A", soft: "#D8CBB2" },
  mountain: { bg: "#0C3528", ink: "#F7F3EA", accent: "#D9A441", soft: "#1C4A38" },
  combat: { bg: "#A9543A", ink: "#FBF8F1", accent: "#F2D08A", soft: "#8E432F" },
  grace: { bg: "#F7F3EA", ink: "#14231B", accent: "#14523B", soft: "#E3D8C3" },
  spirit: { bg: "#F2D08A", ink: "#14231B", accent: "#14523B", soft: "#E7BE68" },
  eye: { bg: "#14231B", ink: "#F7F3EA", accent: "#F2D08A", soft: "#2B3C32" },
  doves: { bg: "#F7F3EA", ink: "#14523B", accent: "#D9A441", soft: "#E3D8C3" },
  wine: { bg: "#0C3528", ink: "#F7F3EA", accent: "#D9A441", soft: "#1C4A38" },
  dreams: { bg: "#14523B", ink: "#F7F3EA", accent: "#F2D08A", soft: "#2F6B52" },
  hands: { bg: "#F7F3EA", ink: "#14231B", accent: "#A9543A", soft: "#E3D8C3" },
  hope: { bg: "#F2D08A", ink: "#14231B", accent: "#14523B", soft: "#E7BE68" },
  path: { bg: "#EFE6D5", ink: "#14231B", accent: "#14523B", soft: "#D8CBB2" },
  church: { bg: "#14523B", ink: "#F7F3EA", accent: "#F2D08A", soft: "#2F6B52" },
  humility: { bg: "#F7F3EA", ink: "#14231B", accent: "#D9A441", soft: "#E3D8C3" },
  portrait: { bg: "#14231B", ink: "#F7F3EA", accent: "#D9A441", soft: "#2B3C32" },
  scroll: { bg: "#EFE6D5", ink: "#14231B", accent: "#A9543A", soft: "#D8CBB2" },
  seed: { bg: "#F7F3EA", ink: "#14523B", accent: "#D9A441", soft: "#E3D8C3" },
  water: { bg: "#14523B", ink: "#F7F3EA", accent: "#F2D08A", soft: "#2F6B52" },
  light: { bg: "#F2D08A", ink: "#14231B", accent: "#A9543A", soft: "#E7BE68" },
  default: { bg: "#EFE6D5", ink: "#14231B", accent: "#14523B", soft: "#D8CBB2" },
};

type Props = {
  variant?: string;
  label?: string;
  reference?: string;
  className?: string;
  /** Affiche le grand numéro de prédication (180, 181, etc.) */
  showNumber?: boolean;
};

function Dots({ color }: { color: string }) {
  const dots: ReactNode[] = [];

  for (let x = 0; x < 12; x += 1) {
    for (let y = 0; y < 8; y += 1) {
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={44 + x * 26}
          cy={96 + y * 26}
          r={1.2}
          fill={color}
          opacity={0.16}
        />,
      );
    }
  }

  return <g>{dots}</g>;
}

function Motif({
  variant,
  bg,
  ink,
  accent,
  soft,
}: {
  variant: string;
  bg: string;
  ink: string;
  accent: string;
  soft: string;
}) {
  switch (variant) {
    case "restoration":
      return (
        <g>
          <circle cx={568} cy={220} r={120} fill="none" stroke={accent} strokeWidth={2} opacity={0.9} />
          <circle cx={568} cy={220} r={90} fill="none" stroke={accent} strokeWidth={1} opacity={0.5} />
          <circle cx={568} cy={220} r={56} fill={accent} opacity={0.9} />
          {Array.from({ length: 12 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 12;
            const x1 = 568 + Math.cos(angle) * 132;
            const y1 = 220 + Math.sin(angle) * 132;
            const x2 = 568 + Math.cos(angle) * 176;
            const y2 = 220 + Math.sin(angle) * 176;
            return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth={2} opacity={0.55} />;
          })}
          <path d="M44 420 C 180 360, 320 470, 470 408 S 690 350, 756 400" fill="none" stroke={ink} strokeWidth={1.2} opacity={0.45} />
          <path d="M44 450 C 180 390, 320 500, 470 438 S 690 380, 756 430" fill="none" stroke={ink} strokeWidth={1} opacity={0.22} />
          <rect x={44} y={400} width={8} height={8} fill={accent} />
        </g>
      );
    case "consecration":
      return (
        <g>
          {Array.from({ length: 6 }).map((_, index) => (
            <g key={index}>
              <rect
                x={170 + index * 72}
                y={430 - index * 42}
                width={52}
                height={42 + index * 42}
                fill={index % 2 === 0 ? accent : soft}
                opacity={index % 2 === 0 ? 0.9 : 0.55}
              />
              <line
                x1={196 + index * 72}
                y1={430 - index * 42}
                x2={196 + index * 72}
                y2={120}
                stroke={ink}
                strokeWidth={0.8}
                opacity={0.18}
              />
            </g>
          ))}
          <circle cx={610} cy={172} r={54} fill="none" stroke={ink} strokeWidth={1.4} opacity={0.5} />
          <circle cx={610} cy={172} r={30} fill={accent} opacity={0.75} />
          <path d="M120 462 H 700" stroke={ink} strokeWidth={1.5} opacity={0.35} />
        </g>
      );
    case "mountain":
      return (
        <g>
          <circle cx={606} cy={168} r={48} fill={accent} opacity={0.95} />
          <polygon points="44,468 238,238 392,468" fill={soft} opacity={0.95} />
          <polygon points="250,468 438,192 626,468" fill={ink} opacity={0.18} />
          <polygon points="430,468 606,286 756,468" fill={accent} opacity={0.35} />
          <path d="M44 468 H 756" stroke={accent} strokeWidth={1.5} opacity={0.7} />
          <path d="M238 238 L 278 292 L 254 292 L 226 262" fill={accent} opacity={0.8} />
        </g>
      );
    case "combat":
      return (
        <g>
          <circle cx={400} cy={286} r={150} fill="none" stroke={accent} strokeWidth={2} opacity={0.8} />
          <circle cx={400} cy={286} r={94} fill="none" stroke={accent} strokeWidth={1} opacity={0.45} />
          <line x1={160} y1={440} x2={640} y2={132} stroke={accent} strokeWidth={10} opacity={0.65} />
          <line x1={160} y1={132} x2={640} y2={440} stroke={ink} strokeWidth={2} opacity={0.5} />
          <rect x={368} y={254} width={64} height={64} fill={accent} opacity={0.9} transform="rotate(45 400 286)" />
          <circle cx={400} cy={286} r={12} fill={ink} />
        </g>
      );
    case "grace":
      return (
        <g>
          <circle cx={318} cy={268} r={132} fill={accent} opacity={0.24} />
          <circle cx={470} cy={268} r={132} fill={accent} opacity={0.18} />
          <circle cx={394} cy={196} r={132} fill={soft} opacity={0.4} />
          <circle cx={394} cy={286} r={72} fill="none" stroke={accent} strokeWidth={1.4} opacity={0.8} />
          <path d="M180 452 H 620" stroke={ink} strokeWidth={1} opacity={0.25} />
          <path d="M180 468 H 620" stroke={ink} strokeWidth={1} opacity={0.12} />
        </g>
      );
    case "spirit":
      return (
        <g>
          {Array.from({ length: 9 }).map((_, index) => (
            <line
              key={index}
              x1={400}
              y1={70}
              x2={190 + index * 52}
              y2={400}
              stroke={accent}
              strokeWidth={1.4}
              opacity={0.35}
            />
          ))}
          <circle cx={400} cy={112} r={38} fill={accent} opacity={0.9} />
          <path
            d="M300 312 C 340 268, 386 276, 402 316 C 418 276, 464 268, 504 312 C 470 338, 430 348, 402 384 C 374 348, 334 338, 300 312 Z"
            fill={accent}
            opacity={0.9}
          />
          <path d="M402 384 V 456" stroke={accent} strokeWidth={2} opacity={0.7} />
        </g>
      );
    case "eye":
      return (
        <g>
          <ellipse cx={400} cy={286} rx={220} ry={110} fill="none" stroke={accent} strokeWidth={1.5} opacity={0.6} />
          <ellipse cx={400} cy={286} rx={150} ry={72} fill="none" stroke={accent} strokeWidth={1.5} opacity={0.8} />
          <ellipse cx={400} cy={286} rx={78} ry={38} fill="none" stroke={accent} strokeWidth={2} />
          <circle cx={400} cy={286} r={22} fill={accent} />
          <circle cx={400} cy={286} r={7} fill={ink} />
          <path d="M100 286 H 160 M 640 286 H 700" stroke={accent} strokeWidth={2} opacity={0.55} />
        </g>
      );
    case "doves":
      return (
        <g>
          <path d="M170 332 C 250 238, 354 246, 400 330 C 446 246, 550 238, 630 332 C 532 368, 460 382, 400 452 C 340 382, 268 368, 170 332 Z" fill="none" stroke={accent} strokeWidth={5} opacity={0.85} />
          <path d="M400 330 C 366 292, 336 292, 306 310" fill="none" stroke={ink} strokeWidth={2} opacity={0.55} />
          <path d="M400 330 C 434 292, 464 292, 494 310" fill="none" stroke={ink} strokeWidth={2} opacity={0.55} />
          <circle cx={400} cy={330} r={18} fill={accent} />
          <path d="M400 452 V 496" stroke={ink} strokeWidth={2} opacity={0.4} />
        </g>
      );
    case "wine":
      return (
        <g>
          <path d="M356 130 H 444 L 432 222 C 490 250, 512 300, 512 354 C 512 416, 468 452, 400 452 C 332 452, 288 416, 288 354 C 288 300, 310 250, 368 222 Z" fill="none" stroke={accent} strokeWidth={3} opacity={0.85} />
          <path d="M356 130 H 444" stroke={accent} strokeWidth={8} />
          <path d="M332 350 C 366 330, 434 330, 468 350 C 456 396, 432 418, 400 418 C 368 418, 344 396, 332 350 Z" fill={accent} opacity={0.75} />
          {[0, 1, 2, 3].map((index) => (
            <circle key={index} cx={356 + index * 30} cy={474} r={13} fill={accent} opacity={0.55 + index * 0.1} />
          ))}
        </g>
      );
    case "dreams":
      return (
        <g>
          <circle cx={548} cy={236} r={106} fill={accent} opacity={0.92} />
          <circle cx={590} cy={206} r={94} fill={bg} />
          <circle cx={250} cy={178} r={6} fill={accent} opacity={0.8} />
          <circle cx={310} cy={132} r={4} fill={accent} opacity={0.6} />
          <circle cx={190} cy={250} r={4} fill={accent} opacity={0.5} />
          {[0, 1, 2, 3].map((index) => (
            <path
              key={index}
              d={`M120 ${386 + index * 26} C 210 ${356 + index * 26}, 280 ${416 + index * 26}, 370 ${386 + index * 26} S 550 ${356 + index * 26}, 680 ${390 + index * 26}`}
              fill="none"
              stroke={ink}
              strokeWidth={1.4}
              opacity={0.35 - index * 0.05}
            />
          ))}
        </g>
      );
    case "hands":
      return (
        <g>
          {Array.from({ length: 7 }).map((_, index) => (
            <path
              key={index}
              d={`M${220 + index * 54} 476 C ${238 + index * 54} 392, ${220 + index * 54} 330, ${250 + index * 54} 244`}
              fill="none"
              stroke={index % 2 === 0 ? accent : ink}
              strokeWidth={index % 2 === 0 ? 4 : 2}
              opacity={0.55}
              strokeLinecap="round"
            />
          ))}
          <path d="M180 476 H 620" stroke={ink} strokeWidth={2} opacity={0.4} />
          <circle cx={400} cy={168} r={36} fill={accent} opacity={0.75} />
        </g>
      );
    case "hope":
      return (
        <g>
          <path d="M44 372 H 756" stroke={ink} strokeWidth={2} opacity={0.55} />
          <circle cx={572} cy={172} r={26} fill={accent} />
          {Array.from({ length: 8 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 8;
            return (
              <line
                key={index}
                x1={572 + Math.cos(angle) * 38}
                y1={172 + Math.sin(angle) * 38}
                x2={572 + Math.cos(angle) * 62}
                y2={172 + Math.sin(angle) * 62}
                stroke={accent}
                strokeWidth={2}
                opacity={0.65}
              />
            );
          })}
          <path d="M44 452 C 180 390, 296 440, 400 402 S 610 360, 756 420" fill="none" stroke={ink} strokeWidth={1.2} opacity={0.35} />
          <path d="M44 486 C 180 424, 296 474, 400 436 S 610 394, 756 454" fill="none" stroke={ink} strokeWidth={1} opacity={0.2} />
        </g>
      );
    case "path":
      return (
        <g>
          <path d="M150 500 C 230 430, 120 372, 250 314 C 380 256, 290 196, 420 150 C 510 118, 560 104, 650 84" fill="none" stroke={accent} strokeWidth={26} opacity={0.25} strokeLinecap="round" />
          <path d="M150 500 C 230 430, 120 372, 250 314 C 380 256, 290 196, 420 150 C 510 118, 560 104, 650 84" fill="none" stroke={accent} strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
          <circle cx={650} cy={84} r={16} fill={accent} />
          <circle cx={150} cy={500} r={8} fill={ink} opacity={0.6} />
        </g>
      );
    case "church":
      return (
        <g>
          {[0, 1, 2].map((index) => (
            <g key={index}>
              <path
                d={`M${210 + index * 150} 456 V ${300 - index * 20} A ${58 + index * 10} ${58 + index * 10} 0 0 1 ${326 + index * 150} ${300 - index * 20} V 456`}
                fill="none"
                stroke={accent}
                strokeWidth={2.5}
                opacity={0.8}
              />
              <line x1={210 + index * 150} y1={456} x2={326 + index * 150} y2={456} stroke={accent} strokeWidth={2} opacity={0.6} />
            </g>
          ))}
          <path d="M120 456 H 700" stroke={ink} strokeWidth={2} opacity={0.4} />
          <circle cx={400} cy={126} r={28} fill={accent} opacity={0.85} />
        </g>
      );
    case "humility":
      return (
        <g>
          <circle cx={400} cy={286} r={190} fill="none" stroke={accent} strokeWidth={1} opacity={0.35} />
          <circle cx={400} cy={286} r={120} fill="none" stroke={accent} strokeWidth={1} opacity={0.25} />
          <circle cx={400} cy={352} r={18} fill={accent} />
          <path d="M400 334 V 226" stroke={accent} strokeWidth={2} opacity={0.6} />
          <circle cx={400} cy={226} r={8} fill={accent} opacity={0.7} />
          <Dots color={accent} />
        </g>
      );
    case "portrait":
      return (
        <g>
          <circle cx={400} cy={280} r={170} fill={soft} opacity={0.35} />
          <path
            d="M330 430 C 316 372, 328 330, 344 300 C 330 270, 334 232, 360 214 C 388 194, 430 204, 444 232 C 450 246, 448 262, 440 274 C 458 278, 458 294, 444 302 L 430 306 C 432 330, 428 352, 420 368 L 432 430"
            fill="none"
            stroke={accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path d="M344 300 C 366 310, 390 312, 414 304" fill="none" stroke={accent} strokeWidth={2} opacity={0.7} />
          <circle cx={420} cy={252} r={4} fill={accent} />
          <path d="M250 486 H 550" stroke={accent} strokeWidth={1} opacity={0.4} />
        </g>
      );
    case "scroll":
      return (
        <g>
          <rect x={196} y={122} width={408} height={324} rx={18} fill="none" stroke={accent} strokeWidth={2.5} opacity={0.85} />
          <rect x={220} y={150} width={360} height={268} rx={10} fill={soft} opacity={0.28} />
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
            <line key={index} x1={250} y1={184 + index * 32} x2={index % 3 === 0 ? 470 : 550} y2={184 + index * 32} stroke={accent} strokeWidth={1.4} opacity={0.45} />
          ))}
          <path d="M196 122 C 168 122, 168 170, 196 170" fill="none" stroke={accent} strokeWidth={2.5} />
          <path d="M604 446 C 632 446, 632 398, 604 398" fill="none" stroke={accent} strokeWidth={2.5} />
        </g>
      );
    case "seed":
      return (
        <g>
          <ellipse cx={400} cy={330} rx={34} ry={46} fill={accent} transform="rotate(-24 400 330)" />
          <path d="M400 376 V 470" stroke={accent} strokeWidth={3} />
          <path d="M400 410 C 360 398, 336 416, 320 446" fill="none" stroke={accent} strokeWidth={2} opacity={0.7} />
          <path d="M400 426 C 440 414, 464 432, 480 462" fill="none" stroke={accent} strokeWidth={2} opacity={0.7} />
          <path d="M400 300 C 380 268, 390 240, 414 222" fill="none" stroke={accent} strokeWidth={2} opacity={0.6} />
          <circle cx={420} cy={216} r={8} fill={accent} />
          <path d="M150 486 H 650" stroke={ink} strokeWidth={1.4} opacity={0.35} />
        </g>
      );
    case "water":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <path
              key={index}
              d={`M60 ${170 + index * 52} C 160 ${130 + index * 52}, 250 ${210 + index * 52}, 350 ${170 + index * 52} S 540 ${130 + index * 52}, 740 ${170 + index * 52}`}
              fill="none"
              stroke={index % 2 === 0 ? accent : ink}
              strokeWidth={index % 2 === 0 ? 3 : 1.4}
              opacity={0.62 - index * 0.07}
            />
          ))}
          <circle cx={630} cy={128} r={34} fill={accent} opacity={0.7} />
        </g>
      );
    case "light":
      return (
        <g>
          <circle cx={400} cy={270} r={84} fill={accent} opacity={0.9} />
          {Array.from({ length: 16 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 16;
            return (
              <line
                key={index}
                x1={400 + Math.cos(angle) * 106}
                y1={270 + Math.sin(angle) * 106}
                x2={400 + Math.cos(angle) * 168}
                y2={270 + Math.sin(angle) * 168}
                stroke={accent}
                strokeWidth={index % 2 === 0 ? 3 : 1.4}
                opacity={0.6}
              />
            );
          })}
          <circle cx={400} cy={270} r={180} fill="none" stroke={ink} strokeWidth={1} opacity={0.18} />
        </g>
      );
    default:
      return (
        <g>
          <circle cx={400} cy={286} r={150} fill="none" stroke={accent} strokeWidth={2} opacity={0.7} />
          <circle cx={400} cy={286} r={96} fill="none" stroke={accent} strokeWidth={1} opacity={0.4} />
          <circle cx={400} cy={286} r={28} fill={accent} opacity={0.8} />
          <path d="M160 458 H 640" stroke={ink} strokeWidth={1.4} opacity={0.35} />
        </g>
      );
  }
}

export function ArticleArtwork({
  variant = "default",
  label,
  reference,
  className,
  showNumber = true,
}: Props) {
  const theme = THEMES[variant] ?? THEMES.default;
  const number = label?.match(/\d+/)?.[0];
  const style = {
    "--art-bg": theme.bg,
    "--art-ink": theme.ink,
    "--art-accent": theme.accent,
    "--art-soft": theme.soft,
    backgroundColor: theme.bg,
  } as CSSProperties;

  return (
    <div
      className={cn(
        "artwork relative isolate h-full w-full overflow-hidden",
        className,
      )}
      style={style}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 560"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        focusable="false"
      >
        <rect width="800" height="560" fill={theme.bg} />
        <Motif
          variant={variant}
          bg={theme.bg}
          ink={theme.ink}
          accent={theme.accent}
          soft={theme.soft}
        />

        <line
          x1={44}
          y1={74}
          x2={756}
          y2={74}
          stroke={theme.ink}
          strokeWidth={1}
          opacity={0.25}
        />

        <text
          x={44}
          y={52}
          fill={theme.ink}
          fontSize={11}
          letterSpacing={3.2}
          fontFamily="var(--font-sans), sans-serif"
          fontWeight={700}
          opacity={0.85}
        >
          MEDIA CHRÉTIEN
        </text>

        {label ? (
          <text
            x={756}
            y={52}
            fill={theme.ink}
            fontSize={11}
            letterSpacing={2.4}
            textAnchor="end"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight={700}
            opacity={0.75}
          >
            {label.toUpperCase()}
          </text>
        ) : null}

        {showNumber && number ? (
          <text
            x={756}
            y={500}
            fill={theme.ink}
            fontSize={150}
            textAnchor="end"
            fontFamily="var(--font-display), Georgia, serif"
            fontWeight={600}
            opacity={0.12}
          >
            {number}
          </text>
        ) : null}

        {reference ? (
          <text
            x={44}
            y={522}
            fill={theme.ink}
            fontSize={12}
            fontFamily="var(--font-sans), sans-serif"
            opacity={0.7}
          >
            {reference.length > 62 ? `${reference.slice(0, 61)}…` : reference}
          </text>
        ) : null}
      </svg>

      <div className="artwork-grain" />
    </div>
  );
}
