import React, { useEffect, useRef, useState } from 'react';

export type TimeOfDay = 'auto' | 'morning' | 'afternoon' | 'evening' | 'night';

interface GlobalBackgroundProps {
  forcedTimeMode?: TimeOfDay;
}

export const GlobalBackground: React.FC<GlobalBackgroundProps> = ({ forcedTimeMode = 'auto' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setupCanvas();

    const handleResize = () => {
      if (!canvas) return;
      setupCanvas();
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // Mouse & Touch coordinates for interactive glow & parallax
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const cursorParticles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }> = [];

    const addTrailParticle = (clientX: number, clientY: number, count: number = 2) => {
      targetMouseX = clientX;
      targetMouseY = clientY;

      const colors = ['#60a5fa', '#a855f7', '#ec4899', '#fef08a', '#f97316'];
      for (let i = 0; i < count; i++) {
        cursorParticles.push({
          x: clientX + (Math.random() - 0.5) * 10,
          y: clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.5,
          size: Math.random() * 3 + 1.5,
          alpha: 0.9,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      addTrailParticle(e.clientX, e.clientY, 2);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        addTrailParticle(e.touches[0].clientX, e.touches[0].clientY, 2);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Adapt star & firefly count based on mobile vs laptop/desktop
    const isMobile = width < 768;
    const starCount = isMobile ? 95 : 180;
    const stars: Array<{
      x: number;
      y: number;
      size: number;
      alpha: number;
      speed: number;
      twinkleSpeed: number;
      color: string;
    }> = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.05 + 0.01,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.3 ? '#ffffff' : Math.random() > 0.5 ? '#93c5fd' : '#fef08a',
      });
    }

    // Fireflies / Floating Light Orbs
    const fireflyCount = isMobile ? 14 : 26;
    const fireflies: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      glowProgress: number;
    }> = [];

    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.5 + 1.5,
        alpha: Math.random(),
        glowProgress: Math.random() * Math.PI * 2,
      });
    }

    // Shooting stars
    const shootingStars: Array<{
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      alpha: number;
      active: boolean;
    }> = [];

    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 40,
        speed: Math.random() * 10 + 12,
        angle: Math.PI / 4,
        alpha: 1.0,
        active: true,
      });
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        spawnShootingStar();
      }
    }, 5000);

    let auroraTime = 0;

    const getTimePeriod = () => {
      if (forcedTimeMode && forcedTimeMode !== 'auto') {
        return forcedTimeMode;
      }
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 11) return 'morning';
      if (hour >= 11 && hour < 17) return 'afternoon';
      if (hour >= 17 && hour < 20) return 'evening';
      return 'night';
    };

    const render = () => {
      auroraTime += 0.008;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const parallaxX = (mouseX - width / 2) * 0.02;
      const parallaxY = (mouseY - height / 2) * 0.02;

      const currentPeriod = getTimePeriod();

      // Render Sky Background Gradient depending on Time of Day
      const gradient = ctx.createLinearGradient(0, 0, 0, height);

      if (currentPeriod === 'morning') {
        // Soft Golden Sunrise / Dawn Sky
        gradient.addColorStop(0, '#0f172a'); // Soft slate top
        gradient.addColorStop(0.35, '#31103f'); // Soft purple
        gradient.addColorStop(0.65, '#9d174d'); // Warm rose
        gradient.addColorStop(0.85, '#f97316'); // Sunrise orange
        gradient.addColorStop(1, '#fde047'); // Soft sun yellow bottom
      } else if (currentPeriod === 'afternoon') {
        // Bright Cool Afternoon Blue Sky
        gradient.addColorStop(0, '#0284c7'); // Rich sky blue top
        gradient.addColorStop(0.4, '#0369a1'); // Deep sky blue
        gradient.addColorStop(0.75, '#1e3a8a'); // Soft navy depth
        gradient.addColorStop(1, '#0f172a'); // Midnight base
      } else if (currentPeriod === 'evening') {
        // Cool Evening / Golden Dusk Sunset
        gradient.addColorStop(0, '#111827'); // Night indigo top
        gradient.addColorStop(0.35, '#581c87'); // Sunset purple
        gradient.addColorStop(0.65, '#9f1239'); // Rich dusk crimson
        gradient.addColorStop(0.85, '#ea580c'); // Sunset amber
        gradient.addColorStop(1, '#ca8a04'); // Horizon gold
      } else {
        // Night Sky (Default)
        gradient.addColorStop(0, '#030712'); // OLED Black
        gradient.addColorStop(0.4, '#0f172a'); // Midnight Blue
        gradient.addColorStop(0.8, '#1e1b4b'); // Royal Purple
        gradient.addColorStop(1, '#020617');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Render Aurora / Atmospheric Waves
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const auroraY = height * (0.2 + i * 0.15);
        ctx.moveTo(0, auroraY);

        for (let x = 0; x <= width; x += 30) {
          const wave = Math.sin(x * 0.003 + auroraTime + i) * 60 + Math.cos(x * 0.005 - auroraTime) * 40;
          ctx.lineTo(x, auroraY + wave);
        }

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const auroraGradient = ctx.createLinearGradient(0, auroraY - 100, 0, auroraY + 200);
        if (currentPeriod === 'morning') {
          auroraGradient.addColorStop(0, 'rgba(251, 146, 60, 0)');
          auroraGradient.addColorStop(0.5, 'rgba(251, 146, 60, 0.2)');
          auroraGradient.addColorStop(1, 'rgba(236, 72, 153, 0)');
        } else if (currentPeriod === 'afternoon') {
          auroraGradient.addColorStop(0, 'rgba(56, 189, 248, 0)');
          auroraGradient.addColorStop(0.5, 'rgba(56, 189, 248, 0.25)');
          auroraGradient.addColorStop(1, 'rgba(168, 85, 247, 0)');
        } else if (currentPeriod === 'evening') {
          auroraGradient.addColorStop(0, 'rgba(244, 63, 94, 0)');
          auroraGradient.addColorStop(0.5, 'rgba(244, 63, 94, 0.25)');
          auroraGradient.addColorStop(1, 'rgba(234, 179, 8, 0)');
        } else {
          if (i === 0) {
            auroraGradient.addColorStop(0, 'rgba(16, 185, 129, 0)');
            auroraGradient.addColorStop(0.5, 'rgba(16, 185, 129, 0.18)');
            auroraGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
          } else if (i === 1) {
            auroraGradient.addColorStop(0, 'rgba(168, 85, 247, 0)');
            auroraGradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.15)');
            auroraGradient.addColorStop(1, 'rgba(236, 72, 153, 0)');
          } else {
            auroraGradient.addColorStop(0, 'rgba(59, 130, 246, 0)');
            auroraGradient.addColorStop(0.5, 'rgba(96, 165, 250, 0.12)');
            auroraGradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
          }
        }

        ctx.fillStyle = auroraGradient;
        ctx.fill();
      }
      ctx.restore();

      // Render CELESTIAL BODY (Sun vs. Moon)
      const celestX = width * 0.85 + parallaxX * 0.5;
      const celestY = currentPeriod === 'evening' ? height * 0.45 + parallaxY * 0.5 : height * 0.18 + parallaxY * 0.5;

      if (currentPeriod === 'morning') {
        // Morning Golden Sun
        const sunGlow = ctx.createRadialGradient(celestX, celestY, 15, celestX, celestY, 180);
        sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.8)');
        sunGlow.addColorStop(0.3, 'rgba(251, 146, 60, 0.4)');
        sunGlow.addColorStop(0.7, 'rgba(244, 63, 94, 0.15)');
        sunGlow.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(celestX, celestY, 180, 0, Math.PI * 2);
        ctx.fill();

        // Sun disc
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(celestX, celestY, 40, 0, Math.PI * 2);
        ctx.fill();

        // Gentle Morning Sun Rays
        ctx.save();
        ctx.globalAlpha = 0.25;
        for (let r = 0; r < 8; r++) {
          const angle = (r * Math.PI) / 4 + auroraTime * 0.2;
          ctx.beginPath();
          ctx.moveTo(celestX, celestY);
          ctx.lineTo(celestX + Math.cos(angle) * 220, celestY + Math.sin(angle) * 220);
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 12;
          ctx.stroke();
        }
        ctx.restore();
      } else if (currentPeriod === 'afternoon') {
        // Radiant Afternoon Sun
        const sunGlow = ctx.createRadialGradient(celestX, celestY, 20, celestX, celestY, 220);
        sunGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        sunGlow.addColorStop(0.2, 'rgba(254, 240, 138, 0.6)');
        sunGlow.addColorStop(0.6, 'rgba(56, 189, 248, 0.2)');
        sunGlow.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(celestX, celestY, 220, 0, Math.PI * 2);
        ctx.fill();

        // Sun disc
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(celestX, celestY, 46, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentPeriod === 'evening') {
        // Sunset Golden-Crimson Sun lowering
        const sunGlow = ctx.createRadialGradient(celestX, celestY, 15, celestX, celestY, 190);
        sunGlow.addColorStop(0, 'rgba(251, 146, 60, 0.9)');
        sunGlow.addColorStop(0.4, 'rgba(225, 29, 72, 0.4)');
        sunGlow.addColorStop(0.8, 'rgba(147, 51, 234, 0.15)');
        sunGlow.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(celestX, celestY, 190, 0, Math.PI * 2);
        ctx.fill();

        // Sunset disc
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(celestX, celestY, 42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Night Crescent Moon
        const moonGlow = ctx.createRadialGradient(celestX, celestY, 10, celestX, celestY, 130);
        moonGlow.addColorStop(0, 'rgba(254, 240, 138, 0.5)');
        moonGlow.addColorStop(0.4, 'rgba(253, 224, 71, 0.18)');
        moonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(celestX, celestY, 130, 0, Math.PI * 2);
        ctx.fill();

        // Moon disc
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(celestX, celestY, 34, 0, Math.PI * 2);
        ctx.fill();

        // Crescent shadow on moon
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(celestX - 11, celestY - 7, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render Stars with twinkle (Higher opacity at night and evening)
      const starVisibility = currentPeriod === 'night' ? 1 : currentPeriod === 'evening' ? 0.6 : 0.25;
      stars.forEach((star) => {
        star.alpha += Math.sin(auroraTime * 10 * star.twinkleSpeed) * 0.015;
        const clampedAlpha = Math.max(0.05, Math.min(0.9, star.alpha)) * starVisibility;

        const sx = (star.x + parallaxX * star.size) % width;
        const sy = (star.y + parallaxY * star.size) % height;

        ctx.fillStyle = star.color;
        ctx.globalAlpha = clampedAlpha;
        ctx.beginPath();
        ctx.arc(sx < 0 ? sx + width : sx, sy < 0 ? sy + height : sy, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // Render Fireflies / Particles
      fireflies.forEach((ff) => {
        ff.x += ff.vx;
        ff.y += ff.vy;
        ff.glowProgress += 0.03;

        if (ff.x < 0) ff.x = width;
        if (ff.x > width) ff.x = 0;
        if (ff.y < 0) ff.y = height;
        if (ff.y > height) ff.y = 0;

        const currentAlpha = (Math.sin(ff.glowProgress) + 1) * 0.4 + 0.2;

        const ffGlow = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.radius * 4);
        const glowColor = currentPeriod === 'morning' || currentPeriod === 'evening' ? '251, 146, 60' : '253, 224, 71';
        ffGlow.addColorStop(0, `rgba(${glowColor}, ${currentAlpha})`);
        ffGlow.addColorStop(0.5, `rgba(234, 179, 8, ${currentAlpha * 0.4})`);
        ffGlow.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = ffGlow;
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.radius * 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render Shooting Stars (Night & Evening)
      if (currentPeriod === 'night' || currentPeriod === 'evening') {
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          if (!ss.active) continue;

          const tailX = ss.x - Math.cos(ss.angle) * ss.length;
          const tailY = ss.y - Math.sin(ss.angle) * ss.length;

          const ssGlow = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
          ssGlow.addColorStop(0, `rgba(255, 255, 255, ${ss.alpha})`);
          ssGlow.addColorStop(0.3, `rgba(147, 197, 253, ${ss.alpha * 0.7})`);
          ssGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.strokeStyle = ssGlow;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ss.x += Math.cos(ss.angle) * ss.speed;
          ss.y += Math.sin(ss.angle) * ss.speed;
          ss.alpha -= 0.015;

          if (ss.alpha <= 0 || ss.x > width || ss.y > height) {
            ss.active = false;
            shootingStars.splice(i, 1);
          }
        }
      }

      // Render Mouse Particle Trails
      for (let i = cursorParticles.length - 1; i >= 0; i--) {
        const p = cursorParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;
        p.size *= 0.96;

        if (p.alpha <= 0 || p.size <= 0.2) {
          cursorParticles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [forcedTimeMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

