import { useCallback, useRef, useState } from "react";
import Starfield from "@/components/Starfield";
import Nebula from "@/components/Nebula";
import CosmicParticles from "@/components/CosmicParticles";
import Moon from "@/components/Moon";
import VideoOverlay from "@/components/VideoOverlay";

const Index = () => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [videoOpen, setVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "hsl(var(--cosmic-deep))" }}
      onMouseMove={handleMouseMove}
    >
      {/* Nebula background layer */}
      <Nebula mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Animated starfield */}
      <Starfield mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Cursor-following particles */}
      <CosmicParticles mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Main content */}
      <div className="relative flex flex-col items-center gap-8" style={{ zIndex: 10 }}>
        <h1
          className="text-5xl md:text-7xl font-bold tracking-tight text-center glow-text"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "hsl(var(--foreground))",
          }}
        >
          Clique na lua pra começar uma viagem...
        </h1>
        <p
          className="text-lg md:text-xl max-w-md text-center tracking-wide"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          Essa é a falsa, a anterior que é a original
        </p>

        <Moon
          onClick={() => setVideoOpen(true)}
          mouseX={mousePos.x}
          mouseY={mousePos.y}
        />
      </div>

      {/* Video overlay */}
      <VideoOverlay isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
};

export default Index;
