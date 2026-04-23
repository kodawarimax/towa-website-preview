export function TowaRingSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full ${className}`}
    >
      {/* Outer ring */}
      <circle cx="100" cy="100" r="90" stroke="#c9a84c" strokeWidth="1" fill="none" />
      {/* Middle ring */}
      <circle cx="100" cy="100" r="70" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.6" />
      {/* Inner ring */}
      <circle cx="100" cy="100" r="50" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.4" />
      {/* Core dot */}
      <circle cx="100" cy="100" r="6" fill="#c9a84c" />
      {/* Light rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 55 * Math.cos(rad);
        const y1 = 100 + 55 * Math.sin(rad);
        const x2 = 100 + 85 * Math.cos(rad);
        const y2 = 100 + 85 * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#c9a84c"
            strokeWidth="0.5"
            opacity="0.4"
          />
        );
      })}
    </svg>
  );
}
