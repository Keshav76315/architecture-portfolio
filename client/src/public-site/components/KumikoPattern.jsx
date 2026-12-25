/**
 * KumikoPattern
 * -------------
 * Ultra-subtle inline SVG Japanese kumiko (組子) / shoji lattice
 * geometric rule inspired by nail-less cedar woodwork screens.
 * Uses pure vector lines so it stays razor-sharp and 100% seamless
 * on any surface background.
 */
export default function KumikoPattern({
  height = 22,
  opacity = 0.24,
  className = '',
  style,
}) {
  const patternId = `kumiko-${height}`;

  return (
    <div
      className={`kumiko-band ${className}`}
      aria-hidden="true"
      style={{ height, opacity, ...style }}
    >
      <svg width="100%" height={height} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="44"
            height={height}
            patternUnits="userSpaceOnUse"
          >
            {/* Horizontal top & bottom rail */}
            <line x1="0" y1="0.5" x2="44" y2="0.5" stroke="#6d5c4e" strokeWidth="0.7" />
            <line x1="0" y1={height - 0.5} x2="44" y2={height - 0.5} stroke="#6d5c4e" strokeWidth="0.7" />
            {/* Interlocking diamond / kumiko diagonal geometry */}
            <polyline
              points={`0,${height / 2} 11,0.5 22,${height / 2} 33,${height - 0.5} 44,${height / 2}`}
              fill="none"
              stroke="#31332c"
              strokeWidth="0.6"
            />
            <polyline
              points={`0,${height / 2} 11,${height - 0.5} 22,${height / 2} 33,0.5 44,${height / 2}`}
              fill="none"
              stroke="#6d5c4e"
              strokeWidth="0.55"
            />
            <line x1="22" y1="0.5" x2="22" y2={height - 0.5} stroke="#31332c" strokeWidth="0.45" strokeOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height={height} fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
