import * as React from "react";
const Tree = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={400}
    height={350}
    viewBox="0 0 300 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF8E3C" />
        <stop offset="100%" stopColor="#FF4B91" />
      </linearGradient>
    </defs>
    <path
      d="M150 70 V110             M150 110 H215 Q225 110 225 120 V155             M150 110 H85 Q75 110 75 120 V155             M150 110 V155"
      stroke="white"
      strokeWidth={3}
      strokeLinecap="round"
      fill="none"
    />
    <rect
      x={90}
      y={20}
      width={120}
      height={50}
      rx={25}
      fill="url(#nodeGradient)"
    />
    <circle cx={75} cy={185} r={30} fill="url(#nodeGradient)" />
    <circle cx={150} cy={185} r={30} fill="url(#nodeGradient)" />
    <circle cx={225} cy={185} r={30} fill="url(#nodeGradient)" />
  </svg>
);
export default Tree;
