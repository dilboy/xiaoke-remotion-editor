import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Art,
  ArtDefs,
  Box,
  T,
  Mascot,
  names,
  ink,
  paper,
  yellow,
  many,
} from "./Artwork";
import {
  Header,
  Library,
  Inspector,
  Track,
  levels,
  ramp,
  clamp,
  timeAt,
} from "./Editor";

// Camera triples are the center of the viewport in drawing coordinates and its scale.
const cameraKeys = [
  [0, 480, 270, 1],
  [1.7, 480, 270, 1],
  [2.3, 430, 290, 1.12],
  [7.5, 430, 290, 1.12],
  [8.1, 380, 260, 1.3],
  [10.8, 380, 260, 1.3],
  [11.5, 459, 256, 1.36],
  [15.1, 459, 256, 1.36],
  [15.9, 610, 204, 1.43],
  [18.8, 610, 204, 1.43],
  [19.65, 482, 286, 1.09],
  [22, 482, 286, 1.09],
  [23.05, 594, 214, 1.34],
  [25.2, 594, 214, 1.34],
  [26.1, 480, 270, 1],
];
function keys(t, list) {
  let a = list[0];
  for (const b of list.slice(1)) {
    if (t <= b[0])
      return a.slice(1).map((n, i) => n + (b[i + 1] - n) * ramp(t, a[0], b[0]));
    a = b;
  }
  return a.slice(1);
}
function Phone({ x, y, w, h, i, t, final = false }) {
  const typed = "前方高能预警".slice(
    0,
    Math.max(0, Math.floor((t - 12.45) * 6)),
  );
  return (
    <g>
      <svg
        x={x}
        y={y}
        width={w}
        height={h}
        viewBox="0 0 150 228"
        overflow="visible"
      >
        <rect x="-2" y="45" width="4" height="16" rx="2" fill={ink} />
        <rect x="148" y="63" width="4" height="25" rx="2" fill={ink} />
        <Box x={0} y={0} w={150} h={228} r={20} color="#24211e" sw={2} />
        <g
          clipPath="url(#screen)"
          style={{
            filter: t > 6.3 && t < 7.55 ? "grayscale(1) blur(1px)" : undefined,
          }}
        >
          <Art i={i} x={7} y={7} w={136} h={214} />
          {t > 16 && t < 18 && (
            <rect
              x={7}
              y={7}
              width="136"
              height="214"
              fill="#e969fc"
              opacity={0.14 * ramp(t, 16, 17)}
            />
          )}
          {i === 2 && (
            <T
              x={75}
              y={155}
              align="middle"
              size={18}
              color={yellow}
              fontWeight="900"
              stroke={ink}
              strokeWidth={2.5}
              paintOrder="stroke"
            >
              {typed}
            </T>
          )}
          {final && (
            <>
              <T
                x={72}
                y={83}
                align="middle"
                color={yellow}
                size={26}
                fontWeight="900"
                stroke={ink}
                strokeWidth="4"
                paintOrder="stroke"
                transform="rotate(-8 72 83)"
              >
                拿捏了!
              </T>
              {["●", "♥", "▣", "↗"].map((v, k) => (
                <T
                  key={v}
                  x={128}
                  y={44 + k * 26}
                  align="middle"
                  color={k === 1 ? "#fc8393" : "#fff6ec"}
                  size={13}
                  stroke={ink}
                  strokeWidth="1"
                  paintOrder="stroke"
                >
                  {v}
                </T>
              ))}
              <T x={15} y={193} size={8} color="white">
                @小克 · Opus 5.5
              </T>
              <T x={15} y={205} size={6} color="white">
                #AI剪辑　#卡点　#code2video
              </T>
            </>
          )}
        </g>
        <Box x={64} y={12} w={22} h={5} r={3} color="#161511" sw={0} />
      </svg>
    </g>
  );
}
const actorKeys = [
  [2, 115, 345],
  [4.8, 147, 345],
  [7.1, 299, 345],
  [7.9, 150, 345],
  [10.8, 153, 345],
  [12.5, 337, 345],
  [15.1, 356, 345],
  [16, 407, 345],
  [18.8, 405, 345],
  [20.8, 393, 387],
  [22, 529, 435],
  [23.3, 688, 342],
  [26, 769, 408],
];
function Actor({ t }) {
  if (t < 1.95) return null;
  const [x, y] = keys(t, actorKeys);
  let arm, card;
  if (t < 4.4) {
    const k = Math.min(3, Math.floor((t - 1.95) / 0.59)),
      p = clamp((t - 1.95 - k * 0.59) / 0.59);
    const q = ramp(p, 0.08, 0.88);
    const xx = (69 + (k % 2) * 88) * (1 - q) + (105 + k * 115) * q,
      yy = (107 + Math.floor(k / 2) * 68) * (1 - q) + 382 * q;
    arm = [(xx - x) / 1.28, (yy - y) / 1.28];
    card = (
      <g transform={`rotate(${-12 * (1 - p)} ${xx} ${yy})`}>
        <Box x={xx - 29} y={yy - 17} w={58} h={34} />
        <Art x={xx - 28} y={yy - 16} w={56} h={32} i={k} thumb />
      </g>
    );
  } else if (t < 7.4) {
    arm = [(76 + timeAt(t) * 48.7 - x) / 1.28, (304 - y) / 1.28];
  } else if (t >= 8.2 && t < 11) {
    const k = Math.min(2, Math.floor(t - 8.2));
    arm = [
      (70 + (k % 2) * 90 - x) / 1.28,
      (112 + Math.floor(k / 2) * 68 - y) / 1.28,
    ];
  } else if (t > 15.4 && t < 19.4) {
    const k = t < 16.6 ? 0 : t < 18.4 ? 1 : 2;
    arm = [
      -29,
      0,
      (765 + 158 * levels(t)[k] - x) / 1.28,
      (118 + k * 45 - y) / 1.28,
    ];
  } else if (t > 22.7 && t < 24) {
    arm = [-29, 0, (856 - x) / 1.28, (26 - y) / 1.28];
  }
  return (
    <g>
      <Mascot
        x={x}
        y={y}
        scale={1.28}
        tilt={2 * Math.sin(t * 9)}
        arm={arm}
        glasses={t > 20.2}
        t={t}
      />
      {card}
      {t > 14.35 && t < 15.3 && (
        <g>
          <Box x={x - 32} y={y + 20} w={74} h={28} />
          <T x={x + 5} y={y + 35} align="middle" fontWeight="bold">
            Ctrl+Z
          </T>
        </g>
      )}
    </g>
  );
}
function EndCard({ t }) {
  const a = ramp(t, 25.4, 26.2),
    i = t < 27.05 ? 0 : t < 27.6 ? 1 : t < 28.2 ? 2 : 3;
  return (
    <g opacity={a}>
      <rect width="960" height="540" fill={paper} opacity=".67" />
      <g transform={`translate(0 ${(1 - a) * 160}) rotate(-1.6 170 245)`}>
        <Box x={34} y={125} w={272} h={242} color="#fffdf6" />
        {many(6, (k) => (
          <path
            d={`M52 ${186 + k * 31}h237`}
            stroke="#e9e4d9"
            strokeWidth=".65"
          />
        ))}
        <rect
          x={128}
          y={116}
          width="72"
          height="17"
          fill="#e9c76b"
          opacity=".85"
        />
        <T x={56} y={170} size={19}>
          {"30 秒剪完，".slice(0, Math.floor(Math.max(0, t - 26) * 9))}
        </T>
        <T
          x={57}
          y={244}
          size={41}
          fontFamily="Comic Sans MS, cursive"
          fontWeight="bold"
          letterSpacing="3"
        >
          {"Opus 5.5".slice(0, Math.floor(Math.max(0, t - 26.8) * 6))}
        </T>
        <path
          d="M55 288Q155 279 285 284"
          fill="none"
          stroke="#cb6253"
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={`${ramp(t, 27.9, 28.35)} 2`}
        />
      </g>
      <Phone
        x={338}
        y={98 + (1 - a) * 110}
        w={226}
        h={344}
        i={i}
        t={t}
        final={i === 3}
      />
      <Mascot
        x={767}
        y={394}
        scale={1.86}
        glasses
        t={t}
        tilt={2 * Math.sin(t * 6)}
      />
      {many(45, (k) => (
        <rect
          x={(k * 283) % 960}
          y={(((t - 25.4) * 55 + k * 67) % 550) - 12}
          width="3"
          height="1.6"
          fill={["#d98874", "#a3c68e", "#e3bd58", "#9e93c5"][k % 4]}
          transform={`rotate(${k * 17 + t * 19} ${(k * 283) % 960} ${(((t - 25.4) * 55 + k * 67) % 550) - 12})`}
        />
      ))}
    </g>
  );
}
export function Film() {
  const t = useCurrentFrame() / useVideoConfig().fps,
    [cx, cy, z] = keys(t, cameraKeys),
    i = t < 6.95 ? 0 : t < 11.6 ? 1 : t < 15.65 ? 2 : 3;
  return (
    <AbsoluteFill style={{ background: paper }}>
      <svg
        viewBox="0 0 960 540"
        width="100%"
        height="100%"
        fontFamily="KaiTi, STKaiti, Noto Serif CJK SC, Microsoft YaHei, serif"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ArtDefs t={t} />
        <defs>
          <clipPath id="screen">
            <rect x="7" y="7" width="136" height="214" rx="14" />
          </clipPath>
          <clipPath id="draw">
            <rect width="960" height={Math.max(0, 540 * ramp(t, 0.05, 1.8))} />
          </clipPath>
        </defs>
        <g
          transform={`translate(480 270) scale(${z}) translate(${-cx} ${-cy})`}
        >
          <Box x={10} y={5} w={940} h={529} r={8} color="#f8f5ed" />
          <g clipPath="url(#draw)">
            <Header t={t} />
            <Library t={t} />
            <Inspector t={t} />
            {t < 25.4 && <Phone x={405} y={49} w={150} h={224} i={i} t={t} />}
            <T x={480} y={284} align="middle">
              ⏮　⊙　⏭
            </T>
            <Track t={t} />
            <Actor t={t} />
          </g>
          {t < 1.75 && (
            <T
              x={80 + 750 * Math.abs(Math.sin(t * 8))}
              y={Math.max(16, 540 * ramp(t, 0.05, 1.8))}
              size={18}
            >
              ✏
            </T>
          )}
          {t > 13.45 && t < 14.35 && (
            <T
              x={640}
              y={210}
              size={23}
              color="#6ca995"
              transform="rotate(-8 640 210)"
            >
              已修正
            </T>
          )}
        </g>
        {t > 25.4 && <EndCard t={t} />}
      </svg>
    </AbsoluteFill>
  );
}
