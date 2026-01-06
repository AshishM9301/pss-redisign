import * as React from "react";
const Graph1 = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={400}
    height={350}
    viewBox="0 0 400 350"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient id="chartBg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF8E3C" />
        <stop offset="100%" stopColor="#FF4B91" />
      </linearGradient>
    </defs>
    <rect width={400} height={350} rx={13} fill="url(#chartBg)" />
    <g
      stroke="white"
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1={85} y1={250} x2={155} y2={160} />
      <line x1={185} y1={160} x2={225} y2={190} />
      <line x1={255} y1={190} x2={335} y2={85} />
    </g>
    <circle
      cx={70}
      cy={270}
      r={22}
      stroke="white"
      strokeWidth={10}
      fill="none"
    />
    <circle
      cx={170}
      cy={145}
      r={22}
      stroke="white"
      strokeWidth={10}
      fill="none"
    />
    <circle
      cx={240}
      cy={205}
      r={22}
      stroke="white"
      strokeWidth={10}
      fill="none"
    />
    <rect
      x={330}
      y={40}
      width={44}
      height={44}
      rx={12}
      stroke="white"
      strokeWidth={10}
      fill="none"
    />
  </svg>
);
export default Graph1;
