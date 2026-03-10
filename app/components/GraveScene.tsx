"use client";

import { useState } from "react";

const G = "#b8d0f0"; // ghost color
const E = "#1a2840"; // eye color

function Ghost({ x, y, cls }: { x: number; y: number; cls: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={`ghost ${cls}`}>
        <rect x="4"  y="0"  width="4" height="2" fill={G} />
        <rect x="2"  y="2"  width="8" height="2" fill={G} />
        <rect x="1"  y="4"  width="10" height="2" fill={G} />
        <rect x="1"  y="6"  width="10" height="2" fill={G} />
        <rect x="1"  y="8"  width="10" height="2" fill={G} />
        <rect x="1"  y="10" width="10" height="2" fill={G} />
        <rect x="1"  y="12" width="2" height="2" fill={G} />
        <rect x="5"  y="12" width="2" height="2" fill={G} />
        <rect x="9"  y="12" width="2" height="2" fill={G} />
        <rect x="3"  y="6"  width="2" height="2" fill={E} />
        <rect x="7"  y="6"  width="2" height="2" fill={E} />
      </g>
    </g>
  );
}

export function GraveScene() {
  const [haunted, setHaunted] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto select-none flex flex-col items-center">
      <svg
        viewBox="0 0 320 180"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full ${haunted ? "haunted" : ""}`}
        style={{ imageRendering: "pixelated", shapeRendering: "crispEdges" }}
      >
        {/* ── Sky ── */}
        <rect width="320" height="132" fill="#05080f" />

        {/* ── Stars ── */}
        <rect className="star-a" x="14"  y="8"  width="2" height="2" fill="#f0e8d0" />
        <rect className="star-c" x="44"  y="22" width="2" height="2" fill="#f0e8d0" />
        <rect className="star-b" x="78"  y="7"  width="2" height="2" fill="#f0e8d0" />
        <rect className="star-a" x="108" y="18" width="2" height="2" fill="#f0e8d0" />
        <rect className="star-c" x="148" y="4"  width="2" height="2" fill="#f0e8d0" />
        <rect className="star-b" x="192" y="16" width="2" height="2" fill="#f0e8d0" />
        <rect className="star-a" x="230" y="9"  width="2" height="2" fill="#f0e8d0" />
        <rect className="star-b" x="22"  y="42" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-a" x="64"  y="52" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-c" x="102" y="38" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-b" x="180" y="44" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-a" x="218" y="56" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-c" x="256" y="36" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-b" x="294" y="50" width="2" height="2" fill="#c8c0a8" />
        <rect className="star-c" x="36"  y="68" width="2" height="2" fill="#908870" />
        <rect className="star-a" x="90"  y="74" width="2" height="2" fill="#908870" />
        <rect className="star-b" x="240" y="70" width="2" height="2" fill="#908870" />
        <rect className="star-c" x="302" y="64" width="2" height="2" fill="#908870" />

        {/* ── Moon (top-right) ── */}
        <g className="moon-group">
          <rect x="268" y="8"  width="2"  height="34" fill="#f0d860" />
          <rect x="270" y="6"  width="6"  height="38" fill="#f0d860" />
          <rect x="276" y="4"  width="10" height="40" fill="#f0d860" />
          <rect x="286" y="6"  width="6"  height="38" fill="#f0d860" />
          <rect x="292" y="8"  width="2"  height="34" fill="#f0d860" />
          <rect x="276" y="14" width="6"  height="6"  fill="#d8b840" />
          <rect x="282" y="26" width="4"  height="4"  fill="#d8b840" />
          <rect x="272" y="28" width="4"  height="4"  fill="#d8b840" />
        </g>

        {/* ── Far-back tombstones (silhouettes) ── */}
        <g transform="translate(12, 100)">
          <rect x="6"  y="0"  width="12" height="2"  fill="#2e3840" />
          <rect x="4"  y="2"  width="16" height="2"  fill="#2e3840" />
          <rect x="2"  y="4"  width="20" height="18" fill="#2e3840" />
          <rect x="-2" y="22" width="28" height="4"  fill="#262e38" />
        </g>
        <g transform="translate(118, 88)">
          <rect x="8"  y="0"  width="14" height="3"  fill="#323c48" />
          <rect x="4"  y="3"  width="22" height="3"  fill="#323c48" />
          <rect x="0"  y="6"  width="30" height="24" fill="#323c48" />
          <rect x="6"  y="10" width="4"  height="14" fill="#282e3a" />
          <rect x="2"  y="16" width="12" height="4"  fill="#282e3a" />
          <rect x="-4" y="30" width="38" height="4"  fill="#2a3240" />
        </g>
        <g transform="translate(186, 92)">
          <rect x="6"  y="0"  width="16" height="3"  fill="#2e3a36" />
          <rect x="2"  y="3"  width="24" height="3"  fill="#2e3a36" />
          <rect x="0"  y="6"  width="28" height="20" fill="#2e3a36" />
          <rect x="0"  y="6"  width="2"  height="20" fill="#3e4a46" />
          <rect x="26" y="6"  width="2"  height="20" fill="#1e2a26" />
          <rect x="-4" y="26" width="36" height="4"  fill="#26322e" />
        </g>
        <g transform="translate(298, 98)">
          <rect x="4"  y="0"  width="10" height="2"  fill="#2a3440" />
          <rect x="2"  y="2"  width="14" height="2"  fill="#2a3440" />
          <rect x="0"  y="4"  width="18" height="16" fill="#2a3440" />
          <rect x="-2" y="20" width="22" height="3"  fill="#222c38" />
        </g>

        {/* ── Mid tombstone left (cross) ── */}
        <g transform="translate(30, 90)">
          <rect x="10" y="0"  width="22" height="4"  fill="#687280" />
          <rect x="6"  y="4"  width="30" height="4"  fill="#687280" />
          <rect x="2"  y="8"  width="38" height="4"  fill="#687280" />
          <rect x="0"  y="12" width="42" height="32" fill="#687280" />
          <rect x="0"  y="12" width="2"  height="32" fill="#8a9aaa" />
          <rect x="0"  y="12" width="42" height="2"  fill="#8a9aaa" />
          <rect x="40" y="12" width="2"  height="32" fill="#404d5a" />
          <rect x="0"  y="42" width="42" height="2"  fill="#404d5a" />
          <rect x="18" y="16" width="6"  height="22" fill="#2e3d4c" />
          <rect x="10" y="22" width="22" height="6"  fill="#2e3d4c" />
          <rect x="-4" y="44" width="50" height="6"  fill="#586472" />
          <rect x="-8" y="50" width="58" height="4"  fill="#48545e" />
        </g>

        {/* ── Mid tombstone center-left (RIP arch) ── */}
        <g transform="translate(110, 86)">
          <rect x="12" y="0"  width="18" height="4"  fill="#5a6870" />
          <rect x="6"  y="4"  width="30" height="4"  fill="#5a6870" />
          <rect x="2"  y="8"  width="38" height="4"  fill="#5a6870" />
          <rect x="0"  y="12" width="42" height="36" fill="#5a6870" />
          <rect x="0"  y="12" width="2"  height="36" fill="#7a8a92" />
          <rect x="0"  y="12" width="42" height="2"  fill="#7a8a92" />
          <rect x="40" y="12" width="2"  height="36" fill="#3a4850" />
          {/* R */}
          <rect x="4"  y="20" width="2"  height="12" fill="#2a3840" />
          <rect x="4"  y="20" width="8"  height="2"  fill="#2a3840" />
          <rect x="12" y="20" width="2"  height="6"  fill="#2a3840" />
          <rect x="4"  y="26" width="8"  height="2"  fill="#2a3840" />
          <rect x="10" y="28" width="4"  height="4"  fill="#2a3840" />
          {/* I */}
          <rect x="18" y="20" width="6"  height="2"  fill="#2a3840" />
          <rect x="20" y="22" width="2"  height="8"  fill="#2a3840" />
          <rect x="18" y="30" width="6"  height="2"  fill="#2a3840" />
          {/* P */}
          <rect x="28" y="20" width="2"  height="12" fill="#2a3840" />
          <rect x="28" y="20" width="8"  height="2"  fill="#2a3840" />
          <rect x="36" y="20" width="2"  height="6"  fill="#2a3840" />
          <rect x="28" y="26" width="8"  height="2"  fill="#2a3840" />
          <rect x="-4" y="48" width="50" height="6"  fill="#4a5860" />
          <rect x="-8" y="54" width="58" height="4"  fill="#3a4850" />
        </g>

        {/* ── Mid tombstone center-right (obelisk) ── */}
        <g transform="translate(172, 84)">
          <rect x="14" y="0"  width="10" height="4"  fill="#607060" />
          <rect x="10" y="4"  width="18" height="4"  fill="#607060" />
          <rect x="6"  y="8"  width="26" height="4"  fill="#607060" />
          <rect x="4"  y="12" width="30" height="4"  fill="#607060" />
          <rect x="2"  y="16" width="34" height="42" fill="#607060" />
          <rect x="2"  y="16" width="2"  height="42" fill="#809080" />
          <rect x="34" y="16" width="2"  height="42" fill="#405040" />
          <rect x="6"  y="24" width="26" height="2"  fill="#405040" />
          <rect x="6"  y="48" width="26" height="2"  fill="#405040" />
          <rect x="-2" y="58" width="42" height="6"  fill="#506050" />
          <rect x="-6" y="64" width="50" height="4"  fill="#405040" />
        </g>

        {/* ── Mid tombstone right (arch + RIP) ── */}
        <g transform="translate(240, 88)">
          <rect x="10" y="0"  width="22" height="4"  fill="#5a6a5c" />
          <rect x="6"  y="4"  width="30" height="4"  fill="#5a6a5c" />
          <rect x="2"  y="8"  width="38" height="4"  fill="#5a6a5c" />
          <rect x="0"  y="12" width="42" height="34" fill="#5a6a5c" />
          <rect x="0"  y="12" width="2"  height="34" fill="#7a8a7c" />
          <rect x="0"  y="12" width="42" height="2"  fill="#7a8a7c" />
          <rect x="40" y="12" width="2"  height="34" fill="#3a4a3c" />
          {/* R */}
          <rect x="4"  y="20" width="2"  height="14" fill="#2a3a2c" />
          <rect x="4"  y="20" width="8"  height="2"  fill="#2a3a2c" />
          <rect x="12" y="20" width="2"  height="6"  fill="#2a3a2c" />
          <rect x="4"  y="26" width="8"  height="2"  fill="#2a3a2c" />
          <rect x="10" y="28" width="4"  height="6"  fill="#2a3a2c" />
          {/* I */}
          <rect x="18" y="20" width="8"  height="2"  fill="#2a3a2c" />
          <rect x="20" y="22" width="4"  height="10" fill="#2a3a2c" />
          <rect x="18" y="32" width="8"  height="2"  fill="#2a3a2c" />
          {/* P */}
          <rect x="30" y="20" width="2"  height="14" fill="#2a3a2c" />
          <rect x="30" y="20" width="8"  height="2"  fill="#2a3a2c" />
          <rect x="38" y="20" width="2"  height="6"  fill="#2a3a2c" />
          <rect x="30" y="26" width="8"  height="2"  fill="#2a3a2c" />
          <rect x="-4" y="46" width="50" height="6"  fill="#4a5a4c" />
          <rect x="-8" y="52" width="58" height="4"  fill="#3a4a3c" />
        </g>

        {/* ── Candles ── */}
        <g transform="translate(80, 124)">
          <rect x="0" y="0"  width="6" height="10" fill="#d4c89e" />
          <rect x="1" y="-2" width="4" height="2"  fill="#e0c060" />
          <g className="flame-a" style={{ transformOrigin: "3px 10px" }}>
            <rect x="1" y="-8"  width="4" height="6" fill="#e86400" />
            <rect x="2" y="-12" width="2" height="4" fill="#f0b800" />
          </g>
        </g>
        <g transform="translate(236, 124)">
          <rect x="0" y="0"  width="6" height="10" fill="#d4c89e" />
          <rect x="1" y="-2" width="4" height="2"  fill="#e0c060" />
          <g className="flame-b" style={{ transformOrigin: "3px 10px" }}>
            <rect x="1" y="-8"  width="4" height="6" fill="#e86400" />
            <rect x="2" y="-12" width="2" height="4" fill="#f0b800" />
          </g>
        </g>

        {/* ── Ground ── */}
        <rect x="0" y="132" width="320" height="48" fill="#0d1a0d" />
        <rect x="0" y="130" width="320" height="4" fill="#1e3018" />
        {[8,22,38,60,88,118,145,170,200,230,262,290,308].map((x, i) => (
          <g key={i}>
            <rect x={x}     y={126} width="2" height="6" fill="#2d4a1a" />
            <rect x={x + 3} y={127} width="2" height="5" fill="#2d4a1a" />
            <rect x={x + 6} y={126} width="2" height="7" fill="#3a5a22" />
          </g>
        ))}

        {/* ── Dirt mounds ── */}
        <rect x="46"  y="130" width="30" height="3" fill="#1a1008" />
        <rect x="50"  y="127" width="22" height="3" fill="#221408" />
        <rect x="124" y="131" width="28" height="3" fill="#1a1008" />
        <rect x="128" y="128" width="20" height="3" fill="#221408" />
        <rect x="184" y="130" width="32" height="3" fill="#1a1008" />
        <rect x="188" y="127" width="24" height="3" fill="#221408" />
        <rect x="254" y="131" width="28" height="3" fill="#1a1008" />
        <rect x="258" y="128" width="20" height="3" fill="#221408" />

        {/* ── Fog ── */}
        <g className="fog-layer">
          <rect x="0"   y="128" width="90" height="6" fill="#1a2e1a" fillOpacity="0.5" />
          <rect x="100" y="130" width="70" height="4" fill="#1a2e1a" fillOpacity="0.35" />
          <rect x="200" y="128" width="80" height="5" fill="#1a2e1a" fillOpacity="0.45" />
          <rect x="280" y="130" width="40" height="4" fill="#1a2e1a" fillOpacity="0.4" />
        </g>

        {/* ── Ghost — hidden until hover on reawaken text ── */}
        <Ghost x={154} y={116} cls="ghost-1" />
      </svg>

      {/* ── Hover text ── */}
      <p
        className="reawaken-text mt-1 pb-1"
        style={{
          fontFamily: "var(--font-terminal)",
          fontSize: "clamp(15px, 2.5vw, 19px)",
          color: "#4a6a4a",
          letterSpacing: "0.08em",
        }}
        onMouseEnter={() => setHaunted(true)}
        onMouseLeave={() => setHaunted(false)}
      >
        ...to be reawakened again?
      </p>
    </div>
  );
}
