"use client";

import { useEffect, useRef } from "react";
import { localize, useLanguage } from "./i18n";

type GlowParticle = {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  size: number;
  life: number;
  decay: number;
  hue: number;
};

export function ZenScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<GlowParticle[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;

    function resize() {
      if (!canvas) return;
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(bounds.width * scale);
      canvas.height = Math.floor(bounds.height * scale);
      context?.setTransform(scale, 0, 0, scale, 0, 0);
    }

    function addParticles() {
      const pointer = pointerRef.current;
      if (!pointer.active) return;
      const amount = reducedMotion ? 1 : 3;
      for (let index = 0; index < amount; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = .15 + Math.random() * .55;
        particlesRef.current.push({
          x: pointer.x + (Math.random() - .5) * 13,
          y: pointer.y + (Math.random() - .5) * 13,
          previousX: pointer.x,
          previousY: pointer.y,
          size: 1.2 + Math.random() * 4.2,
          life: 1,
          decay: .012 + Math.random() * .014,
          hue: 38 + Math.random() * 17,
        });
        const particle = particlesRef.current[particlesRef.current.length - 1];
        particle.previousX += Math.cos(angle) * speed;
        particle.previousY += Math.sin(angle) * speed;
      }
      if (particlesRef.current.length > 90) particlesRef.current.splice(0, particlesRef.current.length - 90);
    }

    function draw() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);
      addParticles();

      context.save();
      context.globalCompositeOperation = "lighter";
      for (const particle of particlesRef.current) {
        particle.x += (particle.previousX - particle.x) * .09;
        particle.y += (particle.previousY - particle.y) * .09;
        particle.life -= particle.decay;
        particle.size *= .992;
        context.beginPath();
        context.fillStyle = `hsla(${particle.hue}, 82%, 68%, ${Math.max(0, particle.life) * .42})`;
        context.shadowColor = `hsla(${particle.hue}, 92%, 65%, ${Math.max(0, particle.life) * .55})`;
        context.shadowBlur = 18;
        context.arc(particle.x, particle.y, Math.max(.2, particle.size), 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      particlesRef.current = particlesRef.current.filter((particle) => particle.life > 0);
      animationFrame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  function trackPointer(event: React.PointerEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      active: true,
    };
  }

  return (
    <section className="zen-view" aria-label={t("Zihin ve göz dinlendirme alanı")}>
      <header className="discovery-heading">
        <p className="archive-kicker">{t("ZEN ALANI · IŞIK · HAREKET")}</p>
        <h1>{t("Zihin & Göz Dinlendirme")}</h1>
        <p>{t("Fareyi alan içinde yavaşça hareket ettir; altın ışık izi arkanıza sakin bir hareket bırakır.")}</p>
      </header>

      <div className="zen-canvas-shell">
        <canvas
          ref={canvasRef}
          className="zen-canvas"
          onPointerMove={trackPointer}
          onPointerEnter={trackPointer}
          onPointerLeave={() => { pointerRef.current.active = false; }}
          aria-label={t("Fare hareketine duyarlı altın ışık izi alanı")}
        />
        <div className="zen-orbit zen-orbit-one" aria-hidden="true" />
        <div className="zen-orbit zen-orbit-two" aria-hidden="true" />
        <p className="zen-canvas-note">{t("Yavaşça dolaş · İzlerin çözülmesini izle")}</p>
      </div>
    </section>
  );
}
