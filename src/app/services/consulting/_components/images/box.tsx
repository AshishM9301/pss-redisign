import * as React from "react";
const Box = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={400}
    height={350}
    viewBox="0 0 400 350"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient
        id="cubeGrad"
        x1={100}
        y1={50}
        x2={300}
        y2={250}
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#FF7A00" />
        <stop offset="60%" stopColor="#AF308F" />
        <stop offset="100%" stopColor="#4B1D4E" />
      </linearGradient>
      <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#55C1FF" />
        <stop offset="100%" stopColor="#1B6DF1" />
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation={8} />
        <feOffset dx={0} dy={10} />
        <feComponentTransfer>
          <feFuncA type="linear" slope={0.4} />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path
      d="M50 180 L200 90 L350 180 L200 270 Z"
      fill="white"
      fillOpacity={0.03}
    />
    <g filter="url(#shadow)">
      <path
        d="M140 100 L230 50 L320 100 L230 150 Z"
        fill="url(#cubeGrad)"
        stroke="white"
        strokeOpacity={0.4}
        strokeWidth={1.2}
      />
      <path
        d="M230 150 L320 100 L320 210 L230 260 Z"
        fill="url(#cubeGrad)"
        stroke="white"
        strokeOpacity={0.3}
        strokeWidth={0.8}
      />
      <path
        d="M80 135 L170 85 L260 135 L170 185 Z"
        fill="url(#cubeGrad)"
        stroke="white"
        strokeOpacity={0.6}
        strokeWidth={1.2}
      />
      <path
        d="M80 135 L80 245 L170 295 L170 185 Z"
        fill="url(#cubeGrad)"
        stroke="white"
        strokeOpacity={0.3}
        strokeWidth={0.8}
      />
      <path
        d="M170 185 L170 295 L260 245 L260 135 Z"
        fill="url(#cubeGrad)"
        stroke="white"
        strokeOpacity={0.3}
        strokeWidth={0.8}
      />
    </g>
    <circle
      cx={145}
      cy={99}
      r={4.5}
      fill="#FF7A00"
      stroke="white"
      strokeWidth={1.2}
    />
    <g filter="url(#shadow)">
      <circle cx={270} cy={225} r={55} fill="url(#blueGrad)" />
      <circle
        cx={270}
        cy={225}
        r={56}
        stroke="white"
        strokeWidth={1.5}
        strokeOpacity={0.25}
        fill="none"
      />
      <g
        transform="translate(270, 225)"
        stroke="white"
        strokeWidth={2.5}
        strokeLinecap="round"
      >
        <rect
          x={-11}
          y={-11}
          width={22}
          height={22}
          rx={6}
          fill="white"
          fillOpacity={0.3}
          strokeWidth={2}
        />
        <line x1={0} y1={-12} x2={0} y2={-25} />
        <line x1={0} y1={12} x2={0} y2={25} />
        <line x1={-12} y1={-6} x2={-22} y2={-12} />
        <line x1={12} y1={-6} x2={22} y2={-12} />
        <line x1={-12} y1={6} x2={-22} y2={12} />
        <line x1={12} y1={6} x2={22} y2={12} />
        <circle cx={0} cy={-28} r={3.5} fill="white" stroke="none" />
        <circle cx={0} cy={28} r={3.5} fill="white" stroke="none" />
        <circle cx={-25} cy={-14} r={3.5} fill="white" stroke="none" />
        <circle cx={25} cy={-14} r={3.5} fill="white" stroke="none" />
        <circle cx={-25} cy={14} r={3.5} fill="white" stroke="none" />
        <circle cx={25} cy={14} r={3.5} fill="white" stroke="none" />
      </g>
    </g>
  </svg>
);
export default Box;
