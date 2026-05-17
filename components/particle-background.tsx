'use client';

import { useEffect, useRef } from 'react';
import { useMousePosition } from '@/hooks/use-mouse-position';

export const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePosition = useMousePosition();
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    // Initialize particles - neural network style
    const particleCount = 60;
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.3,
    }));

    // Animation loop with neural network effect
    const animate = () => {
      // Subtle fade trail
      ctx.fillStyle = 'rgba(247, 248, 250, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const time = Date.now() * 0.0003;

      particles.forEach((particle, index) => {
        // Smooth, flowing movement with subtle oscillation
        particle.vx += Math.sin(time + index) * 0.02 - particle.vx * 0.02;
        particle.vy += Math.cos(time + index * 0.5) * 0.02 - particle.vy * 0.02;
        
        // Gentle speed damping for elegant motion
        particle.vx *= 0.98;
        particle.vy *= 0.98;

        particle.x += particle.vx;
        particle.y += particle.vy;

        // Mouse attraction with smooth easing
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 300) {
          const pullStrength = 0.08 * (1 - distance / 300);
          particle.vx += (dx / distance) * pullStrength;
          particle.vy += (dy / distance) * pullStrength;
          particle.opacity = Math.min(particle.opacity + 0.04, 0.85);
        } else {
          particle.opacity = Math.max(particle.opacity - 0.015, 0.25);
        }

        // Wrap around edges
        if (particle.x < -20) particle.x = canvas.width + 20;
        if (particle.x > canvas.width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = canvas.height + 20;
        if (particle.y > canvas.height + 20) particle.y = -20;

        // Draw particle with enhanced glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y,
          particle.radius * 3
        );
        gradient.addColorStop(0, `rgba(88, 166, 255, ${particle.opacity * 0.9})`);
        gradient.addColorStop(0.7, `rgba(88, 166, 255, ${particle.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(88, 166, 255, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `rgba(88, 166, 255, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Draw neural network connections with smooth falloff
        for (let j = index + 1; j < Math.min(index + 6, particles.length); j++) {
          const other = particles[j];
          const dx2 = other.x - particle.x;
          const dy2 = other.y - particle.y;
          const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (distance2 < 130) {
            const connectionStrength = 1 - distance2 / 130;
            const lineOpacity = 0.15 * connectionStrength * (particle.opacity + other.opacity) / 2;
            
            ctx.strokeStyle = `rgba(88, 166, 255, ${lineOpacity})`;
            ctx.lineWidth = 0.8 * connectionStrength;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', updateSize);
    };
  }, [mousePosition.x, mousePosition.y]);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  );
};
