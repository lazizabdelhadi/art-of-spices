"use client";

import React from "react";

export function CinnamonStickSvg({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-24 40 40)">
        <rect
          x="10"
          y="28"
          width="60"
          height="14"
          rx="7"
          fill="url(#cinnamonGrad1)"
        />
        <rect
          x="14"
          y="39"
          width="54"
          height="12"
          rx="6"
          fill="url(#cinnamonGrad2)"
        />
        <ellipse cx="67" cy="35" rx="4.5" ry="6.5" fill="#4A2511" />
        <ellipse cx="67" cy="35" rx="2.5" ry="4" fill="#D98222" opacity="0.55" />
        <path
          d="M18 33H58"
          stroke="#E8AA35"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <linearGradient id="cinnamonGrad1" x1="10" y1="28" x2="70" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8A4B22" />
          <stop offset="0.55" stopColor="#653216" />
          <stop offset="1" stopColor="#3B1B0C" />
        </linearGradient>
        <linearGradient id="cinnamonGrad2" x1="14" y1="39" x2="68" y2="51" gradientUnits="userSpaceOnUse">
          <stop stopColor="#723A1A" />
          <stop offset="1" stopColor="#2F160A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CardamomPodSvg({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(28 32 32)">
        <path
          d="M32 10C41 16 46 26 44 38C42 48 36 53 32 55C28 53 22 48 20 38C18 26 23 16 32 10Z"
          fill="url(#cardamomGrad)"
        />
        <path
          d="M32 12C35 22 35 42 32 53"
          stroke="#D8BE99"
          strokeOpacity="0.5"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M25 20C27 29 27 40 26 48"
          stroke="#3E4A29"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M39 20C37 29 37 40 38 48"
          stroke="#3E4A29"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <linearGradient id="cardamomGrad" x1="20" y1="12" x2="44" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8A9B64" />
          <stop offset="0.55" stopColor="#657447" />
          <stop offset="1" stopColor="#434E2E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function StarAniseSvg({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(40,40)">
        {Array.from({ length: 8 }).map((_, idx) => (
          <g key={idx} transform={`rotate(${idx * 45})`}>
            <path
              d="M0 -6C5 -14 7 -25 0 -32C-7 -25 -5 -14 0 -6Z"
              fill="url(#anisePetal)"
              stroke="#24140E"
              strokeWidth="0.8"
            />
            <ellipse cx="0" cy="-19" rx="2.1" ry="4.5" fill="#D98222" opacity="0.6" />
          </g>
        ))}
        <circle cx="0" cy="0" r="6" fill="#462211" />
        <circle cx="0" cy="0" r="2.5" fill="#E8AA35" opacity="0.7" />
      </g>
      <defs>
        <linearGradient id="anisePetal" x1="0" y1="-32" x2="0" y2="-6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3C1B" />
          <stop offset="1" stopColor="#3B1A0B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SaffronThreadSvg({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 48C22 36 28 24 47 13"
        stroke="url(#saffronStroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M21 51C30 41 37 29 52 21"
        stroke="url(#saffronStroke)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M10 38C22 30 31 20 40 10"
        stroke="#E8AA35"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <defs>
        <linearGradient id="saffronStroke" x1="14" y1="48" x2="52" y2="13" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A62B17" />
          <stop offset="0.6" stopColor="#D98222" />
          <stop offset="1" stopColor="#E8AA35" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BrandCrestSvg({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="#24140E"
        stroke="url(#crestGold)"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="#D8BE99"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      {/* Stylized Mortar & Spice Leaves */}
      <path
        d="M20 35C20 43 25 48 32 48C39 48 44 43 44 35H20Z"
        fill="url(#crestGold)"
      />
      <path
        d="M25 48H39L37 52H27L25 48Z"
        fill="#D98222"
      />
      <path
        d="M32 14C34 21 31 28 27 33C24 27 26 19 32 14Z"
        fill="#657447"
      />
      <path
        d="M33 17C38 22 39 28 35 33C32 28 31 22 33 17Z"
        fill="#E8AA35"
      />
      <path
        d="M42 20L36 34"
        stroke="#F6E9D2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="crestGold" x1="16" y1="16" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E9D2" />
          <stop offset="0.5" stopColor="#E8AA35" />
          <stop offset="1" stopColor="#D98222" />
        </linearGradient>
      </defs>
    </svg>
  );
}
