import { useEffect, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const VideoOverlay = ({ isOpen, onClose }: Props) => {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      requestAnimationFrame(() => setAnimating(true));
    } else {
      setAnimating(false);
      const t = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        zIndex: 100,
        background: animating ? "hsl(230 30% 3% / 0.95)" : "hsl(230 30% 3% / 0)",
        transition: "background 0.6s ease-in-out",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center border border-border/30 hover:border-foreground/50"
        style={{
          background: "hsl(var(--secondary) / 0.5)",
          opacity: animating ? 1 : 0,
          transform: animating ? "scale(1)" : "scale(0.8)",
          transition: "all 0.4s ease-out 0.3s",
          zIndex: 101,
          color: "hsl(var(--foreground))",
          backdropFilter: "blur(10px)",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4L16 16M16 4L4 16" />
        </svg>
      </button>

      {/* Video container */}
      <div
        className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden"
        style={{
          opacity: animating ? 1 : 0,
          transform: animating ? "scale(1) translateY(0)" : "scale(0.3) translateY(40px)",
          transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: "0 0 80px hsl(var(--cosmic-glow) / 0.3), 0 0 200px hsl(var(--cosmic-nebula) / 0.15)",
          border: "1px solid hsl(var(--border) / 0.3)",
        }}
      >
        <iframe
          className="w-full h-full"
          src={isOpen ? "https://www.youtube.com/embed/ACaKnKiFEs0?si=y_6txbFCGTtQbnzp" : ""}
          title="Video Player"
          allow="autoplay; fullscreen; encrypted-media"
          allowFullScreen
          style={{ border: "none" }}
        />
      </div>
    </div>
  );
};

export default VideoOverlay;

