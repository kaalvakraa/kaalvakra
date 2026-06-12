export default function SriYantra({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 0 18px rgba(201,168,76,0.25))' }}
    >
      {/* Bhupura — outer square with gates */}
      <rect x="30" y="30" width="340" height="340" fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.35" />
      <rect x="44" y="44" width="312" height="312" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.2" />
      {/* Gate notches */}
      {[{ x1: 148, y1: 30, x2: 148, y2: 44 }, { x1: 252, y1: 30, x2: 252, y2: 44 },
        { x1: 148, y1: 356, x2: 148, y2: 370 }, { x1: 252, y1: 356, x2: 252, y2: 370 },
        { x1: 30, y1: 148, x2: 44, y2: 148 }, { x1: 30, y1: 252, x2: 44, y2: 252 },
        { x1: 356, y1: 148, x2: 370, y2: 148 }, { x1: 356, y1: 252, x2: 370, y2: 252 }]
        .map((l, i) => <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#c9a84c" strokeWidth="0.8" opacity="0.35" />)}

      {/* Outer circles */}
      <circle cx="200" cy="200" r="155" fill="none" stroke="#c9a84c" strokeWidth="0.7" opacity="0.3" />
      <circle cx="200" cy="200" r="141" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.2" />

      {/* 16-petal lotus */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i * 22.5) * Math.PI / 180
        const cx = 200 + Math.cos(a) * 136
        const cy = 200 + Math.sin(a) * 136
        return (
          <ellipse key={`16p-${i}`} cx={cx} cy={cy} rx="16" ry="7"
            transform={`rotate(${i * 22.5 + 90},${cx},${cy})`}
            fill="none" stroke="#c9a84c" strokeWidth="0.7" opacity="0.45" />
        )
      })}

      {/* 8-petal lotus */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * 45 + 22.5) * Math.PI / 180
        const cx = 200 + Math.cos(a) * 116
        const cy = 200 + Math.sin(a) * 116
        return (
          <ellipse key={`8p-${i}`} cx={cx} cy={cy} rx="20" ry="9"
            transform={`rotate(${i * 45 + 112.5},${cx},${cy})`}
            fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.55" />
        )
      })}

      {/* Outer ring */}
      <circle cx="200" cy="200" r="105" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.2" />

      {/* 14-triangle circuit — approximated with interlocking triangles */}
      {/* 4 upward triangles (Shiva) */}
      <polygon points="200,78 315,272 85,272" fill="none" stroke="#c9a84c" strokeWidth="0.9" opacity="0.65" />
      <polygon points="200,95 304,268 96,268" fill="none" stroke="#8b1a1a" strokeWidth="0.7" opacity="0.4" />
      <polygon points="200,112 295,262 105,262" fill="none" stroke="#c9a84c" strokeWidth="0.6" opacity="0.3" />
      <polygon points="200,128 286,256 114,256" fill="none" stroke="#8b1a1a" strokeWidth="0.5" opacity="0.25" />

      {/* 5 downward triangles (Shakti) */}
      <polygon points="200,322 315,128 85,128" fill="none" stroke="#c9a84c" strokeWidth="0.9" opacity="0.65" />
      <polygon points="200,305 304,132 96,132" fill="none" stroke="#8b1a1a" strokeWidth="0.7" opacity="0.4" />
      <polygon points="200,288 295,138 105,138" fill="none" stroke="#c9a84c" strokeWidth="0.6" opacity="0.3" />
      <polygon points="200,272 286,144 114,144" fill="none" stroke="#8b1a1a" strokeWidth="0.5" opacity="0.25" />
      <polygon points="200,255 278,150 122,150" fill="none" stroke="#c9a84c" strokeWidth="0.4" opacity="0.2" />

      {/* Inner circle */}
      <circle cx="200" cy="200" r="28" fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.5" />

      {/* Central bindu */}
      <circle cx="200" cy="200" r="6" fill="#c9a84c" opacity="0.9" />
      <circle cx="200" cy="200" r="3" fill="#e8d5a3" opacity="1" />
    </svg>
  )
}
