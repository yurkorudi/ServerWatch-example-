import React, { useState } from 'react';
import { ServerMetricPoint } from '../../types';

interface ChartWidgetProps {
  title: string;
  subtitle?: string;
  data: ServerMetricPoint[];
  metricKey: 'cpu' | 'ram' | 'disk' | 'networkIn' | 'networkOut';
  unit?: string;
  color?: string;
  timeRange: '1h' | '24h' | '7d';
  onTimeRangeChange?: (range: '1h' | '24h' | '7d') => void;
  height?: number;
}

export const ChartWidget: React.FC<ChartWidgetProps> = ({
  title,
  subtitle,
  data,
  metricKey,
  unit = '%',
  color = '#20b76a',
  timeRange,
  onTimeRangeChange,
  height = 180,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 flex items-center justify-center text-sm text-[#9eada4] h-48">
        Немає даних телеметрії для вибраного діапазону
      </div>
    );
  }

  const values = data.map((d) => d[metricKey]);
  const minVal = 0;
  const maxVal = metricKey.startsWith('network') ? Math.max(100, Math.max(...values) * 1.25) : 100;
  const currentVal = values[values.length - 1] ?? 0;

  // SVG coordinate calculations
  const svgWidth = 600;
  const svgHeight = height;
  const paddingX = 10;
  const paddingY = 20;

  const points = values.map((val, idx) => {
    const x = paddingX + (idx / (values.length - 1 || 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - ((val - minVal) / (maxVal - minVal || 1)) * (svgHeight - paddingY * 2);
    return { x, y, val, time: data[idx]?.time || '' };
  });

  const pathD = points.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = points[idx - 1];
    const cp1x = prev.x + (pt.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (pt.x - prev.x) / 2;
    const cp2y = pt.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${svgHeight - paddingY} L ${points[0].x} ${svgHeight - paddingY} Z`;

  const hoveredPoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 text-[#f4f6f5] flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white">{title}</span>
            <span className="text-xs text-[#9eada4] font-mono tabular-nums">
              ({currentVal}
              {unit})
            </span>
          </div>
          {subtitle && <p className="text-xs text-[#63736a] mt-0.5">{subtitle}</p>}
        </div>

        {onTimeRangeChange && (
          <div className="flex items-center gap-1 bg-[#0f1411] border border-[#232f27] rounded-lg p-0.5 text-xs">
            {(['1h', '24h', '7d'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onTimeRangeChange(r)}
                className={`px-2.5 py-1 rounded font-medium transition-colors whitespace-nowrap ${
                  timeRange === r
                    ? 'bg-[#20b76a] text-black font-semibold'
                    : 'text-[#9eada4] hover:text-white'
                }`}
              >
                {r === '1h' ? '1 год' : r === '24h' ? '24 год' : '7 днів'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Chart */}
      <div className="relative w-full overflow-hidden" onMouseLeave={() => setHoveredIdx(null)}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible select-none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`grad-${metricKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={svgWidth - paddingX}
            y2={paddingY}
            stroke="#232f27"
            strokeDasharray="3 3"
          />
          <line
            x1={paddingX}
            y1={svgHeight / 2}
            x2={svgWidth - paddingX}
            y2={svgHeight / 2}
            stroke="#232f27"
            strokeDasharray="3 3"
          />
          <line
            x1={paddingX}
            y1={svgHeight - paddingY}
            x2={svgWidth - paddingX}
            y2={svgHeight - paddingY}
            stroke="#232f27"
          />

          {/* Area Fill */}
          <path d={areaD} fill={`url(#grad-${metricKey})`} />

          {/* Smooth Line */}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />

          {/* Data point hover targets */}
          {points.map((pt, idx) => (
            <g key={idx} onMouseEnter={() => setHoveredIdx(idx)}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoveredIdx === idx ? 5 : 2.5}
                fill={hoveredIdx === idx ? '#fff' : color}
                stroke="#151b17"
                strokeWidth={hoveredIdx === idx ? 2 : 1}
                className="transition-all duration-150 cursor-pointer"
              />
              <rect
                x={pt.x - 15}
                y={0}
                width={30}
                height={svgHeight}
                fill="transparent"
                className="cursor-pointer"
              />
            </g>
          ))}
        </svg>

        {/* Hover Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute top-2 pointer-events-none transform -translate-x-1/2 bg-[#0c100e] border border-[#232f27] px-2.5 py-1.5 rounded text-xs shadow-xl z-10"
            style={{
              left: `${(hoveredPoint.x / svgWidth) * 100}%`,
            }}
          >
            <div className="text-[#9eada4] text-[10px]">{hoveredPoint.time}</div>
            <div className="font-mono tabular-nums font-semibold text-white">
              {hoveredPoint.val}
              {unit}
            </div>
          </div>
        )}
      </div>

      {/* Axis Footer */}
      <div className="flex justify-between items-center text-[11px] text-[#63736a] mt-2 font-mono tabular-nums px-1">
        <span>{data[0]?.time}</span>
        <span>Оновлюється кожні 30с</span>
        <span>Зараз ({currentVal}{unit})</span>
      </div>
    </div>
  );
};
