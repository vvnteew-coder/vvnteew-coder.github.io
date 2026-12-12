import { useEffect, useRef, useState } from 'react';
import './DynamicBackground.css';

export function DynamicBackground() {
  const canvasRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);
  const animationRef = useRef(null);
  const starsRef = useRef([]);
  const timeRef = useRef(0);

  // Crear estrellas
  const createStars = (count, w, h) => {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.3 + 0.05,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.02 + 0.005
      });
    }
    return stars;
  };

  // Inicializar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const w = canvas.width = width;
    const h = canvas.height = height;

    starsRef.current = createStars(150, w, h);

    const animate = (timestamp) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Draw gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      const scrollRatio = Math.min(scrollY / (document.documentElement.scrollHeight - window.innerHeight), 1);

      // Colores que cambian con el scroll
      const colorStops = [
        { stop: 0, start: '#0a0f2a', mid: '#1a1a3e', end: '#2d1b4e' },
        { stop: 0.3, start: '#0d1b3a', mid: '#1e2a4a', end: '#3d2b5e' },
        { stop: 0.6, start: '#10254a', mid: '#22355a', end: '#4a3b6e' },
        { stop: 1, start: '#15305a', mid: '#2a406a', end: '#5a4b7e' }
      ];

      // Interpolar colores basado en scroll
      let currentColors = colorStops[0];
      for (let i = 0; i < colorStops.length - 1; i++) {
        if (scrollRatio >= colorStops[i].stop && scrollRatio <= colorStops[i + 1].stop) {
          const t = (scrollRatio - colorStops[i].stop) / (colorStops[i + 1].stop - colorStops[i].stop);
          currentColors = {
            start: interpolateColor(colorStops[i].start, colorStops[i + 1].start, t),
            mid: interpolateColor(colorStops[i].mid, colorStops[i + 1].mid, t),
            end: interpolateColor(colorStops[i].end, colorStops[i + 1].end, t)
          };
          break;
        }
      }

      const bgGradient = ctx.createLinearGradient(0, 0, 0, h);
      bgGradient.addColorStop(0, currentColors.start);
      bgGradient.addColorStop(0.5, currentColors.mid);
      bgGradient.addColorStop(1, currentColors.end);

      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, w, h);

      // Draw stars con parallax
      timeRef.current += 0.016;

      starsRef.current.forEach((star, index) => {
        // Parallax effect basado en scroll
        const parallaxY = (scrollY * star.speed * 0.5) % h;
        const y = (star.y + parallaxY) % h;

        // Twinkle effect
        const twinkle = Math.sin(timeRef.current * star.twinkleSpeed + star.twinkle) * 0.3 + 0.7;
        const opacity = star.opacity * twinkle;

        // Tamaño que pulsa ligeramente
        const pulseSize = star.size * (0.9 + Math.sin(timeRef.current * 2 + index) * 0.1);

        ctx.beginPath();
        ctx.arc(star.x, y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.shadowColor = 'rgba(100, 200, 255, 0.8)';
        ctx.shadowBlur = pulseSize * 3;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Dibujar algunas estrellas "grandes" brillantes
      drawBrightStars(ctx, w, h, timeRef.current, scrollY);

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [width, height, scrollY]);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="dynamic-background"
      aria-hidden="true"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

function interpolateColor(color1, color2, factor) {
  const hex = (color) => color.replace('#', '');
  const c1 = hex(color1);
  const c2 = hex(color2);

  const r1 = parseInt(c1.substring(0, 2), 16);
  const g1 = parseInt(c1.substring(2, 4), 16);
  const b1 = parseInt(c1.substring(4, 6), 16);

  const r2 = parseInt(c2.substring(0, 2), 16);
  const g2 = parseInt(c2.substring(2, 4), 16);
  const b2 = parseInt(c2.substring(4, 6), 16);

  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function drawBrightStars(ctx, w, h, time, scrollY) {
  const brightStars = [
    { x: w * 0.15, baseY: h * 0.2, size: 3, color: '#64c8ff' },
    { x: w * 0.85, baseY: h * 0.35, size: 2.5, color: '#88d4ff' },
    { x: w * 0.4, baseY: h * 0.7, size: 2.8, color: '#a0e0ff' },
    { x: w * 0.7, baseY: h * 0.85, size: 2.2, color: '#70c0ff' },
    { x: w * 0.25, baseY: h * 0.6, size: 2.6, color: '#90d8ff' },
  ];

  brightStars.forEach((star, i) => {
    const y = (star.baseY + scrollY * 0.15 + Math.sin(time * 0.5 + i) * 30) % h;
    const pulse = 1 + Math.sin(time * 1.5 + i) * 0.15;

    // Glow
    const gradient = ctx.createRadialGradient(star.x, y, 0, star.x, y, star.size * pulse * 8);
    gradient.addColorStop(0, star.color);
    gradient.addColorStop(0.3, star.color + '40');
    gradient.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.arc(star.x, y, star.size * pulse * 8, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Core
    ctx.beginPath();
    ctx.arc(star.x, y, star.size * pulse, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
  });
}