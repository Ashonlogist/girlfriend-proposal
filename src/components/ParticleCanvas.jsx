import { useEffect, useRef } from "react";

export default function ParticleCanvas({ isActive }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const heartsRef = useRef([]);

  useEffect(() => {
    if (!isActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#ff6b6b", "#ff9ff3", "#feca57", "#ff6348", "#ee5a24"];

    const spawnHeart = () => {
      heartsRef.current.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 20,
        size: 8 + Math.random() * 12,
        speedY: 1.5 + Math.random() * 2,
        speedX: (Math.random() - 0.5) * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.7 + Math.random() * 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
      });
    };

    const drawHeart = (x, y, size, color, opacity, rotation) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, -topCurveHeight, -size, -topCurveHeight, -size, topCurveHeight);
      ctx.bezierCurveTo(-size, size, 0, size * 1.2, 0, size * 1.5);
      ctx.bezierCurveTo(0, size * 1.2, size, size, size, topCurveHeight);
      ctx.bezierCurveTo(size, -topCurveHeight, 0, -topCurveHeight, 0, topCurveHeight);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.15) spawnHeart();

      heartsRef.current = heartsRef.current.filter((h) => {
        h.y -= h.speedY;
        h.x += h.speedX;
        h.rotation += h.rotSpeed;
        h.opacity -= 0.003;

        if (h.y < -20 || h.opacity <= 0) return false;

        drawHeart(h.x, h.y, h.size, h.color, h.opacity, h.rotation);
        return true;
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      heartsRef.current = [];
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
}
