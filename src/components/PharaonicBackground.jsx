/* eslint-disable react-hooks/purity */
import { useMemo } from "react";

const symbols = ["𓂀", "𓆣", "𓋹", "𓂓", "𓃭", "𓇳", "𓏏", "𓎛", "𓊹", "𓉐", "𓅓", "𓂧", "𓃒", "𓏤","𓂀", "𓆣", "𓋹", "𓂓", "𓃭", "𓇳", "𓏏", "𓎛", "𓊹", "𓉐", "𓅓", "𓂧", "𓃒", "𓏤"];

export default function PharaonicBackground() {
  const items = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => {
      const size = Math.floor(Math.random() * 40) + 20;
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      const rotate = Math.random() * 360;
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];

      return (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${top}%`,
            left: `${left}%`,
            fontSize: `${size}px`,
            color: "#c2a76d",
            opacity: 0.8,
            transform: `rotate(${rotate}deg)`,
            whiteSpace: "nowrap",
          }}
        >
          {symbol}
        </div>
      );
    });
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {items}
    </div>
  );
}
