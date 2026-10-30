import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ChevronDown, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Dropdown, type DropdownOption } from "@/components/app/Dropdown";
import type { Animation } from "@/data/animations";
import type { Settings } from "@/components/editor/editor-state";

const qualityOptions: DropdownOption<"full" | "half" | "quarter">[] = [
  { value: "full", label: "Full Quality" },
  { value: "half", label: "1/2 Quality" },
  { value: "quarter", label: "1/4 Quality" },
];

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/** deterministic pseudo-random bar heights so the waveform looks the same on every render */
function waveform(seed: string, count: number) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, (_, i) => {
    h = (h * 1664525 + 1013904223) >>> 0;
    const edge = Math.abs(Math.cos((i / count) * Math.PI * 2)); // big at both ends, like the original
    return 0.12 + 0.88 * (0.45 * edge + 0.55 * ((h >>> 8) % 100) / 100) * (i % 7 === 0 ? 1 : 0.7);
  });
}

export type PreviewHandle = { restart: () => void };

/** Centre column: preview stage, play controls and the two timeline tracks. */
export function EditorPreview({ item, settings, registerHandle }: { item: Animation; settings: Settings; registerHandle: (h: PreviewHandle) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageSrc = item.preview ?? item.video;
  const hasVideo = Boolean(stageSrc);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(5);
  const [quality, setQuality] = useState<"full" | "half" | "quarter">("quarter");
  const [videoFailed, setVideoFailed] = useState(false);
  const useReal = hasVideo && !videoFailed;
  const bars = waveform(item.id, 96);

  // clock: real video time, or a simple 5 second loop when there is no video
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const v = videoRef.current;
      if (useReal && v) {
        setTime(v.currentTime);
        if (Number.isFinite(v.duration) && v.duration > 0) setDuration(v.duration);
      } else if (playing) {
        const dt = (now - last) / 1000;
        setTime((t) => (t + dt * settings.speed) % 5);
        setDuration(5);
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [useReal, playing, settings.speed]);

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.playbackRate = settings.speed;
  }, [settings.speed, useReal]);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (useReal && v) {
      if (v.paused) void v.play();
      else v.pause();
    }
    setPlaying((p) => !p);
  }, [useReal]);

  const seek = (ratio: number) => {
    const t = Math.min(Math.max(ratio, 0), 1) * duration;
    const v = videoRef.current;
    if (useReal && v) v.currentTime = t;
    setTime(t);
  };

  const restart = useCallback(() => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      void v.play();
    }
    setTime(0);
    setPlaying(true);
  }, []);
  useEffect(() => {
    registerHandle({ restart });
  }, [registerHandle, restart]);

  const onTrackPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - r.left) / r.width);
  };

  const ratio = duration ? Math.min(time / duration, 1) : 0;
  const checker = "conic-gradient(#242424 25%, #161616 0 50%, #242424 0 75%, #161616 0) 0 0 / 22px 22px";

  return (
    <section className="flex min-w-0 flex-col gap-4 lg:h-full lg:min-h-[640px]">
      {/* stage */}
      <div className="grid min-h-[260px] flex-1 place-items-center rounded-[28px] bg-gradient-to-b from-[#0c0c0e] to-[#060607] p-3">
        <div className="relative aspect-video w-full max-w-[860px] overflow-hidden" style={{ background: settings.background === "transparent" ? checker : settings.background }}>
          {useReal ? (
            <video
              ref={videoRef}
              src={stageSrc}
              autoPlay
              loop
              muted={muted}
              playsInline
              onError={() => setVideoFailed(true)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ transform: `scale(${settings.scale / 100})` }}
            />
          ) : (
            <div className="thumb-pattern absolute inset-0 grid place-items-center text-center" style={{ transform: `scale(${settings.scale / 100})` }}>
              <p className="max-w-[80%] font-display text-[clamp(14px,1.6vw,20px)] font-bold text-white/70">{item.title}</p>
            </div>
          )}

          {(settings.titleText || settings.descText) && (
            <div className="pointer-events-none absolute inset-x-[6%] bottom-[8%] text-center" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}>
              {settings.titleText && <p className="font-display text-[clamp(16px,2.2vw,30px)] font-extrabold leading-tight" style={{ color: settings.titleColor }}>{settings.titleText}</p>}
              {settings.descText && <p className="mt-1 text-[clamp(12px,1.3vw,17px)] font-medium" style={{ color: settings.descColor }}>{settings.descText}</p>}
            </div>
          )}
          {settings.image && <img src={settings.image} alt="" className="pointer-events-none absolute bottom-[6%] left-[4%] h-[22%] w-auto max-w-[30%] rounded-lg border border-white/20 object-cover shadow-lg" />}
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => {
          const v = videoRef.current;
          setMuted((m) => {
            if (v) v.muted = !m;
            return !m;
          });
        }} aria-label={muted ? "Unmute" : "Mute"} className="flex h-[43px] items-center gap-3 rounded-full border border-[#1d1d20] bg-black px-4 text-white hover:border-[#34353d]">
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          <span className="text-[12px] text-[#c9cad1]">{fmt(time)} / {fmt(duration)}</span>
        </button>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid h-[46px] w-[46px] place-items-center rounded-full border border-[#2a2b30] bg-[#0b0b0d] text-white hover:border-[#4a4b52]">
          {playing ? <Pause className="h-[18px] w-[18px] fill-white" /> : <Play className="h-[18px] w-[18px] fill-white" />}
        </button>
        <div className="flex h-[43px] items-center rounded-full border border-[#1d1d20] bg-black px-4">
          <Dropdown label={qualityOptions.find((o) => o.value === quality)?.label ?? "1/4 Quality"} options={qualityOptions} value={quality} onChange={setQuality} triggerClassName="text-[11px]! font-medium! text-[#c9cad1]!" />
        </div>
      </div>

      {/* timeline */}
      <div className="relative cursor-pointer select-none" onPointerDown={onTrackPointer} role="slider" aria-label="Timeline" aria-valuemin={0} aria-valuemax={Math.round(duration * 10) / 10} aria-valuenow={Math.round(time * 10) / 10} tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") seek(ratio + 0.05);
          if (e.key === "ArrowLeft") seek(ratio - 0.05);
        }}>
        <div className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-white/90" style={{ left: `${ratio * 100}%` }}>
          <ChevronDown className="absolute -left-[10px] -top-[18px] h-5 w-5 fill-white text-white" aria-hidden="true" />
        </div>
        <div className="mt-5 grid h-[68px] place-items-center rounded-2xl px-4" style={{ background: "linear-gradient(180deg,#2a0b30,#1b061f)", boxShadow: "inset 0 0 0 1px rgba(255,80,220,0.12)" }}>
          <span className="max-w-full truncate text-[15px] font-medium text-[#ff6adf]">{item.title}</span>
        </div>
        <div className="mt-3 flex h-[70px] items-center gap-[3px] overflow-hidden rounded-2xl px-4" style={{ background: "linear-gradient(180deg,#0a1a05,#061003)", boxShadow: "inset 0 0 0 1px rgba(166,255,0,0.1)" }}>
          {bars.map((h, i) => (
            <span key={i} className="w-[3px] flex-1 rounded-full bg-[#a6ff00]" style={{ height: `${Math.max(h * 100, 4)}%`, opacity: i / bars.length <= ratio ? 1 : 0.65 }} />
          ))}
        </div>
      </div>
    </section>
  );
}
