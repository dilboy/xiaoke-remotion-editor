import React from "react";
import { Box, T, ink, paper, yellow, many } from "./Artwork";

export const clamp = (v) => Math.max(0, Math.min(1, v));
export const ramp = (t, a, b) => {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export function keys(t, frames) {
  let prev = frames[0];
  for (const next of frames.slice(1)) {
    if (t <= next[0])
      return prev
        .slice(1)
        .map((v, i) => v + (next[i + 1] - v) * ramp(t, prev[0], next[0]));
    prev = next;
  }
  return prev.slice(1);
}
export const trimLeft = 76 + 4.2 * 48.7,
  trimWidth = 1.8 * 48.7;
export const saturation = (t) =>
  100 + 200 * ramp(t, 16.72, 17.13) - 190 * ramp(t, 18.32, 18.62);
export const wasteY = 363;
export function Burst({
  x,
  y,
  text,
  fill = yellow,
  size = 20,
  angle = -6,
  opacity = 1,
}) {
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <T
        x={1.5}
        y={2}
        align="middle"
        size={size}
        fontWeight="1000"
        stroke={ink}
        strokeWidth={3.5}
        paintOrder="stroke"
      >
        {text}
      </T>
      <T
        x={0}
        y={0}
        align="middle"
        size={size}
        color={fill}
        fontWeight="1000"
        stroke={ink}
        strokeWidth={2.8}
        paintOrder="stroke"
      >
        {text}
      </T>
    </g>
  );
}
export function Bubble({ x, y, text, w = 61 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-6 7L0 15L5 7" fill={paper} stroke={ink} />
      <Box x={-w / 2} y={-9} w={w} h={18} r={7} />
      <T x={0} y={0} align="middle" size={10}>
        {text}
      </T>
    </g>
  );
}
export function bladePose(t) {
  return keys(t, [
    [5.92, 163, 330, -28],
    [6.25, 239, 289, -38],
    [6.39, 250, 306, -28],
    [6.56, trimLeft - 16, 430, 47],
    [6.67, trimLeft - 23, 422, 25],
    [6.82, trimLeft + trimWidth - 30, 311, -20],
    [6.96, trimLeft + trimWidth - 32, 430, 41],
    [7.12, 240, 360, 8],
    [7.35, 168, 328, -20],
  ]);
}
export function Knife({ t }) {
  const [x, y, angle] = bladePose(t);
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={ink}
      strokeWidth="1.25"
    >
      <path d="M2 -2.6L10 -2.5L10 2.5H2Z" fill="#d6aa52" />
      <path d="M10 -2.4L23 -2.2L16 2.2L10 2.4Z" fill="#fffdf3" />
      <path d="M12 -1.7L11 .6" stroke="#b1aba0" strokeWidth=".85" />
    </g>
  );
}
export function TrimEffects({ t }) {
  const binX = trimLeft + trimWidth / 2,
    binY = 453;
  const drop = ramp(t, 7.14, 7.54),
    close = ramp(t, 7.46, 7.61),
    enter = ramp(t, 7, 7.25),
    leave = ramp(t, 8.02, 8.29);
  const panelY = wasteY + drop * 98 - 52 * Math.sin(Math.PI * drop);
  return (
    <g>
      <defs>
        <pattern
          id="wasteHatch"
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="9" height="9" fill="#807c74" />
          <path
            d="M-2 2l4 -4M0 9l9 -9m-2 11l4 -4"
            stroke="#504d49"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      {t >= 3.55 && t < 7.54 && (
        <g
          transform={`translate(${binX} ${panelY + 24}) rotate(${-19 * Math.sin(Math.PI * drop)}) scale(${1 - 0.49 * drop})`}
        >
          <Box
            x={-trimWidth / 2}
            y={-23}
            w={trimWidth}
            h={46}
            color="url(#wasteHatch)"
            r={t >= 6.9 ? 3 : 0}
          />
          {t < 7.1 && (
            <T x={0} y={1} align="middle" size={11} color="#48443e">
              ◌　◌
            </T>
          )}
        </g>
      )}
      {t >= 5.88 && t < 6.56 && (
        <Bubble x={binX} y={344} w={85} text="这段在发呆 zzz" />
      )}
      {[6.49, 6.89].map((a, i) => {
        const x = trimLeft + trimWidth * i;
        return (
          t >= a &&
          t < a + 0.65 && (
            <g key={a}>
              <g opacity={1 - ramp(t, a + 0.07, a + 0.18)}>
                <path
                  d={`M${x - 3} 356q7 28 0 62`}
                  stroke={ink}
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  d={`M${x - 7} 353l2 4 4 2-4 1-2 4-1-4-4-1 4-2Z`}
                  fill="white"
                  stroke={ink}
                  strokeWidth=".6"
                />
              </g>
              <Burst
                x={x + 18}
                y={306}
                text="唰!"
                fill="#ffaec6"
                size={26}
                opacity={1 - ramp(t, a + 0.43, a + 0.65)}
              />
            </g>
          )
        );
      })}
      {t >= 7 && t < 8.29 && (
        <g
          opacity={1 - leave}
          transform={`translate(${binX} ${binY + (1 - enter + leave) * 78})`}
        >
          <path
            d="M-27 -20L-22 42Q0 46 22 42L27 -20Z"
            fill="#a8a7ae"
            stroke={ink}
            strokeWidth="2.4"
          />
          <path
            d="M-17 -13l4 49M-3 -14l1 51M12 -14l-2 50"
            stroke="#d4d3d7"
            strokeWidth="4"
          />
          <g
            transform={`rotate(${-43 * (1 - close) - 6 * Math.sin(14 * close) * (1 - close)} -27 -20)`}
          >
            <path
              d="M-29 -21Q-24 -31 28 -23L30 -19H-29Z"
              fill="#a3a2aa"
              stroke={ink}
              strokeWidth="2"
            />
            <path
              d="M-6 -26v-4H6v4"
              fill="#a3a2aa"
              stroke={ink}
              strokeWidth="2"
            />
          </g>
          {t >= 7.29 && <Burst x={73} y={21} text="哐当!" size={22} />}
          {t >= 7.66 && <Bubble x={55} y={-20} w={37} text="拜拜~" />}
        </g>
      )}
    </g>
  );
}
export function FocusMarks({ t }) {
  return (
    <g stroke="#fffdf8" strokeWidth="1.2" fill="none" opacity=".94">
      <path d="M17 30V20h10m96 0h10v10M17 199v10h10m96 0h10v-10" />
      <circle cx="75" cy="108" r={10 + Math.sin(t * 9) * 1.5} />
      <T x={75} y={125} size={9} color="white" stroke="none" align="middle">
        对焦中
      </T>
    </g>
  );
}
