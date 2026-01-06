import * as React from "react";
const Graph2 = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={400}
    height={350}
    viewBox="0 0 400 350"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF8E3C" />
        <stop offset="50%" stopColor="#FF4B91" />
        <stop offset="100%" stopColor="#4E86FF" />
      </linearGradient>
      <linearGradient id="checkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF8E3C" />
        <stop offset="100%" stopColor="#FF4B91" />
      </linearGradient>
    </defs>
    <g fontFamily="sans-serif" fontSize={14} fill="#888">
      <text x={40} y={55} textAnchor="end">
        {"800"}
      </text>
      <line x1={55} y1={50} x2={350} y2={50} stroke="#333" strokeWidth={1} />
      <text x={40} y={115} textAnchor="end">
        {"600"}
      </text>
      <line x1={55} y1={110} x2={350} y2={110} stroke="#333" strokeWidth={1} />
      <text x={40} y={175} textAnchor="end">
        {"400"}
      </text>
      <line x1={55} y1={170} x2={350} y2={170} stroke="#333" strokeWidth={1} />
      <text x={40} y={235} textAnchor="end">
        {"200"}
      </text>
      <line x1={55} y1={230} x2={350} y2={230} stroke="#333" strokeWidth={1} />
      <text x={40} y={295} textAnchor="end">
        {"0"}
      </text>
      <line x1={55} y1={290} x2={350} y2={290} stroke="#333" strokeWidth={1} />
    </g>
    <rect
      x={75}
      y={185}
      width={35}
      height={105}
      rx={8}
      fill="url(#barGradient)"
    />
    <rect
      x={130}
      y={150}
      width={35}
      height={140}
      rx={8}
      fill="url(#barGradient)"
    />
    <rect
      x={185}
      y={115}
      width={35}
      height={175}
      rx={8}
      fill="url(#barGradient)"
    />
    <rect
      x={240}
      y={160}
      width={35}
      height={130}
      rx={8}
      fill="url(#barGradient)"
    />
    <rect
      x={295}
      y={90}
      width={35}
      height={200}
      rx={8}
      fill="url(#barGradient)"
    />
    <circle cx={312.5} cy={45} r={30} fill="url(#checkGradient)" />
    <circle
      cx={312.5}
      cy={45}
      r={31}
      stroke="white"
      strokeWidth={1.5}
      fill="none"
      opacity={0.3}
    />
    <path
      d="M302 45 L310 53 L323 38"
      stroke="white"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <text
      x={202}
      y={330}
      textAnchor="middle"
      fontFamily="sans-serif"
      fontSize={18}
      fill="white"
    >
      {"Revenue"}
    </text>
  </svg>
);
export default Graph2;
