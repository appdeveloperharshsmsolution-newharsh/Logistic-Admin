// Dependency-free SVG charts. Swap for Recharts/Chart.js later if richer interaction is needed.

const PALETTE = ["#2f7cf6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#64748b"];

export function BarChart({
  data,
  series,
  height = 220,
  format = (n: number) => String(n),
}: {
  data: { label: string; values: number[] }[];
  series: string[];
  height?: number;
  format?: (n: number) => string;
}) {
  const max = Math.max(1, ...data.flatMap((d) => d.values));
  const W = 600;
  const H = height;
  const pad = { l: 8, r: 8, t: 10, b: 26 };
  const groupW = (W - pad.l - pad.r) / data.length;
  const barW = Math.min(28, (groupW * 0.7) / series.length);
  const innerH = H - pad.t - pad.b;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line key={f} x1={pad.l} x2={W - pad.r} y1={pad.t + innerH * (1 - f)} y2={pad.t + innerH * (1 - f)} stroke="#e2e8f0" strokeDasharray="3 3" />
        ))}
        {data.map((d, gi) => {
          const gx = pad.l + gi * groupW + (groupW - barW * series.length) / 2;
          return (
            <g key={d.label}>
              {d.values.map((v, si) => {
                const h = (v / max) * innerH;
                return (
                  <rect key={si} x={gx + si * barW} y={pad.t + innerH - h} width={barW - 3} height={h} rx={3} fill={PALETTE[si % PALETTE.length]}>
                    <title>{`${d.label} · ${series[si]}: ${format(v)}`}</title>
                  </rect>
                );
              })}
              <text x={pad.l + gi * groupW + groupW / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="#64748b">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <Legend items={series} />
    </div>
  );
}

export function LineChart({
  data,
  height = 200,
  format = (n: number) => String(n),
  color = PALETTE[0],
}: {
  data: { label: string; value: number }[];
  height?: number;
  format?: (n: number) => string;
  color?: string;
}) {
  const W = 600;
  const H = height;
  const pad = { l: 10, r: 10, t: 14, b: 26 };
  const max = Math.max(1, ...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = Math.max(1, max - min * 0.8);
  const base = min * 0.8;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, data.length - 1);
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - (v - base) / range);
  const pts = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  const area = `${x(0)},${H - pad.b} ${pts} ${x(data.length - 1)},${H - pad.b}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
      <polygon points={area} fill={color} opacity={0.08} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={x(i)} cy={y(d.value)} r={4} fill="#fff" stroke={color} strokeWidth={2}>
            <title>{`${d.label}: ${format(d.value)}`}</title>
          </circle>
          <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#64748b">
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function DonutChart({ data, size = 160 }: { data: { label: string; value: number }[]; size?: number }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = 42;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 100 100" width={size} height={size} className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#f1f5f9" strokeWidth="14" />
        {data.map((d, i) => {
          const len = (d.value / total) * c;
          const el = (
            <circle key={d.label} cx="50" cy="50" r={r} fill="none" stroke={PALETTE[i % PALETTE.length]} strokeWidth="14" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset}>
              <title>{`${d.label}: ${d.value}`}</title>
            </circle>
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="space-y-2 text-sm">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PALETTE[i % PALETTE.length] }} />
            <span className="text-slate-600">{d.label}</span>
            <span className="ml-auto pl-4 font-medium text-slate-900">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Legend({ items }: { items: string[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-600">
      {items.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PALETTE[i % PALETTE.length] }} />
          {s}
        </span>
      ))}
    </div>
  );
}

/** Horizontal bar list, e.g. top drivers / cost per vehicle */
export function BarList({ data, format = (n: number) => String(n) }: { data: { label: string; value: number }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="space-y-3">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-slate-700">{d.label}</span>
            <span className="font-medium text-slate-900">{format(d.value)}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-brand-500" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
