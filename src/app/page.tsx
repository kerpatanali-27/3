"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { quotes } from "@/data/quotes";
import { ArchiveScreen } from "./archive";
import { EmblemsScreen } from "./emblems";
import { InteractiveEmblemsScreen } from "./interactive-emblems";
import { DarkLibraryScreen } from "./library";
import { TracesScreen } from "./traces";
import { ZenScreen } from "./zen";
import { LanguageProvider, localize, useLanguage, type Language } from "./i18n";

type View = "home" | "archive" | "traces" | "library" | "emblems" | "interactive-emblems" | "zen";
type MusicScene = "main" | "archive";
type Point = { x: number; y: number };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number };

function Eye() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const eyeRef = useRef<SVGSVGElement>(null);
  const target = useRef<Point>({ x: 0, y: 0 });
  const current = useRef<Point>({ x: 0, y: 0 });
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blinkResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blinkScheduleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frame = useRef<number | null>(null);
  const [focused, setFocused] = useState(false);
  const [blinking, setBlinking] = useState(false);

  const blink = useCallback(() => {
    setBlinking(true);
    if (blinkResetTimer.current) clearTimeout(blinkResetTimer.current);
    blinkResetTimer.current = setTimeout(() => setBlinking(false), 340);
  }, []);

  useEffect(() => {
    function scheduleBlink() {
      blinkScheduleTimer.current = setTimeout(() => {
        blink();
        scheduleBlink();
      }, 5200 + Math.random() * 6200);
    }

    function track(event: MouseEvent) {
      const screenX = event.clientX / window.innerWidth;
      const screenY = event.clientY / window.innerHeight;
      const offsetX = (screenX - .5) * 256;
      const curvePosition = (160 + offsetX) / 320;
      const halfOpening = 230 * curvePosition * (1 - curvePosition);
      const verticalRoom = Math.max(0, halfOpening - 22);
      const offsetY = (screenY - .5) * 2 * verticalRoom;
      target.current = { x: offsetX, y: offsetY };
      scheduleAnimation();
      setFocused(false);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        setFocused(true);
        blink();
      }, 2000);
    }

    function animate() {
      const deltaX = target.current.x - current.current.x;
      const deltaY = target.current.y - current.current.y;
      const settled = Math.abs(deltaX) < .1 && Math.abs(deltaY) < .1;
      current.current.x = settled ? target.current.x : current.current.x + deltaX * .13;
      current.current.y = settled ? target.current.y : current.current.y + deltaY * .13;
      const eye = eyeRef.current;
      const bounds = eye?.getBoundingClientRect();
      if (eye && bounds) {
        eye.style.setProperty("--iris-x", `${current.current.x * bounds.width / 400}px`);
        eye.style.setProperty("--iris-y", `${current.current.y * bounds.height / 300}px`);
      }
      frame.current = settled ? null : requestAnimationFrame(animate);
    }

    function scheduleAnimation() {
      if (frame.current === null) frame.current = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", track, { passive: true });
    scheduleBlink();
    return () => {
      window.removeEventListener("mousemove", track);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (blinkResetTimer.current) clearTimeout(blinkResetTimer.current);
      if (blinkScheduleTimer.current) clearTimeout(blinkScheduleTimer.current);
    };
  }, [blink]);

  return (
    <button className={`eye-button ${blinking ? "is-blinking" : ""}`} onClick={blink} aria-label={t("Göz kırp")}>
      <svg
        ref={eyeRef}
        className={`eye-art ${focused ? "is-focused" : ""}`}
        viewBox="0 0 400 300"
        role="img"
        aria-label={t("İmleci izleyen, gümüş lifli badem biçimli beyaz göz")}
      >
        <defs>
          <clipPath id="eye-cavity">
            <path d="M 40 150 Q 200 35 360 150 Q 200 265 40 150 Z" />
          </clipPath>
          <linearGradient id="sclera-tone" x1="0" x2="0.1" y1="0" y2="1">
            <stop offset="0" stopColor="#f4f1eb" />
            <stop offset=".5" stopColor="#eae8e3" />
            <stop offset="1" stopColor="#c9c6c0" />
          </linearGradient>
          <radialGradient id="iris-tone">
            <stop offset="0" stopColor="#050505" />
            <stop offset=".32" stopColor="#4a4b4b" />
            <stop offset=".68" stopColor="#d7d8d6" />
            <stop offset=".91" stopColor="#737677" />
            <stop offset="1" stopColor="#17191a" />
          </radialGradient>
          <radialGradient id="eye-shadow">
            <stop offset=".68" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#101010" stopOpacity=".72" />
          </radialGradient>
        </defs>
        <path
          className="eye-pyramid"
          d="M200 17 25 283h350L200 17Z"
          fill="none"
          stroke="#c9c6c0"
          strokeWidth="1.5"
          opacity=".14"
        />
        <g className="eye-rays" fill="none" stroke="#eae8e3" strokeLinecap="round">
          <path d="M91 108 77 90M145 65 138 45M200 46V25M255 65 262 45M323 108 337 90" />
          <path d="M91 192 77 210M145 235 138 255M200 254V275M255 235 262 255M323 192 337 210" />
        </g>
        <g clipPath="url(#eye-cavity)">
          <path d="M40 150 Q200 35 360 150 Q200 265 40 150Z" fill="url(#sclera-tone)" />
          <g className="sclera-vessels" fill="none" strokeLinecap="round">
            <path d="M52 147c19-8 26-2 38-8 12-7 22-3 33-8m-65 37c17 3 25-7 38-5 12 3 21-4 31-7m-28 25c13 2 21-3 30-7m221-30c-19-8-26-2-38-8-12-7-22-3-33-8m65 37c-17 3-25-7-38-5-12 3-21-4-31-7m28 25c-13 2-21-3-30-7" />
            <path d="m72 132 14 9m-10 40 17-9m235-40-14 9m10 40-17-9" />
          </g>
          <path d="M40 150 Q200 35 360 150 Q200 265 40 150Z" fill="url(#eye-shadow)" />
          <g className="eye-gaze">
            <circle cx="200" cy="150" r="47" fill="url(#iris-tone)" stroke="#f6f5f2" strokeOpacity=".8" strokeWidth="2" />
            <circle cx="200" cy="150" r="42" fill="none" stroke="#f5f5f2" strokeOpacity=".46" strokeWidth="1.5" />
            <circle cx="200" cy="150" r="34" fill="none" stroke="#282b2d" strokeWidth="1.5" />
            <g className="iris-fibers">
              {Array.from({ length: 48 }, (_, index) => (
                <path
                  key={index}
                  d="M200 103 Q204 117 200 129"
                  transform={`rotate(${index * 7.5} 200 150)`}
                  stroke={index % 2 === 0 ? "#f2f2ef" : "#101112"}
                  strokeOpacity={index % 3 === 0 ? ".86" : ".54"}
                  strokeWidth={index % 4 === 0 ? "1.4" : ".9"}
                />
              ))}
            </g>
            <circle cx="200" cy="150" r="25" fill="none" stroke="#d7d9d7" strokeOpacity=".8" strokeWidth="1.5" />
            <circle className="eye-pupil" cx="200" cy="150" r="19" fill="#020202" />
            <circle cx="194" cy="144" r="2.5" fill="#fff" fillOpacity=".75" />
          </g>
        </g>
        <path className="eye-outline" d="M 40 150 Q 200 35 360 150 Q 200 265 40 150 Z" />
        <path className="eye-lid eye-lid-upper" d="M40 150 Q200 35 360 150 L360 150 L40 150Z" />
        <path className="eye-lid eye-lid-lower" d="M40 150 Q200 265 360 150 L360 150 L40 150Z" />
      </svg>
    </button>
  );
}

function WatcherEye() {
  const svgRef = useRef<SVGSVGElement>(null);
  const target = useRef<Point>({ x: 0, y: 0 });
  const current = useRef<Point>({ x: 0, y: 0 });
  const glanceRef = useRef(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    let glanceTimer: ReturnType<typeof setTimeout>;
    let blinkTimer: ReturnType<typeof setTimeout>;
    let frame: number | null = null;

    function scheduleGlance() {
      glanceTimer = setTimeout(() => {
        glanceRef.current = true;
        target.current = { x: 0, y: 0 };
        scheduleAnimation();
        setBlinking(true);
        blinkTimer = setTimeout(() => {
          setBlinking(false);
          glanceRef.current = false;
          scheduleGlance();
        }, 720);
      }, 6800 + Math.random() * 7600);
    }

    function track(event: PointerEvent) {
      if (glanceRef.current) return;
      const bounds = svgRef.current?.getBoundingClientRect();
      if (!bounds) return;
      target.current = {
        x: Math.max(-16, Math.min(16, ((event.clientX - (bounds.left + bounds.width / 2)) / window.innerWidth) * 28)),
        y: Math.max(-8, Math.min(8, ((event.clientY - (bounds.top + bounds.height / 2)) / window.innerHeight) * 18)),
      };
      scheduleAnimation();
    }

    function animate() {
      const deltaX = target.current.x - current.current.x;
      const deltaY = target.current.y - current.current.y;
      const settled = Math.abs(deltaX) < .1 && Math.abs(deltaY) < .1;
      current.current.x = settled ? target.current.x : current.current.x + deltaX * .16;
      current.current.y = settled ? target.current.y : current.current.y + deltaY * .16;
      svgRef.current?.style.setProperty("--watch-x", `${current.current.x}px`);
      svgRef.current?.style.setProperty("--watch-y", `${current.current.y}px`);
      frame = settled ? null : requestAnimationFrame(animate);
    }

    function scheduleAnimation() {
      if (frame === null) frame = requestAnimationFrame(animate);
    }

    window.addEventListener("pointermove", track, { passive: true });
    scheduleGlance();
    return () => {
      window.removeEventListener("pointermove", track);
      if (frame !== null) cancelAnimationFrame(frame);
      clearTimeout(glanceTimer);
      clearTimeout(blinkTimer);
    };
  }, []);

  return (
    <div className={`watcher-eye ${blinking ? "is-blinking" : ""}`} aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 120 70">
        <path className="watcher-outline" d="M6 35Q60 1 114 35Q60 69 6 35Z" />
        <g className="watcher-gaze">
          <circle cx="60" cy="35" r="17" />
          <circle className="watcher-pupil" cx="60" cy="35" r="7" />
        </g>
        <path className="watcher-lid" d="M6 35Q60 1 114 35L114 35H6Z" />
      </svg>
    </div>
  );
}

function ThirdEyeLogo() {
  return (
    <svg className="third-eye-logo" viewBox="0 0 54 54" aria-hidden="true">
      <path d="M27 4 49 45H5L27 4Z" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M14 34Q27 22 40 34Q27 46 14 34Z" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="27" cy="34" r="4" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M27 9v9m-14 28 8-8m16 8-8-8" fill="none" stroke="currentColor" strokeOpacity=".7" strokeWidth="1" />
    </svg>
  );
}

function CursorHalo() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const position = useRef<Point>({ x: -40, y: -40 });
  const target = useRef<Point>({ x: -40, y: -40 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    function move(event: PointerEvent) {
      target.current = { x: event.clientX, y: event.clientY };
      scheduleAnimation();
    }
    function animate() {
      const deltaX = target.current.x - position.current.x;
      const deltaY = target.current.y - position.current.y;
      const settled = Math.abs(deltaX) < .1 && Math.abs(deltaY) < .1;
      position.current.x = settled ? target.current.x : position.current.x + deltaX * .32;
      position.current.y = settled ? target.current.y : position.current.y + deltaY * .32;
      const { x, y } = position.current;
      dotRef.current?.style.setProperty("transform", `translate3d(${target.current.x - 3}px, ${target.current.y - 3}px, 0)`);
      ringRef.current?.style.setProperty("transform", `translate3d(${x - 11}px, ${y - 11}px, 0)`);
      frame.current = settled ? null : requestAnimationFrame(animate);
    }
    function scheduleAnimation() {
      if (frame.current === null) frame.current = requestAnimationFrame(animate);
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, []);

  return <>
    <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
    <span ref={ringRef} className="cursor-ring" aria-hidden="true" />
  </>;
}

function ParticleTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || window.matchMedia("(pointer: coarse)").matches
    ) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const particles: Particle[] = [];
    let frame: number | null = null;
    let width = 0;
    let height = 0;
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    function move(event: PointerEvent) {
      particles.push({
        x: event.clientX + (Math.random() - .5) * 5,
        y: event.clientY + (Math.random() - .5) * 5,
        vx: (Math.random() - .5) * .55,
        vy: -.2 - Math.random() * .75,
        life: 1,
        size: 1 + Math.random() * 1.6,
      });
      if (particles.length > 100) particles.splice(0, particles.length - 100);
      if (frame === null) frame = requestAnimationFrame(draw);
    }
    function draw() {
      context!.clearRect(0, 0, width, height);
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= .018;
        if (particle.life <= 0) { particles.splice(index, 1); continue; }
        context!.globalAlpha = particle.life * .72;
        context!.fillStyle = "#d4af37";
        context!.shadowColor = "#d4af37";
        context!.shadowBlur = 7 * particle.life;
        context!.beginPath();
        context!.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2);
        context!.fill();
      }
      context!.globalAlpha = 1;
      context!.shadowBlur = 0;
      frame = particles.length > 0 ? requestAnimationFrame(draw) : null;
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}

type MusicPattern = {
  bpm: number;
  chords: number[][];
  melody: (number | null)[];
};

const musicPatterns: Record<MusicScene, MusicPattern> = {
  main: {
    bpm: 60,
    chords: [[54, 57, 61], [50, 54, 57], [45, 49, 52], [52, 56, 59]],
    melody: [73, null, 76, 78, null, 76, 73, null, 69, null, 73, 76, null, 71, 69, null],
  },
  archive: {
    bpm: 56,
    chords: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 48, 52]],
    melody: [69, null, 72, 74, 77, null, 74, 72, 69, null, 65, 67, 69, null, 72, 69],
  },
};

type SynthVoice = "pad" | "bass" | "bell";

type AudioSession = {
  context: AudioContext;
  master: GainNode;
  buses: Record<MusicScene, GainNode>;
  timers: number[];
};

function midiToFrequency(note: number) {
  return 440 * 2 ** ((note - 69) / 12);
}

function scheduleSynthNote(
  context: AudioContext,
  bus: GainNode,
  note: number,
  startAt: number,
  duration: number,
  level: number,
  voice: SynthVoice,
  detune = 0,
) {
  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();
  const attack = voice === "pad" ? .62 : voice === "bell" ? .018 : .045;
  const release = voice === "pad" ? .9 : voice === "bell" ? .48 : .22;
  const releaseAt = Math.max(startAt + attack + .01, startAt + duration - release);

  oscillator.type = voice === "pad" ? "triangle" : "sine";
  oscillator.frequency.setValueAtTime(midiToFrequency(note), startAt);
  oscillator.detune.setValueAtTime(detune, startAt);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(voice === "bell" ? 2600 : voice === "bass" ? 380 : 1100, startAt);
  filter.Q.setValueAtTime(.45, startAt);
  envelope.gain.setValueAtTime(.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(level, startAt + attack);
  envelope.gain.setValueAtTime(level, releaseAt);
  envelope.gain.exponentialRampToValueAtTime(.0001, startAt + duration);

  oscillator.connect(filter).connect(envelope).connect(bus);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + .03);
}

function useAmbientMusic(scene: MusicScene, language: Language) {
  const audioRef = useRef<AudioSession | null>(null);
  const startingRef = useRef(false);
  const startRef = useRef<() => Promise<void>>(async () => undefined);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(.65);
  const [error, setError] = useState("");

  const start = useCallback(async () => {
    const existing = audioRef.current;
    if (existing?.context.state === "closed") {
      existing.timers.forEach((timer) => clearInterval(timer));
      audioRef.current = null;
    } else if (existing) {
      try {
        await existing.context.resume();
        if (existing.context.state !== "running") throw new Error(localize(language, "Tarayıcı ses bağlamını çalıştıramadı."));
        setPlaying(true);
        setError("");
      } catch (cause) {
        setPlaying(false);
        setError(cause instanceof Error ? `${localize(language, "Ses sürdürülemedi.")} ${cause.message}` : localize(language, "Ses sürdürülemedi."));
      }
      return;
    }
    if (startingRef.current) return;

    startingRef.current = true;
    let context: AudioContext | null = null;
    try {
      const AudioContextConstructor = window.AudioContext
        ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextConstructor) throw new Error(localize(language, "Bu tarayıcı Web Audio API desteklemiyor."));

      context = new AudioContextConstructor();
      await context.resume();
      if (context.state !== "running") throw new Error(localize(language, "Tarayıcı ses bağlamını uyandıramadı."));

      const master = context.createGain();
      const compressor = context.createDynamicsCompressor();
      master.gain.setValueAtTime(volume, context.currentTime);
      compressor.threshold.setValueAtTime(-14, context.currentTime);
      compressor.knee.setValueAtTime(18, context.currentTime);
      compressor.ratio.setValueAtTime(4, context.currentTime);
      compressor.attack.setValueAtTime(.006, context.currentTime);
      compressor.release.setValueAtTime(.24, context.currentTime);
      master.connect(compressor).connect(context.destination);

      const convolver = context.createConvolver();
      const impulseLength = Math.floor(context.sampleRate * 1.7);
      const impulse = context.createBuffer(2, impulseLength, context.sampleRate);
      for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
        const samples = impulse.getChannelData(channel);
        for (let index = 0; index < samples.length; index += 1) {
          samples[index] = (Math.random() * 2 - 1) * (1 - index / samples.length) ** 3;
        }
      }
      convolver.buffer = impulse;
      const reverbGain = context.createGain();
      reverbGain.gain.setValueAtTime(.12, context.currentTime);
      convolver.connect(reverbGain).connect(master);

      const buses: Record<MusicScene, GainNode> = {
        main: context.createGain(),
        archive: context.createGain(),
      };
      buses.main.gain.setValueAtTime(scene === "main" ? 1 : 0, context.currentTime);
      buses.archive.gain.setValueAtTime(scene === "archive" ? 1 : 0, context.currentTime);
      Object.values(buses).forEach((bus) => {
        bus.connect(master);
        bus.connect(convolver);
      });

      const clocks: Record<MusicScene, { step: number; nextTime: number }> = {
        main: { step: 0, nextTime: context.currentTime + .04 },
        archive: { step: 0, nextTime: context.currentTime + .04 },
      };
      const scheduleAhead = () => {
        const horizon = context!.currentTime + .16;
        (Object.keys(musicPatterns) as MusicScene[]).forEach((name) => {
          const pattern = musicPatterns[name];
          const clock = clocks[name];
          const beat = 60 / pattern.bpm;
          while (clock.nextTime < horizon) {
            const stepInBar = clock.step % 4;
            const bar = Math.floor(clock.step / 4) % pattern.chords.length;
            const startAt = clock.nextTime;

            if (stepInBar === 0) {
              const chord = pattern.chords[bar];
              chord.forEach((note) => {
                scheduleSynthNote(context!, buses[name], note, startAt, beat * 4 + .12, .026, "pad", -4);
                scheduleSynthNote(context!, buses[name], note, startAt, beat * 4 + .12, .012, "pad", 4);
              });
              scheduleSynthNote(context!, buses[name], chord[0] - 12, startAt, beat * 1.8, .065, "bass");
            } else if (stepInBar === 2) {
              scheduleSynthNote(context!, buses[name], pattern.chords[bar][0] - 12, startAt, beat * 1.7, .042, "bass");
            }

            const melodyNote = pattern.melody[clock.step % pattern.melody.length];
            if (melodyNote !== null) {
              scheduleSynthNote(context!, buses[name], melodyNote, startAt, beat * .82, .075, "bell");
              scheduleSynthNote(context!, buses[name], melodyNote + 12, startAt, beat * .55, .013, "bell");
            }
            clock.step += 1;
            clock.nextTime += beat;
          }
        });
      };

      scheduleAhead();
      const timer = window.setInterval(scheduleAhead, 25);
      audioRef.current = { context, master, buses, timers: [timer] };
      context.onstatechange = () => {
        if (audioRef.current?.context !== context) return;
        const active = context?.state === "running";
        setPlaying(active);
        if (active) setError("");
      };
      setPlaying(true);
      setError("");
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause);
      let cleanupMessage = "";
      if (context && context.state !== "closed") {
        try {
          await context.close();
        } catch (closeCause) {
          cleanupMessage = closeCause instanceof Error
            ? ` ${localize(language, "Kapatma hatası:")} ${closeCause.message}`
            : ` ${localize(language, "Kapatma hatası:")} ${String(closeCause)}`;
        }
      }
      setPlaying(false);
      setError(`${localize(language, "Ses başlatılamadı.")} ${message}${cleanupMessage}`);
    } finally {
      startingRef.current = false;
    }
  }, [language, scene, volume]);

  useEffect(() => { startRef.current = start; }, [start]);

  const stop = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audioRef.current = null;
    audio.timers.forEach((timer) => clearInterval(timer));
    setPlaying(false);
    try {
      if (audio.context.state !== "closed") await audio.context.close();
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? `${localize(language, "Ses durdurulamadı.")} ${cause.message}` : `${localize(language, "Ses durdurulamadı.")} ${String(cause)}`);
    }
  }, [language]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (audio && audio.context.state !== "closed") {
      try {
        await audio.context.resume();
      } catch (cause) {
        setError(cause instanceof Error ? `${localize(language, "Ses bağlamı uyandırılamadı.")} ${cause.message}` : `${localize(language, "Ses bağlamı uyandırılamadı.")} ${String(cause)}`);
        return;
      }
    }
    if (audioRef.current && playing) await stop();
    else await start();
  }, [language, playing, start, stop]);

  useEffect(() => {
    const startAfterGesture = () => { void startRef.current(); };
    window.addEventListener("pointerdown", startAfterGesture, { once: true });
    return () => window.removeEventListener("pointerdown", startAfterGesture);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || audio.context.state === "closed") return;
    const now = audio.context.currentTime;
    audio.buses.main.gain.cancelScheduledValues(now);
    audio.buses.archive.gain.cancelScheduledValues(now);
    audio.buses.main.gain.setValueAtTime(audio.buses.main.gain.value, now);
    audio.buses.archive.gain.setValueAtTime(audio.buses.archive.gain.value, now);
    audio.buses.main.gain.linearRampToValueAtTime(scene === "main" ? 1 : 0, now + 2);
    audio.buses.archive.gain.linearRampToValueAtTime(scene === "archive" ? 1 : 0, now + 2);
  }, [scene]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audio.context.state !== "closed") {
      audio.master.gain.setTargetAtTime(volume, audio.context.currentTime, .08);
    }
  }, [volume]);

  useEffect(() => () => {
    const audio = audioRef.current;
    audioRef.current = null;
    if (!audio) return;
    audio.timers.forEach((timer) => clearInterval(timer));
    audio.context.onstatechange = null;
    if (audio.context.state !== "closed") {
      void audio.context.close().catch((cause: unknown) => {
        console.error(localize(language, "Ses bağlamı kapatılırken hata oluştu:"), cause);
      });
    }
  }, [language]);

  return {
    playing,
    volume,
    setVolume,
    error,
    toggle,
    trackName: scene === "archive"
      ? localize(language, "Arşiv · gece ambient")
      : localize(language, "Ana · melodik ambient"),
  };
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}

function HomeContent() {
  const { language, setLanguage } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [view, setView] = useState<View>("home");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [rolling, setRolling] = useState(false);
  const scene: MusicScene = view === "archive" ? "archive" : "main";
  const music = useAmbientMusic(scene, language);
  const quote = quotes[quoteIndex];

  const roll = useCallback(() => {
    if (rolling) return;
    setRolling(true);
    window.setTimeout(() => {
      setQuoteIndex((index) => (index + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length);
      setRolling(false);
    }, 560);
  }, [rolling]);

  return (
    <main className="obsidian-shell">
      <ParticleTrail />
      <CursorHalo />
      <header className="obsidian-header">
        <button className="brand-link" onClick={() => setView("home")} aria-label={t("Ana ekrana dön")}>
          <ThirdEyeLogo />
          <span>{t("ÜÇÜNCÜ GÖZ")}</span>
        </button>
        <nav className="main-tabs" aria-label={t("Ana menü")}>
          <button className={view === "home" ? "active" : ""} onClick={() => setView("home")} aria-current={view === "home" ? "page" : undefined}>{t("Ana Ekran")}</button>
          <button className={view === "archive" ? "active" : ""} onClick={() => setView("archive")} aria-current={view === "archive" ? "page" : undefined}>{t("Gizli Arşiv")}</button>
          <button className={view === "traces" ? "active" : ""} onClick={() => setView("traces")} aria-current={view === "traces" ? "page" : undefined}>{t("Kadim İzler")}</button>
          <button className={view === "library" ? "active" : ""} onClick={() => setView("library")} aria-current={view === "library" ? "page" : undefined}>{t("Karanlık Kütüphane")}</button>
          <button className={view === "emblems" ? "active" : ""} onClick={() => setView("emblems")} aria-current={view === "emblems" ? "page" : undefined}>{t("Amblemler & Figürler")}</button>
          <button className={view === "interactive-emblems" ? "active" : ""} onClick={() => setView("interactive-emblems")} aria-current={view === "interactive-emblems" ? "page" : undefined}>{t("İnteraktif Amblemler")}</button>
          <button className={view === "zen" ? "active" : ""} onClick={() => setView("zen")} aria-current={view === "zen" ? "page" : undefined}>{t("Zihin & Göz Dinlendirme")}</button>
        </nav>
        <div className="music-player">
          {view === "home" && (
            <div className="language-switch" aria-label={t("Dil seçimi")} role="group">
              <button
                type="button"
                aria-label={t("Türkçe")}
                aria-pressed={language === "tr"}
                onClick={() => setLanguage("tr")}
              >
                TR
              </button>
              <button
                type="button"
                aria-label={t("İngilizce")}
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
            </div>
          )}
          <button
            className={`music-button music-toggle ${music.playing ? "is-playing" : ""}`}
            onClick={music.toggle}
            aria-label={music.playing ? t("Durdur") : t("Oynat")}
            title={music.playing ? t("Durdur") : t("Oynat")}
          >
            {music.playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <span className={`audio-equalizer ${music.playing && music.volume > 0 ? "is-active" : ""}`} aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          <span className="track-name" aria-live="polite">{music.trackName}</span>
          <label className="volume-control">
            <span>{t("Ses")}</span>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={Math.round(music.volume * 100)}
              aria-label={t("Ses seviyesi")}
              onChange={(event) => music.setVolume(Number(event.target.value) / 100)}
            />
            <output className="volume-value">{Math.round(music.volume * 100)}%</output>
          </label>
        </div>
      </header>

      {view === "home" ? (
        <section className="home-view" aria-label={t("Ana ekran")}>
          <div className="eye-stage"><Eye /></div>
        </section>
      ) : view === "archive" ? (
        <ArchiveScreen />
      ) : view === "traces" ? (
        <TracesScreen />
      ) : view === "emblems" ? (
        <EmblemsScreen />
      ) : view === "interactive-emblems" ? (
        <InteractiveEmblemsScreen />
      ) : view === "zen" ? (
        <ZenScreen />
      ) : (
        <DarkLibraryScreen />
      )}

      <WatcherEye />
      {view === "home" && (
        <aside className={`quote-dock ${rolling ? "is-rolling" : ""}`} aria-live="polite">
          <button className="gold-die" onClick={roll} aria-label={t("Yeni felsefi söz seç")} disabled={rolling}>
            <span className="die-face" aria-hidden="true">
              <i className="pip pip-1" /><i className="pip pip-2" /><i className="pip pip-3" />
              <i className="pip pip-4" /><i className="pip pip-5" /><i className="pip pip-6" />
            </span>
          </button>
          <div className="quote-copy">
            <span className="quote-eyebrow">{t("ÖZGÜN AFORİZMALAR")} <b>{quoteIndex + 1} / {quotes.length}</b></span>
            <blockquote>“{language === "en" ? quote.textEn : quote.text}”</blockquote>
            <p className="quote-author">— {t(quote.author)}</p>
          </div>
        </aside>
      )}

      {music.error && <div className="audio-error" role="alert">{music.error}</div>}
    </main>
  );
}
