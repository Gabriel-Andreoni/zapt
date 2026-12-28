"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const ink = "#10182b";
const white = "#ffffff";
const lime = "#b9e532";
const cyan = "#18a8e8";
const blue = "#0554f2";
const red = "#fb2424";

const outline = {
  stroke: ink,
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Área da tela, no sistema de coordenadas do desenho. */
const screen = { x: 140, y: 138, width: 276, height: 250 };

const bars = [white, lime, cyan, blue, red, white];
const lowerBars = [blue, white, cyan];

/** Contornos em pixels: cada caractere tem 4 × 5 quadrados de 10 unidades. */
const digits = {
  "4": "M0 0h10v20h20v-20h10v50h-10v-20h-30z",
  "0": "M0 0h40v50h-40zM10 10v30h20v-30z",
};

/** Chuvisco fixo: a mesma sequência no servidor e no navegador. */
const noise = (() => {
  let seed = 7;
  const next = (max: number) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return Math.floor((seed / 2147483648) * max);
  };
  const colors = [white, "#8fa0bf", "#4b5b7c"];

  return Array.from({ length: 175 }, (_, index) => ({
    x: screen.x + next(27) * 10,
    y: screen.y + Math.floor(index / 7) * 10,
    width: [10, 20, 30, 50][next(4)],
    fill: colors[next(3)],
  }));
})();

function ColorBars() {
  return (
    <>
      {bars.map((fill, index) => (
        <rect
          key={index}
          x={screen.x + index * 46}
          y={screen.y}
          width={47}
          height={screen.height}
          fill={fill}
        />
      ))}
      {lowerBars.map((fill, index) => (
        <rect
          key={index}
          x={screen.x + index * 92}
          y={346}
          width={93}
          height={44}
          fill={fill}
        />
      ))}
    </>
  );
}

function Static() {
  return (
    <>
      <rect {...screen} fill={ink} />
      {noise.map((block, index) => (
        <rect key={index} {...block} height={10} />
      ))}
    </>
  );
}

function ZaptLogo() {
  return (
    <>
      <rect {...screen} fill={white} />
      <g transform="translate(200 146) scale(1.3)">
        <path d="M42 4 80 39 43 74 7 39Z" fill={red} />
        <path d="M79 38 116 74 46 140 9 104Z" fill={lime} />
        <path d="M80 107 116 141 81 173 46 140Z" fill="#1499de" />
      </g>
    </>
  );
}

const channels = [ColorBars, Static, ZaptLogo];

/** TV antiga da página 404. O botão verde troca de canal. */
export function TvIllustration({ className }: { className?: string }) {
  const [turns, setTurns] = useState(0);
  const screenId = useId();
  const Channel = channels[turns % channels.length];

  return (
    <div className={cn("relative", className)}>
      <svg
        viewBox="30 -8 530 488"
        role="img"
        aria-label="Televisão antiga com o número 404 na tela"
        className="block h-auto w-full"
      >
        <path d="M30 428 118 476H556L520 428Z" fill="#0443c4" />

        <g {...outline}>
          <path d="M282 90 208 14M290 90 384 6" fill="none" strokeWidth={7} />
          <circle cx={206} cy={13} r={9} fill={lime} />
          <circle cx={386} cy={9} r={9} fill={lime} />
          <path d="M150 414v34M486 414v34M74 386v28" strokeWidth={16} />
          <path d="M110 118 48 78q0-8 10-8H462L522 110Z" fill={white} />
          <path d="M110 112 48 74V368L110 412Z" fill={cyan} />
          <path
            d="M64 214 94 234M64 238 94 258M64 262 94 282M64 286 94 306"
            fill="none"
            strokeWidth={7}
          />
          <ellipse cx={288} cy={91} rx={34} ry={9} fill={ink} />
          <rect
            x={110}
            y={110}
            width={414}
            height={306}
            rx={22}
            fill="#e7f7ff"
          />
          <rect x={128} y={127} width={300} height={272} rx={34} fill={ink} />
          <path
            d="M452 292h48M452 312h48M452 332h48M452 352h48M452 372h48"
            strokeWidth={6}
          />
          <circle cx={476} cy={236} r={11} fill={red} />
        </g>

        <clipPath id={screenId}>
          <path d="M166 140Q278 134 390 140Q414 141 415 166Q420 263 415 360Q414 385 390 386Q278 392 166 386Q142 385 141 360Q136 263 141 166Q142 141 166 140Z" />
        </clipPath>
        <g clipPath={`url(#${screenId})`}>
          <Channel />
          <rect x={178} y={228} width={200} height={86} fill={ink} />
          <g fill={white} fillRule="evenodd">
            {(["4", "0", "4"] as const).map((digit, index) => (
              <path
                key={index}
                d={digits[digit]}
                transform={`translate(${206 + index * 52} 246)`}
              />
            ))}
          </g>
        </g>
      </svg>

      <button
        type="button"
        aria-label="Trocar o canal da TV"
        onClick={() => setTurns((count) => count + 1)}
        className="absolute before:absolute before:-inset-1.5 top-[29.2%] left-[77.2%] aspect-square w-[13.8%] cursor-pointer rounded-full transition-[filter] duration-150 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      >
        <svg
          viewBox="0 0 72 72"
          aria-hidden="true"
          className="block size-full transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ transform: `rotate(${40 + turns * 60}deg)` }}
        >
          <circle cx={36} cy={36} r={31} fill={lime} {...outline} />
          <path d="M36 12v24" {...outline} strokeWidth={7} />
        </svg>
      </button>
    </div>
  );
}
