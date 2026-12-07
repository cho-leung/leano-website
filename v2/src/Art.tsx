// Abstract paths illustrate comparing routes. No geographic coverage is implied.
export function Art({ theme }: { theme: string }) {
  return (
    <svg className="art" viewBox="0 0 560 480" aria-hidden="true">
      <defs>
        <linearGradient id="ink" x2="1" y2="1">
          <stop stopColor="var(--light)" />
          <stop offset=".52" stopColor="var(--mid)" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
      </defs>
      {theme === "B" ? (
        <>
          <circle cx="290" cy="220" r="190" fill="#df633c" />
          {Array.from({ length: 42 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${330 + i * 4} Q190 ${70 + i * 9} 560 ${215 + i * 6}`}
              stroke="#26251f"
              strokeWidth="3"
              fill="none"
            />
          ))}
        </>
      ) : theme === "C" ? (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d="M280 28 505 131 280 234 55 131Z"
              transform={`translate(0 ${i * 14})`}
              stroke={i === 7 ? "#efffa3" : "#55dbc8"}
              strokeWidth={i === 7 ? 6 : 1}
              fill="none"
            />
          ))}
        </>
      ) : (
        <>
          {Array.from({ length: 86 }, (_, i) => (
            <path
              key={i}
              d={`M-8 ${305 + i * 1.8} C165 ${310 - i * 3.9} 300 ${580 -
                i * 3.5} 575 ${67 + i * 2.8}`}
              stroke="url(#ink)"
              strokeWidth="2.25"
              fill="none"
            />
          ))}
          <circle cx="428" cy="93" r="31" fill="#ff743d" />
        </>
      )}
    </svg>
  );
}
