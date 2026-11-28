import React from "react";

export const ink = "#29241f",
  paper = "#faf7ef",
  yellow = "#f2c553",
  mint = "#83c2b1";
export const many = (n, fn) =>
  Array.from({ length: n }, (_, i) => (
    <React.Fragment key={i}>{fn(i)}</React.Fragment>
  ));
export const Box = ({
  x,
  y,
  w,
  h,
  r = 4,
  color = paper,
  stroke = ink,
  sw = 1.4,
  ...rest
}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    fill={color}
    stroke={stroke}
    strokeWidth={sw}
    {...rest}
  />
);
export const T = ({
  x,
  y,
  size = 12,
  align = "start",
  color = ink,
  children,
  ...props
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={color}
    textAnchor={align}
    dominantBaseline="middle"
    {...props}
  >
    {children}
  </text>
);
export const Line = ({ x, y, X, Y, c = ink, w = 1 }) => (
  <path d={`M${x} ${y} L${X} ${Y}`} stroke={c} strokeWidth={w} />
);
const red = "#ce6d51";
function Face({ mood, t }) {
  const blink = Math.round(t * 30) % 97 < 3;
  return (
    <g>
      {[-8, 8].map((x, i) => {
        if (mood === "stars")
          return (
            <path
              key={x}
              d={`M${x} -10l2.1 4 3.3 1.3-3.6 2L${x} 2l-1.8-4.7-3.6-2 3.5-1.4Z`}
              fill="#ffd04f"
              stroke={ink}
              strokeWidth=".85"
            />
          );
        if (mood === "confused")
          return (
            <g key={x}>
              <ellipse
                cx={x}
                cy="-5"
                rx="4.8"
                ry="5.4"
                fill="#fffaf1"
                stroke={ink}
              />
              <circle cx={x + 1} cy="-6" r="2.1" fill={ink} />
            </g>
          );
        if (mood === "focused" || mood === "flat" || blink)
          return (
            <path
              key={x}
              d={`M${x - 3.5} ${mood === "focused" ? (i ? -4 : -6) : -5}l6.8 ${mood === "focused" ? (i ? -2.2 : 2.2) : 0}`}
              fill="none"
              stroke={ink}
              strokeWidth="2.15"
            />
          );
        if (mood === "happy")
          return (
            <path
              key={x}
              d={`M${x - 3.4} -3q3.4 -5.8 6.8 0`}
              fill="none"
              stroke={ink}
              strokeWidth="1.7"
            />
          );
        return (
          <g key={x}>
            <ellipse cx={x} cy="-5" rx="1.9" ry="3.6" fill={ink} />
            <circle cx={x - 0.4} cy="-6.5" r=".65" fill="white" />
          </g>
        );
      })}
    </g>
  );
}

export function Mascot({
  x = 0,
  y = 0,
  scale = 1,
  tilt = 0,
  arm,
  glasses = false,
  glassesDrop = 0,
  mood = "neutral",
  dance = false,
  t = 0,
}) {
  const wave = Math.sin(t * 8);
  const hand = (x, y, X, Y) => (
    <g>
      <path
        d={`M${x} ${y} Q${x + (X - x) * 0.38} ${y - 2} ${X} ${Y}`}
        fill="none"
        stroke={ink}
        strokeWidth="5.8"
      />
      <path
        d={`M${x} ${y} Q${x + (X - x) * 0.38} ${y - 2} ${X} ${Y}`}
        fill="none"
        stroke={red}
        strokeWidth="3.8"
      />
      <circle cx={X} cy={Y} r="3.7" fill={red} stroke={ink} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
      {[-22, -14, 11, 19].map((a, i) => (
        <Box
          key={a}
          x={a}
          y={11}
          w={5}
          h={13 + (dance ? wave * (i - 1) : 0)}
          r={1}
          color={red}
        />
      ))}
      {hand(
        -23,
        0,
        arm?.[0] ?? (dance ? -35 : -29),
        arm?.[1] ?? (dance ? -15 + wave * 4 : 0),
      )}
      {hand(
        23,
        0,
        arm?.[2] ?? (dance ? 35 : 29),
        arm?.[3] ?? (dance ? -15 - wave * 4 : 0),
      )}
      <Box x={-24} y={-17} w={48} h={32} r={3.5} color={red} />
      <Line x={-20} y={-14} X={-9} Y={-14} c="#eda388" w={1.5} />
      <Face t={t} mood={dance ? "happy" : mood} />
      {glasses && (
        <g transform={`translate(0 ${glassesDrop * 14})`}>
          <path
            d="M-20 -23H20Q18 -13 11 -15Q5 -15 2 -21H-1Q-7 -11 -15 -16Z"
            fill={ink}
          />
          <path d="M-16 -21h4m17 0h4" stroke="#aaa39c" strokeWidth=".9" />
        </g>
      )}
    </g>
  );
}
function Night({ t }) {
  return (
    <>
      <rect width="100" height="150" fill="url(#sky)" />
      {many(37, (i) => (
        <circle
          cx={(i * 37.2) % 100}
          cy={(i * 17.3) % 93}
          r={i % 5 === 0 ? 0.9 : 0.38}
          fill="#fff2be"
          opacity={0.6 + 0.3 * Math.sin(i + t * 2)}
        />
      ))}
      <path
        d="M71 22C60 26 63 43 75 44Q84 43 87 36Q70 36 73 20Z"
        fill="#f5c95e"
        stroke={ink}
      />
      {many(17, (i) => {
        const x = (i % 9) * 13 - (i < 9 ? 2 : 6),
          y = (i < 9 ? 79 : 100) + ((i * 19) % 29);
        return (
          <g>
            <rect
              x={x}
              y={y}
              width={14}
              height={80}
              fill={i < 9 ? "#464675" : "#31344e"}
              stroke={ink}
            />
            {many(12, (k) => (
              <rect
                x={x + 2 + (k % 3) * 4}
                y={y + 4 + Math.floor(k / 3) * 7}
                width="1.7"
                height="2.6"
                fill={(i + k) % 3 ? "#dfc96d" : "#595979"}
              />
            ))}
          </g>
        );
      })}
    </>
  );
}
function Ramen({ t }) {
  const lift = 3 * Math.sin(t * 3);
  return (
    <>
      <rect width="100" height="150" fill="#f3dda3" />
      <rect y="99" width="100" height="60" fill="#e8b87f" />
      {many(4, (i) => (
        <Box x={i * 25} y={-2} w={24} h={30} r={1} color="#474e8a" />
      ))}
      <T x={50} y={18} size={12} color="white" align="middle">
        ●　拉　面　●
      </T>
      <path
        d="M10 82Q17 123 49 123Q81 123 90 82"
        fill="#fff8e8"
        stroke={ink}
        strokeWidth="1.6"
      />
      <ellipse cx="50" cy="82" rx="40" ry="11" fill="#f6f0d8" stroke={ink} />
      <ellipse cx="50" cy="83" rx="34" ry="7.5" fill="#9c683f" />
      {many(6, (i) => (
        <ellipse
          cx={27 + i * 8}
          cy={82 + (i % 2) * 2}
          rx={5}
          ry={3}
          fill={["#fbd66d", "#e8928f", "#faf4cd", "#53623f"][i % 4]}
          stroke={ink}
          strokeWidth=".7"
        />
      ))}
      <path d="M14 91Q48 104 87 91L84 98Q49 109 17 97Z" fill="#db8b91" />
      {many(6, (i) => (
        <path
          d={`M${51 + i * 0.75} ${58 + lift}q-1 15 ${i - 4} 25`}
          stroke="#f8efbc"
          fill="none"
          strokeWidth="1.3"
        />
      ))}
      {[0, 2.7].map((a) => (
        <path
          key={a}
          d={`M${52 + a} ${58 + lift}L104 ${16 + a * 2 + lift}`}
          stroke={ink}
          strokeWidth="1.3"
        />
      ))}
    </>
  );
}
function Dog({ t }) {
  return (
    <>
      <rect width="100" height="150" fill="#bcebdd" />
      <g
        transform={`translate(0 ${1.6 * Math.sin(t * 3)})`}
        stroke={ink}
        strokeWidth="1.3"
      >
        <ellipse cx="52" cy="131" rx="40" ry="43" fill="#cf9058" />
        <ellipse
          cx="52"
          cy="128"
          rx="21"
          ry="28"
          fill="#fff9ed"
          stroke="none"
        />
        <path d="M22 72L26 39L45 57M65 56L84 45L83 79" fill="#d28952" />
        <path
          d="M25 60L28 48L36 57M73 56L80 51L80 63"
          fill="#edb19e"
          stroke="none"
        />
        <ellipse cx="53" cy="80" rx="33" ry="29" fill="#d7965d" />
        <path
          d="M21 82Q30 75 51 84Q69 77 86 84Q79 109 50 108Q27 106 21 82Z"
          fill="#fff8ed"
          stroke="none"
        />
        {[-1, 1].map((side, i) => (
          <g key={side}>
            <ellipse
              cx={52 + side * 16}
              cy="69"
              rx="2"
              ry="1.6"
              fill="#ffedd0"
              stroke="none"
            />
            <ellipse
              cx={52 + side * 21}
              cy="88"
              rx="4"
              ry="2.2"
              fill="#ecadad"
              stroke="none"
            />
            {Math.sin(t * 3) > 0.15 || (t >= 13 && t < 13.8) ? (
              <path d={`M${52 + side * 14 - 3} 79q3 -5 6 0`} fill="none" />
            ) : (
              <g>
                <ellipse
                  cx={52 + side * 14}
                  cy="78"
                  rx="1.6"
                  ry="2.3"
                  fill={ink}
                />
                <circle
                  cx={51.7 + side * 14}
                  cy="77"
                  r=".7"
                  fill="white"
                  stroke="none"
                />
              </g>
            )}
          </g>
        ))}
        <path d="M48 89q2 4 4 1q3 4 6-1" fill="none" />
        <path
          d="M27 101q22 16 49 0"
          fill="none"
          stroke="#aa4b45"
          strokeWidth="3"
        />
        <circle cx="52" cy="109" r="2.8" fill="#f5c956" />
        <ellipse cx="52" cy="86" rx="2.6" ry="1.8" />
        <path
          d="M13 54q-9 -9 -12 -2q0 4 11 11q10 -10 6 -12q-3 -3 -5 3Z"
          fill="#e98fa1"
        />
      </g>
    </>
  );
}
function Disco({ t }) {
  return (
    <>
      <rect width="100" height="150" fill="url(#danceBg)" />
      {many(5, (i) => (
        <path
          d={`M50 20L${i * 38 - 50 + 10 * Math.sin(t * 2)} 107h17Z`}
          fill="#f8cdfb"
          opacity=".2"
        />
      ))}
      <path d="M50 0V15" stroke={ink} />
      <circle cx="50" cy="24" r="10" fill="#c6beef" stroke={ink} />
      {many(12, (i) => (
        <rect
          x={44 + (i % 4) * 3}
          y={19 + Math.floor(i / 4) * 3}
          width="2.5"
          height="2.5"
          fill={i % 3 ? "#e4ddfa" : "#9695c8"}
        />
      ))}
      <rect y="101" width="100" height="49" fill="#3b3e67" />
      {many(36, (i) => {
        let row = Math.floor(i / 9),
          col = (i % 9) - 4,
          ya = 103 + row * row * 2.7,
          yb = 103 + (row + 1) ** 2 * 2.7;
        return (
          <path
            d={`M${50 + col * (9 + row * 3)} ${ya}l${9 + row * 3} 0L${50 + (col + 1) * (12 + row * 3)} ${yb}H${50 + col * (12 + row * 3)}Z`}
            fill={
              (i * 17 + Math.floor(t * 3)) % 23 === 0
                ? "#ccb06c"
                : (i * 11 + Math.floor(t * 3)) % 17 === 0
                  ? "#6caab1"
                  : ["#6162ab", "#414374", "#6b8bb5", "#8981ad"][(i + row) % 4]
            }
          />
        );
      })}
      <Mascot
        x={50}
        y={102 + 2 * Math.sin(t * 8)}
        scale={0.87}
        tilt={5 * Math.sin(t * 8)}
        dance
        t={t}
      />
    </>
  );
}
export const names = ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"];
export function ArtDefs({ t }) {
  const scenes = [Night, Ramen, Dog, Disco];
  return (
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stopColor="#353955" />
        <stop offset="1" stopColor="#55528c" />
      </linearGradient>
      <linearGradient id="danceBg" x2="0" y2="1">
        <stop stopColor="#6963aa" />
        <stop offset="1" stopColor="#dc9ac4" />
      </linearGradient>
      {scenes.map((Scene, i) => (
        <g key={i} id={"art" + i}>
          <Scene t={t} />
        </g>
      ))}
    </defs>
  );
}
export function Art({ i, x, y, w, h, thumb = false }) {
  return (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox={thumb ? "0 28 100 100" : "0 0 100 150"}
      preserveAspectRatio={thumb ? "xMidYMid slice" : "none"}
      overflow="hidden"
    >
      <use href={"#art" + i} />
    </svg>
  );
}
