import { useState } from 'react';

interface CorridorNode {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  porePressure: string;
  groundTilt: string;
  rainfall: string;
  seismic: string;
  leadWindow: string;
  riskLevel: 'Elevated' | 'Moderate' | 'Watch';
}

const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: 'gangtok',
    name: 'Gangtok Slope',
    region: 'Sikkim · NH-10',
    x: 92,
    y: 78,
    porePressure: '42.6 kPa',
    groundTilt: '1.8°',
    rainfall: '64 mm/hr',
    seismic: '0.09 g',
    leadWindow: '8.5 hr lead',
    riskLevel: 'Elevated',
  },
  {
    id: 'shillong',
    name: 'Shillong Ridge',
    region: 'Meghalaya · NH-6',
    x: 195,
    y: 132,
    porePressure: '31.4 kPa',
    groundTilt: '0.9°',
    rainfall: '41 mm/hr',
    seismic: '0.04 g',
    leadWindow: '11.2 hr lead',
    riskLevel: 'Watch',
  },
  {
    id: 'tawang',
    name: 'Tawang Sector',
    region: 'Arunachal Pradesh',
    x: 266,
    y: 54,
    porePressure: '38.1 kPa',
    groundTilt: '1.3°',
    rainfall: '52 mm/hr',
    seismic: '0.07 g',
    leadWindow: '9.4 hr lead',
    riskLevel: 'Moderate',
  },
  {
    id: 'kohima',
    name: 'Kohima Pass',
    region: 'Nagaland · NH-29',
    x: 318,
    y: 136,
    porePressure: '28.9 kPa',
    groundTilt: '0.7°',
    rainfall: '33 mm/hr',
    seismic: '0.05 g',
    leadWindow: '12.0 hr lead',
    riskLevel: 'Watch',
  },
];

// Integer Bresenham line points from (1, 8) to (14, 1)
function computeBresenhamLine(x0: number, y0: number, x1: number, y1: number): Set<string> {
  const pts = new Set<string>();
  let x = x0;
  let y = y0;
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;

  while (true) {
    pts.add(`${x},${y}`);
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      x += sx;
    }
    if (e2 < dx) {
      err += dx;
      y += sy;
    }
  }
  return pts;
}

// Integer Midpoint Circle points centered at (8, 5), radius 4
function computeMidpointCircle(cx: number, cy: number, r: number): Set<string> {
  const pts = new Set<string>();
  let x = 0;
  let y = r;
  let d = 1 - r;

  const plotOctants = (px: number, py: number) => {
    const coords = [
      [cx + px, cy + py],
      [cx - px, cy + py],
      [cx + px, cy - py],
      [cx - px, cy - py],
      [cx + py, cy + px],
      [cx - py, cy + px],
      [cx + py, cy - px],
      [cx - py, cy - px],
    ];
    for (const [gx, gy] of coords) {
      pts.add(`${gx},${gy}`);
    }
  };

  plotOctants(x, y);
  while (x < y) {
    x += 1;
    if (d < 0) {
      d += 2 * x + 1;
    } else {
      y -= 1;
      d += 2 * (x - y) + 1;
    }
    plotOctants(x, y);
  }
  return pts;
}

const LINE_PIXELS = computeBresenhamLine(2, 8, 14, 2);
const CIRCLE_PIXELS = computeMidpointCircle(8, 5, 4);

export function HeroInteractiveShowcase() {
  const [mode, setMode] = useState<'geovision' | 'raster'>('geovision');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('gangtok');
  const [rasterShape, setRasterShape] = useState<'line' | 'circle'>('line');

  const activeNode =
    CORRIDOR_NODES.find((node) => node.id === selectedNodeId) ?? CORRIDOR_NODES[0];
  const activePixels = rasterShape === 'line' ? LINE_PIXELS : CIRCLE_PIXELS;

  return (
    <div className="glass-surface rounded-2xl p-6 flex flex-col justify-between h-full">
      {/* Interactive mode switcher */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <p className="text-xs font-mono text-cyan-400">Interactive Lab Preview</p>
          <p className="text-sm font-medium text-slate-200 mt-0.5">
            {mode === 'geovision'
              ? 'GEOVISION AI · North East GIS Nodes'
              : 'C 2D Graphics · Integer Rasterizer'}
          </p>
        </div>

        <div
          className="flex items-center gap-1 p-1 rounded-lg bg-[#090E18] border border-slate-800/90 shrink-0"
          role="tablist"
          aria-label="Engineering preview switcher"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'geovision'}
            onClick={() => setMode('geovision')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'geovision'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            GIS Model
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'raster'}
            onClick={() => setMode('raster')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'raster'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            Raster C
          </button>
        </div>
      </div>

      {/* Main visual stage */}
      {mode === 'geovision' ? (
        <div className="py-5 flex-1 flex flex-col justify-between gap-5">
          <div className="relative rounded-xl bg-[#070B12] border border-slate-800/80 overflow-hidden">
            <svg
              viewBox="0 0 400 185"
              className="w-full h-44 sm:h-48 block"
              role="img"
              aria-label="North Eastern India topographic monitoring schematic with selectable sensor stations"
            >
              <defs>
                <linearGradient id="topoGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="400" height="185" fill="url(#topoGlow)" />

              {/* Subtle elevation contour lines */}
              <path
                d="M 15 145 Q 95 95, 175 110 T 380 82"
                fill="none"
                stroke="#1e293b"
                strokeWidth="1"
              />
              <path
                d="M 10 118 Q 105 58, 210 86 T 390 48"
                fill="none"
                stroke="#1e293b"
                strokeWidth="1"
              />
              <path
                d="M 28 168 Q 140 120, 245 148 T 385 118"
                fill="none"
                stroke="#172033"
                strokeWidth="1"
              />
              <path
                d="M 45 78 Q 145 24, 255 46 T 372 24"
                fill="none"
                stroke="#172033"
                strokeWidth="1"
              />

              {/* Corridor link paths */}
              <polyline
                points="92,78 195,132 318,136 266,54 92,78"
                fill="none"
                stroke="#38bdf8"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* Interactive station nodes */}
              {CORRIDOR_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 14 : 9}
                      fill={isSelected ? '#38bdf8' : '#0f172a'}
                      fillOpacity={isSelected ? 0.16 : 0.65}
                      stroke={isSelected ? '#38bdf8' : '#475569'}
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 4.5 : 3}
                      fill={isSelected ? '#22d3ee' : '#94a3b8'}
                    />
                    <text
                      x={node.x}
                      y={node.y + (node.y < 70 ? 24 : -18)}
                      textAnchor="middle"
                      fill={isSelected ? '#f1f5f9' : '#94a3b8'}
                      fontSize="10"
                      fontFamily="Fira Code, monospace"
                    >
                      {node.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Station selector strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
            {CORRIDOR_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`transition-colors cursor-pointer py-1 ${
                  node.id === activeNode.id
                    ? 'text-cyan-300 underline decoration-cyan-400 underline-offset-4'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {node.name}
              </button>
            ))}
          </div>

          {/* Clean tabular readout for selected node */}
          <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-[11px] text-slate-400">Pore Pressure</p>
              <p className="font-mono text-sm text-slate-100 tabular-nums mt-0.5">
                {activeNode.porePressure}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Ground Tilt</p>
              <p className="font-mono text-sm text-slate-100 tabular-nums mt-0.5">
                {activeNode.groundTilt}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Rainfall</p>
              <p className="font-mono text-sm text-slate-100 tabular-nums mt-0.5">
                {activeNode.rainfall}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Prediction</p>
              <p className="font-mono text-sm text-cyan-300 tabular-nums mt-0.5">
                {activeNode.leadWindow}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-5 flex-1 flex flex-col justify-between gap-5">
          <div className="rounded-xl bg-[#070B12] border border-slate-800/80 p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 340 200"
              className="w-full h-40 sm:h-44 block"
              role="img"
              aria-label="Raster pixel grid demonstrating Bresenham line and midpoint circle algorithms"
            >
              {Array.from({ length: 10 }).map((_, row) =>
                Array.from({ length: 17 }).map((__, col) => {
                  const key = `${col},${row}`;
                  const isLit = activePixels.has(key);
                  return (
                    <rect
                      key={key}
                      x={col * 19 + 10}
                      y={row * 19 + 6}
                      width={15}
                      height={15}
                      rx={2}
                      fill={isLit ? '#22d3ee' : '#0f172a'}
                      fillOpacity={isLit ? 0.88 : 0.9}
                      stroke={isLit ? '#67e8f9' : '#1e293b'}
                      strokeWidth={1}
                    />
                  );
                })
              )}
            </svg>
          </div>

          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRasterShape('line')}
                className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  rasterShape === 'line'
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35'
                    : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                Bresenham Line
              </button>
              <button
                type="button"
                onClick={() => setRasterShape('circle')}
                className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  rasterShape === 'circle'
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35'
                    : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                Midpoint Circle
              </button>
            </div>
            <p className="text-xs font-mono text-slate-400 tabular-nums">
              {activePixels.size} integer pixels plotted
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 font-mono text-xs text-slate-300">
            {rasterShape === 'line' ? (
              <code>dx = |x1 - x0|; err = dx - dy; // zero floating-point drift</code>
            ) : (
              <code>d = 1 - r; plot_8_octants(cx, cy, x, y); // symmetric raster</code>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCardVisual({ type }: { type: 'geovision' | 'graphics' | 'ipl' }) {
  if (type === 'geovision') {
    return (
      <div className="w-full h-44 bg-[#070B12] border-b border-slate-800/80 relative overflow-hidden">
        <svg
          viewBox="0 0 400 176"
          className="w-full h-full block"
          role="img"
          aria-label="Topographic sensor elevation schematic for GEOVISION AI"
        >
          <defs>
            <linearGradient id="gvCardGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#070b12" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="400" height="176" fill="url(#gvCardGrad)" />
          <path d="M0 132 Q110 82 210 105 T400 66" fill="none" stroke="#1e293b" strokeWidth="1.2" />
          <path d="M0 102 Q130 44 240 74 T400 34" fill="none" stroke="#1e293b" strokeWidth="1.2" />
          <path d="M0 156 Q125 112 245 138 T400 104" fill="none" stroke="#172033" strokeWidth="1" />
          <polyline
            points="78,98 164,66 258,108 332,62"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeOpacity="0.6"
          />
          {[
            { cx: 78, cy: 98 },
            { cx: 164, cy: 66 },
            { cx: 258, cy: 108 },
            { cx: 332, cy: 62 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle cx={pt.cx} cy={pt.cy} r="10" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeOpacity="0.45" />
              <circle cx={pt.cx} cy={pt.cy} r="3.5" fill="#22d3ee" />
            </g>
          ))}
          <text x="24" y="32" fill="#94a3b8" fontSize="10" fontFamily="Fira Code, monospace">
            NE INDIA GIS CORRIDOR · 6–12 HR LEAD MODEL
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'graphics') {
    return (
      <div className="w-full h-44 bg-[#070B12] border-b border-slate-800/80 relative overflow-hidden">
        <svg
          viewBox="0 0 400 176"
          className="w-full h-full block"
          role="img"
          aria-label="Geometric raster coordinate grid for 2D Graphics Editor in C"
        >
          {/* Coordinate grid */}
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={32 * i}
              y1="0"
              x2={32 * i}
              y2="176"
              stroke="#141e30"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={32 * i}
              x2="400"
              y2={32 * i}
              stroke="#141e30"
              strokeWidth="1"
            />
          ))}
          {/* Midpoint circle geometry */}
          <circle
            cx="268"
            cy="92"
            r="46"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.4"
            strokeDasharray="6 4"
            strokeOpacity="0.7"
          />
          <circle cx="268" cy="92" r="3" fill="#22d3ee" />
          {/* Bresenham stepped line */}
          {[
            [52, 134],
            [68, 126],
            [84, 118],
            [100, 110],
            [116, 102],
            [132, 94],
            [148, 86],
            [164, 78],
            [180, 70],
          ].map(([x, y], idx) => (
            <rect
              key={idx}
              x={x}
              y={y}
              width="12"
              height="12"
              rx="1.5"
              fill="#22d3ee"
              fillOpacity={0.35 + idx * 0.07}
              stroke="#38bdf8"
              strokeWidth="0.9"
            />
          ))}
          <text x="24" y="32" fill="#94a3b8" fontSize="10" fontFamily="Fira Code, monospace">
            BRESENHAM LINE &amp; MIDPOINT CIRCLE · ANSI C
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-44 bg-[#070B12] border-b border-slate-800/80 relative overflow-hidden">
      <svg
        viewBox="0 0 400 176"
        className="w-full h-full block"
        role="img"
        aria-label="Statistical bar and trend chart schematic for IPL Analytics System"
      >
        {[48, 84, 120, 156].map((y) => (
          <line key={y} x1="24" y1={y} x2="376" y2={y} stroke="#141e30" strokeWidth="1" />
        ))}
        {/* Structured vertical metric bars */}
        {[
          { x: 42, h: 48, active: false },
          { x: 82, h: 72, active: false },
          { x: 122, h: 58, active: false },
          { x: 162, h: 94, active: true },
          { x: 202, h: 66, active: false },
          { x: 242, h: 86, active: true },
          { x: 282, h: 60, active: false },
          { x: 322, h: 102, active: true },
        ].map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={156 - bar.h}
            width="24"
            height={bar.h}
            rx="3"
            fill={bar.active ? '#22d3ee' : '#1e293b'}
            fillOpacity={bar.active ? 0.78 : 0.9}
          />
        ))}
        {/* Trend line */}
        <polyline
          points="54,104 94,80 134,94 174,58 214,86 254,66 294,92 334,50"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="1.6"
        />
        <text x="24" y="32" fill="#94a3b8" fontSize="10" fontFamily="Fira Code, monospace">
          MATCH TELEMETRY · PANDAS &amp; SQL ANALYTICS
        </text>
      </svg>
    </div>
  );
}
