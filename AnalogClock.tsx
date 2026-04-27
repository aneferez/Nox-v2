import { useEffect, useState } from "react";

export default function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  return (
    <div className="flex justify-center items-center">
      <svg width="220" height="220" viewBox="0 0 200 200">

        {/* CLOCK FACE */}
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="#18181b"
          stroke="#27272a"
          strokeWidth="4"
        />

        {/* MARKERS */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 100 + Math.sin(angle) * 80;
          const y1 = 100 - Math.cos(angle) * 80;
          const x2 = 100 + Math.sin(angle) * 90;
          const y2 = 100 - Math.cos(angle) * 90;

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#71717a"
              strokeWidth="2"
            />
          );
        })}

        {/* HOUR HAND */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="60"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 100 100)`}
        />

        {/* MINUTE HAND */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="40"
          stroke="#d4d4d8"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${minuteDeg} 100 100)`}
        />

        {/* SECOND HAND */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="30"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${secondDeg} 100 100)`}
        />

        {/* CENTER DOT */}
        <circle cx="100" cy="100" r="4" fill="#a855f7" />

      </svg>
    </div>
  );
}