import React from "react";
import {
  Art,
  Box,
  T,
  Line,
  ink,
  paper,
  yellow,
  mint,
  many,
  names,
} from "./Artwork";
import {
  clamp,
  ramp,
  saturation,
  TrimEffects,
  keys,
  trimLeft,
  trimWidth,
} from "./EditDetails";
export { clamp, ramp };
export const timeAt = (t) =>
  keys(t, [
    [0, 0],
    [4.98, 0],
    [5.78, 4.4],
    [7.14, 4.4],
    [7.32, 3.9],
    [8.75, 3.9],
    [9.48, 2.4],
    [10.7, 4.1],
    [11.7, 7.7],
    [12.4, 6.15],
    [15.35, 6.15],
    [16.05, 8.2],
    [17.97, 9.1],
    [18.28, 7.5],
    [20.3, 8.6],
    [22, 8.7],
    [23.5, 10.4],
  ])[0];
const tab = (t) => (t < 8 ? 0 : t < 11.55 ? 1 : 2);
export function Header({ t }) {
  const exp = t >= 23.98,
    done = t >= 26.04;
  return (
    <g>
      <Box x={20} y={10} w={920} h={32} r={6} color="#fffdf6" />
      {["#eaa2a0", "#e8c469", "#8dc1ab"].map((c, i) => (
        <circle
          key={c}
          cx={32 + i * 12}
          cy={26}
          r="3.8"
          fill={c}
          stroke={ink}
          strokeWidth=".6"
        />
      ))}
      <T x={72} y={26} size={14}>
        ▣　小克剪辑_最终版_打死不改(3).mp4
      </T>
      <Box x={425} y={14} w={110} h={24} color={ink} />
      <T x={480} y={26} align="middle" color="white" fontFamily="monospace">
        00:00:{String(Math.floor(t)).padStart(2, "0")}:
        {String(Math.floor(t * 30) % 30).padStart(2, "0")}
      </T>
      <T x={552} y={26} size={9} color="#989287">
        · 已自动保存
      </T>
      <Box x={744} y={16} w={46} h={20} />
      <T x={767} y={26} align="middle" size={10}>
        1080p
      </T>
      <Box x={798} y={15} w={132} h={24} color={exp && !done ? yellow : mint} />
      <T
        x={864}
        y={27}
        align="middle"
        color={exp && !done ? ink : "white"}
        fontWeight="bold"
      >
        {done
          ? "✓　完成"
          : exp
            ? "渲染中 " + Math.round(99 * clamp((t - 23.98) / 0.83)) + "%"
            : "⬆　导出"}
      </T>
    </g>
  );
}
export function Library({ t }) {
  const k = tab(t);
  return (
    <g>
      <Box x={19} y={50} w={191} h={235} r={7} color="#fbf9f2" />
      {["素材", "转场", "文字"].map((s, i) => (
        <g key={s}>
          <Box
            x={29 + i * 59}
            y={57}
            w={54}
            h={19}
            color={k === i ? yellow : "#f2eee4"}
          />
          <T x={56 + i * 59} y={67} size={11} align="middle">
            {s}
          </T>
        </g>
      ))}
      {k < 2
        ? many(6, (i) => {
            const x = 30 + (i % 2) * 88,
              y = 83 + Math.floor(i / 2) * 68;
            return (
              <g>
                <Box
                  x={x}
                  y={y}
                  w={80}
                  h={47}
                  color={
                    k === 0
                      ? paper
                      : [
                          "#dfdcef",
                          "#d5eee5",
                          "#f7dae6",
                          "#d5eaf3",
                          "#f8e8c2",
                          "#eae6d8",
                        ][i]
                  }
                />
                {k === 0 && i < 4 ? (
                  <>
                    <Art i={i} x={x + 1} y={y + 1} w={78} h={45} thumb />
                    <T x={x + 77} y={y + 40} size={8} align="end" color="white">
                      {["2.4s", "4.6s", "2.4s", "2.8s"][i]}
                    </T>
                  </>
                ) : (
                  <T x={x + 40} y={y + 23} size={22} align="middle">
                    {k === 0 ? "＋" : ["◴", "▤", "▣", "⊕", "➜", "◉"][i]}
                  </T>
                )}
                <T x={x + 40} y={y + 55} size={9} align="middle">
                  {k === 0
                    ? (names[i] ?? "导入素材")
                    : ["旋转", "翻页", "故障", "缩放", "滑动", "溶解"][i]}
                </T>
              </g>
            );
          })
        : many(3, (i) => (
            <g>
              <Box
                x={30}
                y={84 + i * 67}
                w={169}
                h={57}
                color={["#fcf1d4", "#fae4ea", "#30283b"][i]}
              />
              <T
                x={113}
                y={113 + i * 67}
                size={19}
                fontWeight="bold"
                align="middle"
                color={["#ad7a20", "#c47493", "#f1dfef"][i]}
              >
                {["前方高能", "好耶～", "霓虹 NEON"][i]}
              </T>
            </g>
          ))}
    </g>
  );
}
export const levels = (t) => [
  0.7 * ramp(t, 15.55, 16.6),
  (saturation(t) - 0) / 300,
  0.6 * ramp(t, 18.88, 19.47),
  0.5,
];
export function Inspector({ t }) {
  const v = levels(t);
  return (
    <g>
      <Box x={750} y={50} w={190} h={235} r={7} color="#fcfaf3" />
      <T x={762} y={72} size={15} fontWeight="bold">
        调整 ✧
      </T>
      <Line x={762} y={85} X={927} Y={85} c="#d4cfc3" />
      {["闪光", "饱和度", "缩放冲击", "速度"].map((s, i) => {
        const y = 101 + i * 45;
        const maxed = i === 1 && saturation(t) > 298;
        return (
          <g key={s}>
            <T x={763} y={y} size={11}>
              {s}
            </T>
            <T
              x={927}
              y={y}
              size={9}
              color={maxed ? "#d03327" : "#979181"}
              align="end"
            >
              {i === 3
                ? "1.0x"
                : maxed
                  ? "爆表!!"
                  : Math.round(i === 1 ? saturation(t) : v[i] * 100) + "%"}
            </T>
            <Box
              x={764}
              y={y + 14}
              w={160}
              h={6}
              r={3}
              color="#e6e2d8"
              sw={0.7}
            />
            <rect
              x="765"
              y={y + 15}
              width={158 * v[i]}
              height="4"
              fill={maxed ? "#df392a" : mint}
            />
            <circle
              cx={765 + 158 * v[i]}
              cy={y + 17}
              r="7"
              fill="#fffdf5"
              stroke={ink}
              strokeWidth="1.2"
            />
            <circle cx={765 + 158 * v[i]} cy={y + 17} r="1" fill="#967977" />
          </g>
        );
      })}
    </g>
  );
}
const waveform = Array.from({ length: 500 }, (_, i) => {
  const h =
    3 +
    5 * Math.abs(Math.sin(i * 9.7)) * Math.abs(Math.sin(i / 9)) +
    2 * Math.cos(i * 0.3);
  return `M${79 + i * 1.69} ${436 - h}v${2 * h}`;
}).join(" ");
const unit = 48.7;
export function Track({ t }) {
  const cut = 1.8 * ramp(t, 7.78, 8.26);
  const places = [0, 2.4, 7 - cut, 9.4 - cut],
    lengths = [2.4, 4.6 - cut, 2.4, 2.8];
  const cursor = 76 + timeAt(t) * unit;
  return (
    <g>
      <Box x={19} y={294} w={921} h={232} r={7} color="#fcfaf3" />
      {many(33, (i) => (
        <g>
          <Line
            x={76 + (i * unit) / 2}
            y={322 - (i % 4 ? 3 : 8)}
            X={76 + (i * unit) / 2}
            Y={324}
          />
          {i % 4 === 0 && (
            <T x={76 + (i * unit) / 2} y={307} size={9} align="middle">
              0:{String(i / 2).padStart(2, "0")}
            </T>
          )}
        </g>
      ))}
      <Line x={70} y={324} X={929} Y={324} />
      {["T", "▶", "♫"].map((s, i) => (
        <g key={s}>
          <Box
            x={29}
            y={[332, 362, 423][i]}
            w={29}
            h={[23, 49, 29][i]}
            color={["#f8eed0", "#def0e6", "#e7e3ec"][i]}
          />
          <T x={44} y={[344, 386, 438][i]} align="middle">
            {s}
          </T>
        </g>
      ))}
      {[332, 362, 423].map((y, i) => (
        <rect
          key={y}
          x={73}
          y={y}
          width={854}
          height={[23, 49, 28][i]}
          fill="#f2efe9"
        />
      ))}
      {t >= 12.1 && (
        <g>
          <Box x={326} y={341} w={116} h={12} r={3} color={yellow} />
          <T x={331} y={347} size={8}>
            T{" "}
            {t > 14.5 ? "前方高能预警" : t > 13.5 ? "前方高能预酱" : "前方高能"}
          </T>
        </g>
      )}
      {many(4, (i) => {
        const x = 76 + places[i] * unit,
          w = lengths[i] * unit - 2;
        return (
          t > 2.35 + i * 0.44 && (
            <g>
              <Box x={x} y={363} w={w} h={48} color="#ddd2b7" />
              <svg
                x={x + 1}
                y={364}
                width={w - 2}
                height={46}
                overflow="hidden"
              >
                {many(Math.ceil(w / 45), (j) => (
                  <Art i={i} x={j * 45} y={0} w={45} h={46} thumb />
                ))}
              </svg>
              <rect
                x={x + 3}
                y={366}
                width={i === 3 ? 54 : 40}
                height={11}
                rx="3"
                fill="#fff9e9"
              />
              <T x={x + 6} y={372} size={8}>
                {names[i]}
              </T>
            </g>
          )
        );
      })}
      {t > 4.1 && (
        <g>
          <Box x={76} y={424} w={850} h={25} color="#e8e3fa" />
          <path d={waveform} stroke="#a79ac9" strokeWidth=".7" />
          <T x={83} y={430} size={8}>
            ♫ bgm_小克.wav
          </T>
        </g>
      )}
      {t >= 7.14 && t < 8.26 && (
        <rect
          x={trimLeft}
          y={362}
          width={Math.max(0, trimWidth - cut * unit)}
          height={51}
          fill="#f2efe9"
        />
      )}
      {t >= 6.49 && <Line x={trimLeft} y={363} X={trimLeft} Y={411} w={1.9} />}
      {t >= 6.89 && (
        <g>
          <Line
            x={trimLeft + trimWidth - cut * unit}
            y={363}
            X={trimLeft + trimWidth - cut * unit}
            Y={411}
            w={1.7}
          />
          <T x={trimLeft + trimWidth - cut * unit + 3} y={371} size={8}>
            拉面.mp4
          </T>
        </g>
      )}
      {many(
        3,
        (i) =>
          t > 9 + i * 0.69 && (
            <g>
              <circle
                cx={[193, 329, 446][i]}
                cy={387}
                r="8"
                fill={["#c9d9ed", "#d2eede", "#decde9"][i]}
                stroke={ink}
              />
              <T x={[193, 329, 446][i]} y={387} size={9} align="middle">
                {["◴", "▤", "▣"][i]}
              </T>
            </g>
          ),
      )}
      {many(
        34,
        (i) =>
          t > 20 + i * 0.065 && (
            <path
              d={`M${76 + i * 25.5} 456h7l-3.5 6Z`}
              fill={yellow}
              stroke={ink}
              strokeWidth=".7"
            />
          ),
      )}
      <Line x={cursor} y={308} X={cursor} Y={466} c="#cd5650" w={1.25} />
      <path
        d={`M${cursor - 5} 302h10v7l-5 6l-5 -6Z`}
        fill="#d96763"
        stroke={ink}
        strokeWidth=".8"
      />
      <TrimEffects t={t} />
      {t >= 21.35 && (
        <g>
          <Box x={892} y={424} w={36} h={25} color={yellow} />
          <T x={910} y={437} align="middle" size={9}>
            ▾ 卡点
          </T>
        </g>
      )}
      <T x={36} y={510} size={9} color="#969081">
        −　 ──○────　＋
      </T>
      <T x={926} y={510} size={9} color="#999386" align="end">
        片段 4 · 总时长 0:10.4
      </T>
    </g>
  );
}
