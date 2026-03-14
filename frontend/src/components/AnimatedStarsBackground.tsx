import React, { useEffect, useRef } from 'react';

interface StarPosition {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const AnimatedStarsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: StarPosition[] = [];
    const starCount = 100;

    // Generate initial stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        duration: Math.random() * 4 + 3,
        delay: Math.random() * 2,
        opacity: Math.random() * 0.7 + 0.3,
      });
    }

    let animationId: number;
    const startTime = Date.now();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const elapsed = (Date.now() - startTime) / 1000;

      stars.forEach((star, index) => {
        const t = ((elapsed - star.delay) % star.duration) / star.duration;

        // Calculate glowing effect
        const glowIntensity = (Math.sin(t * Math.PI * 2) + 1) / 2;
        const opacity = star.opacity * glowIntensity;

        // Floating motion
        const offsetY = Math.sin(t * Math.PI * 2 + index) * 30;
        const offsetX = Math.cos(t * Math.PI + index * 0.5) * 20;

        const x = star.x + offsetX;
        const y = star.y + offsetY;

        // Draw star with glow
        ctx.shadowColor = `rgba(34, 197, 238, ${opacity})`;
        ctx.shadowBlur = 10 + glowIntensity * 10;

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}
    />
  );
};
