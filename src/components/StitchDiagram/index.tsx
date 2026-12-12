import React from 'react';

interface StitchDiagramProps {
  /** Human readable title of the stitch */
  title: string;
  /** 2D array of symbols (strings) — each inner array is one row */
  data: string[][];
  /** Optional caption shown under the diagram */
  caption?: string;
  /** Additional info lines */
  notes?: string[];
}

/**
 * Renders a simple SVG grid representing a stitch chart.
 * Each cell contains a small colored square.
 */
export default function StitchDiagram({
  title,
  data,
  caption,
  notes,
}: StitchDiagramProps) {
  const rows = data.length;
  const cols = data.length > 0 ? data[0].length : 0;
  const cellSize = 24;
  const padding = 8;
  const width = padding * 2 + cols * cellSize;
  const height = padding * 2 + rows * cellSize;

  return (
    <div className="stitch-diagram">
      <h4 className="stitch-diagram-title">{title}</h4>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        style={{maxWidth: width, display: 'block', margin: '0 auto'}}
        role="img"
        aria-label={`${title} stitch chart`}
      >
        {data.map((row, r) =>
          row.map((cell, c) => (
            <rect
              key={`${r}-${c}`}
              x={padding + c * cellSize}
              y={padding + r * cellSize}
              width={cellSize - 4}
              height={cellSize - 4}
              rx={3}
              fill={cell === '#' ? '#2f7a4f' : '#d9d9d9'}
              stroke={cell === '#' ? '#1c4a30' : '#aaa'}
            />
          )),
        )}
      </svg>
      {caption && <p className="stitch-diagram-caption">{caption}</p>}
      {notes && (
        <ul className="stitch-diagram-notes">
          {notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
