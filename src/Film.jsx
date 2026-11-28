import React from "react";
import {
  keys,
  saturation,
  bladePose,
  Knife,
  Bubble,
  Burst,
  FocusMarks,
} from "./EditDetails";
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
  [5.38, 430, 290, 1.12],
  [5.79, 358, 314, 1.408],
  [7.86, 358, 314, 1.408],
  [8.62, 351, 273, 1.39],
  [12.23, 351, 273, 1.39],
  [12.78, 459, 253, 1.45],
  [15.53, 459, 253, 1.45],
  [15.9, 610, 204, 1.43],
  [19.62, 610, 204, 1.43],
  [20.32, 482, 286, 1.09],
  [23.37, 482, 286, 1.09],
  [23.85, 594, 214, 1.34],
  [26.1, 594, 214, 1.34],
  [26.52, 480, 270, 1],
];
function phoneMotion(t) {
  const rot = keys(t, [
    [9.44, 0, 1],
    [9.66, 54, 0.34],
    [9.77, 147, 0.31],
    [10.01, 360, 1],
  ]);
  const flip =
    t > 10.7 && t < 11.11
      ? Math.max(0.035, Math.abs(Math.cos(Math.PI * ramp(t, 10.7, 11.11))))
      : 1;
  const pop =
    1 +
    0.13 *
      Math.exp(-Math.max(0, t - 19.34) * 8) *
      Math.sin(Math.max(0, t - 19.34) * 19);
  return `translate(75 114) rotate(${rot[0]}) scale(${rot[1] * flip * pop} ${rot[1] * pop}) translate(-75 -114)`;
}
function OpeningNote({ t }) {
  const [x, y, s, a] = keys(t, [
    [0, 480, 252, 1, 0],
    [0.6, 480, 252, 1, 0],
    [0.83, 224, 64, 0.49, -5],
    [1.08, 196, 27, 0.31, 0],
  ]);
  const rows = [
    "const 剪辑软件 = 小克.写代码()",
    "剪辑软件.画出(时间线, 预览, 素材)",
    "小克.钻进去()",
  ];
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
      opacity={1 - ramp(t, 0.99, 1.13)}
    >
      <Box x={-248} y={-73} w={496} h={151} r={6} />
      <path d="M-248 -51h496" stroke={ink} />
      {many(3, (i) => (
        <circle
          cx={-235 + i * 10}
          cy={-62}
          r="3"
          fill={["#d78a78", "#eabe69", "#91ad8e"][i]}
        />
      ))}
      <T x={0} y={-62} align="middle" size={9}>
        小克.js — 编辑器
      </T>
      {rows.map((line, i) => (
        <T
          key={line}
          x={-207}
          y={-22 + i * 32}
          size={17}
          color={["#63887b", ink, "#b76452"][i]}
        >
          {line.slice(0, Math.max(0, Math.ceil((t - i * 0.19) * 110)))}
        </T>
      ))}
    </g>
  );
}
function Phone({ x, y, w, h, i, t, final = false }) {
  const typed = (t < 14.5 ? "前方高能预酱" : "前方高能预警").slice(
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
        <g clipPath="url(#screen)">
          <rect x="7" y="7" width="136" height="214" fill="#221f32" />
          {t >= 2.32 && (
            <g
              style={{
                filter:
                  t >= 5.75 && t < 7.18
                    ? "grayscale(1) brightness(.68) blur(1.7px)"
                    : undefined,
              }}
              transform={phoneMotion(t)}
            >
              <Art i={i} x={7} y={7} w={136} h={214} />
            </g>
          )}
          {t >= 5.75 && t < 7.18 && <FocusMarks t={t} />}
          {i === 3 &&
            t > 16 &&
            many(8, (k) => (
              <path
                transform={`translate(${15 + ((k * 41) % 117)} ${39 + ((k * 39) % 156)}) scale(${Math.max(0, Math.sin(t * 6 + k)) * ramp(t, 16, 16.66)})`}
                d="M0 -3l1 2 2 1-2 1-1 3-1-3-2-1 2-1Z"
                fill="#fff1ae"
              />
            ))}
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
  [2, 144, 331],
  [12.1, 144, 331],
  [12.65, 184, 331],
  [13.88, 184, 331],
  [14.1, 286, 305],
  [14.23, 286, 351],
  [14.38, 286, 338],
  [15.3, 286, 341],
  [15.65, 341, 309],
  [15.94, 407, 345],
  [20.1, 407, 345],
  [20.4, 413, 393],
  [22, 413, 393],
  [22.22, 456, 406],
  [22.42, 456, 370],
  [22.55, 456, 405],
  [22.79, 500, 405],
  [23.06, 545, 364],
  [23.22, 589, 407],
  [23.38, 620, 338],
  [23.6, 677, 343],
  [25.8, 677, 343],
  [25.94, 681, 325],
  [26.08, 677, 343],
  [26.52, 769, 408],
];
function Actor({ t }) {
  if (t < 1.49) return null;
  if (t < 1.95) {
    const [x, y] = keys(t, [
      [1.49, 146, -30],
      [1.87, 146, 332],
      [1.95, 144, 331],
    ]);
    return <Mascot x={x} y={y} scale={1.28} mood="confused" t={t} />;
  }
  const [x, y] = keys(t, actorKeys);
  let arm, card;
  const mood =
    t < 4.45
      ? "neutral"
      : t < 4.83
        ? "happy"
        : t < 5.47
          ? "focused"
          : t < 5.93
            ? "neutral"
            : t < 7.18
              ? "focused"
              : t < 7.98
                ? "neutral"
                : t < 8.5
                  ? "happy"
                  : t > 13.78 && t < 14.33
                    ? "confused"
                    : t > 14.55 && t < 15.14
                      ? "happy"
                      : t > 15.92 && t < 17.09
                        ? "focused"
                        : t >= 17.09 && t < 17.84
                          ? "stars"
                          : t > 18.69 && t < 24.95
                            ? "happy"
                            : t >= 24.95
                              ? "flat"
                              : "neutral";
  const knife = t >= 5.92 && t < 7.4;
  const glassesDrop = ramp(t, 17.53, 17.84) * (1 - ramp(t, 18.61, 18.88));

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
  } else if (knife) {
    const [hx, hy] = bladePose(t);
    arm = [-29, 0, (hx - x) / 1.28, (hy - y) / 1.28];
  } else if ((t >= 4.45 && t < 4.83) || (t >= 19.8 && t < 20.16)) {
    arm = [-32, -22, 32, -22];
  } else if (t < 5.52) {
    arm = [(76 + timeAt(t) * 48.7 - x) / 1.28, (304 - y) / 1.28];
  } else if (t >= 8.2 && t < 11) {
    const k = t < 9.64 ? 0 : t < 10.67 ? 1 : 2;
    arm = [
      (70 + (k === 1 ? 88 : 0) - x) / 1.28,
      (112 + Math.floor(k / 2) * 68 - y) / 1.28,
    ];
  } else if (t >= 21.4 && t < 22) {
    arm = [-29, 0, (910 - x) / 1.28, (437 - y) / 1.28];
  } else if (t > 15.71 && t < 19.64) {
    const k = t < 16.74 ? 0 : t < 18.82 ? 1 : 2;
    arm = [
      -29,
      0,
      (765 + 158 * levels(t)[k] - x) / 1.28,
      (118 + k * 45 - y) / 1.28,
    ];
  } else if (t > 23.72 && t < 24.95) {
    arm = [-29, 0, (856 - x) / 1.28, (26 - y) / 1.28];
  }
  return (
    <g>
      <Mascot
        x={x}
        y={y}
        scale={1.28}
        tilt={arm ? 0 : 2 * Math.sin(t * 9)}
        mood={mood}
        glassesDrop={glassesDrop}
        arm={arm}
        glasses={t >= 17.53}
        t={t}
      />
      {card}
      {t > 9.45 && t < 10.56 && (
        <Burst x={261} y={264} size={17} text="空心入网!" fill="#8dbca8" />
      )}
      {knife && <Knife t={t} />}
      {t >= 7.98 && t < 8.46 && <Bubble x={x} y={y - 36} text="清爽！" />}
      {t >= 13.78 && t < 14.33 && (
        <Burst text="?" x={x + 8} y={y - 37} size={19} />
      )}
      {t > 13.78 && t < 15.57 && (
        <g>
          <Box x={230} y={367} w={113} h={64} r={6} color="#a9a59c" />
          <Box
            x={230}
            y={364 + 3 * ramp(t, 14.18, 14.29)}
            w={113}
            h={60}
            r={6}
          />
          <T
            x={286}
            y={396}
            size={22}
            align="middle"
            fontFamily="sans-serif"
            fontWeight="900"
          >
            Ctrl+Z
          </T>
        </g>
      )}
      {t >= 14.13 && t < 15.12 && (
        <Burst text="撤销!" x={286} y={288} fill="#8ec2af" size={25} />
      )}
      {t >= 17.05 && t < 18.54 && (
        <Burst
          text="饱和度:拉满"
          x={555}
          y={78}
          fill="#ec5999"
          size={26}
          opacity={1 - ramp(t, 18.31, 18.54)}
        />
      )}
      {t > 18.02 && t < 18.61 && (
        <Bubble x={x} y={y - 40} text="……太亮了" w={70} />
      )}
      {t >= 19.77 && t < 20.23 && (
        <Bubble x={x} y={y - 36} text="稳了" w={45} />
      )}
      {t >= 21.81 && t < 22.72 && (
        <Burst text="卡点!" x={351} y={333} fill="#7db8a4" />
      )}
      {t >= 25 && t < 25.81 && <Bubble x={x} y={y - 39} text="…" w={29} />}
      {t >= 25.81 && t < 26.31 && (
        <Burst text="BONK!" x={x - 24} y={y - 24} size={24} />
      )}
    </g>
  );
}
function EndCard({ t }) {
  const a = ramp(t, 26.54, 26.93),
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
    i =
      t < 5.48
        ? 0
        : t < 9.38
          ? 1
          : t < 9.68
            ? 0
            : t < 10.93
              ? 1
              : t < 11.52
                ? 2
                : t < 12.3
                  ? 3
                  : t < 15.51
                    ? 2
                    : 3;
  return (
    <AbsoluteFill style={{ background: paper }}>
      <svg
        viewBox="0 0 960 540"
        width="100%"
        height="100%"
        fontFamily="KaiTi, STKaiti, Noto Serif CJK SC, Microsoft YaHei, serif"
        style={{ filter: `saturate(${saturation(t) / 100})` }}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ArtDefs t={t} />
        <defs>
          <filter
            id="channelSplit"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feOffset in="SourceGraphic" dx="-2.8" />
            <feColorMatrix
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="red"
            />
            <feOffset in="SourceGraphic" dx="2.8" />
            <feColorMatrix
              values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="cyan"
            />
            <feBlend in="red" in2="cyan" mode="screen" />
          </filter>
        </defs>
        <defs>
          <clipPath id="screen">
            <rect x="7" y="7" width="136" height="214" rx="14" />
          </clipPath>
          <clipPath id="draw">
            <rect width="960" height={Math.max(0, 540 * ramp(t, 0.75, 1.64))} />
          </clipPath>
        </defs>
        <g
          opacity={ramp(t, 0.65, 0.91)}
          filter={t >= 11.48 && t < 11.66 ? "url(#channelSplit)" : undefined}
          transform={`translate(480 270) scale(${z}) translate(${-cx} ${-cy})`}
        >
          <Box x={10} y={5} w={940} h={529} r={8} color="#f8f5ed" />
          <g clipPath="url(#draw)">
            <Header t={t} />
            <Library t={t} />
            <Inspector t={t} />
            {t < 26.54 && <Phone x={405} y={49} w={150} h={224} i={i} t={t} />}
            <T x={480} y={284} align="middle">
              ⏮　⊙　⏭
            </T>
            <Track t={t} />
            <Actor t={t} />
          </g>
          {t >= 0.78 && t < 1.68 && (
            <T
              x={80 + 750 * Math.abs(Math.sin(t * 8))}
              y={Math.max(16, 540 * ramp(t, 0.75, 1.64))}
              size={18}
            >
              ✏
            </T>
          )}
          {t > 14.65 && t < 15.68 && (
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
        {t < 1.13 && <OpeningNote t={t} />}
        {t >= 26.54 && <EndCard t={t} />}
      </svg>
    </AbsoluteFill>
  );
}
