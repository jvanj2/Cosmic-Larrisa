interface Props {
  mouseX: number;
  mouseY: number;
}

const Nebula = ({ mouseX, mouseY }: Props) => {
  const offsetX = (mouseX - 0.5) * 40;
  const offsetY = (mouseY - 0.5) * 40;

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      {/* Primary nebula */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(ellipse, hsl(270 50% 30% / 0.5), hsl(260 40% 15% / 0.2), transparent 70%)",
          left: "15%",
          top: "20%",
          transform: `translate(${offsetX * 0.6}px, ${offsetY * 0.6}px)`,
          transition: "transform 0.3s ease-out",
          filter: "blur(60px)",
        }}
      />
      {/* Secondary nebula */}
      <div
        className="absolute w-[600px] h-[500px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(ellipse, hsl(210 70% 40% / 0.4), hsl(220 50% 20% / 0.15), transparent 70%)",
          right: "10%",
          top: "10%",
          transform: `translate(${offsetX * -0.4}px, ${offsetY * -0.4}px)`,
          transition: "transform 0.3s ease-out",
          filter: "blur(80px)",
        }}
      />
      {/* Bottom accent */}
      <div
        className="absolute w-[700px] h-[400px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(ellipse, hsl(280 40% 25% / 0.4), transparent 70%)",
          left: "40%",
          bottom: "5%",
          transform: `translate(${offsetX * 0.3}px, ${offsetY * 0.3}px)`,
          transition: "transform 0.3s ease-out",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
};

export default Nebula;
