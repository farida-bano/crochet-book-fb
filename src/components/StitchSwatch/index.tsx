import React from 'react';

interface StitchSwatchProps {
  /** Number of stitches across (width) */
  cols?: number;
  /** Number of rows (height) */
  rows?: number;
  /** Color for the stitch representation */
  color?: string;
  /** Optional label */
  label?: string;
}

/**
 * Renders a small grid simulating the look of a stitch swatch.
 */
export default function StitchSwatch({
  cols = 12,
  rows = 8,
  color = '#5a7c5a',
  label,
}: StitchSwatchProps) {
  const cellSize = 18;
  const gap = 2;
  const width = cols * (cellSize + gap) - gap;
  const height = rows * (cellSize + gap) - gap;

  return (
    <div className="stitch-swatch">
      {label && <span className="stitch-swatch-label">{label}</span>}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{display: 'block'}}
      >
        {Array.from({length: rows}).map((_, r) =>
          Array.from({length: cols}).map((_, c) => (
            <rect
              key={`${r}-${c}`}
              x={c * (cellSize + gap)}
              y={r * (cellSize + gap)}
              width={cellSize}
              height={cellSize}
              rx={2}
              fill={color}
              opacity={0.6 + Math.random() * 0.3} // slight variation
            />
          )),
        )}
      </svg>
    </div>
  );
}
