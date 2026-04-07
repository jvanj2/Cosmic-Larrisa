import { useState } from "react";
import moonImg from "@/assets/moon.png";

interface Props {
  onClick: () => void;
  mouseX: number;
  mouseY: number;
}

const Moon = ({ onClick, mouseX, mouseY }: Props) => {
  const [hovered, setHovered] = useState(false);

  const offsetX = (mouseX - 0.5) * -15;
  const offsetY = (mouseY - 0.5) * -15;

  return (
    <div
      className="relative cursor-pointer select-none"
      style={{
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        transition: "transform 0.4s ease-out",
        zIndex: 10,
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          transform: `scale(${hovered ? 1.6 : 1.4})`,
          background: "radial-gradient(circle, hsl(38 80% 75% / 0.15), transparent 60%)",
          transition: "transform 0.5s ease-out",
          filter: "blur(20px)",
        }}
      />

      {/* Moon image */}
      <img
        src={moonImg}
        alt="Interactive Moon"
        width={280}
        height={280}
        className="relative"
        style={{
          animation: "float 6s ease-in-out infinite, pulse-glow 4s ease-in-out infinite",
          transform: `scale(${hovered ? 1.08 : 1})`,
          transition: "transform 0.4s ease-out",
        }}
        draggable={false}
      />

      {/* Click hint */}
      <div
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm tracking-widest uppercase"
        style={{
          color: "hsl(var(--muted-foreground))",
          opacity: hovered ? 1 : 0.5,
          transition: "opacity 0.3s",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        clichê, mas de coração
      </div>
    </div>
  );
};

export default Moon;
