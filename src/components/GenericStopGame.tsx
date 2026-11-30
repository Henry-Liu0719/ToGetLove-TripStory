import React, { useState, useRef } from "react";
import { TravelStop } from "../types";
import { Sparkles, Trophy, CheckCircle2, PartyPopper } from "lucide-react";

interface GenericStopGameProps {
  stop: TravelStop;
  onSuccess: () => void;
}

export function GenericStopGame({ stop, onSuccess }: GenericStopGameProps) {
  const [clickCount, setClickCount] = useState(0);
  const [clicks, setClicks] = useState<
    { id: number; x: number; y: number; emoji: string }[]
  >([]);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const targetClicks = 8;

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const emojis = ["✨", "🌟", "🌸", "🍃", "🎈", "🌊", "⭐", stop.emoji];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    const clickId = Date.now() + Math.random();
    setClicks((prev) => [...prev, { id: clickId, x, y, emoji }]);

    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== clickId));
    }, 900);

    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount >= targetClicks && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      onSuccess();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleCanvasClick}
      className="relative w-full h-64 bg-gradient-to-b from-amber-100/80 via-orange-50 to-amber-50 rounded-2xl border-2 border-amber-900/20 overflow-hidden cursor-crosshair select-none flex flex-col justify-between p-4"
      id={`game-${stop.id}`}
    >
      <style>{`
        @keyframes generic-pop {
          0% { transform: translate(-50%, -50%) scale(0.3) rotate(0deg); opacity: 1; }
          60% { opacity: 1; }
          100% { transform: translate(-50%, -100px) scale(1.3) rotate(20deg); opacity: 0; }
        }
      `}</style>

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full bg-white/70 backdrop-blur-xs p-2 rounded-xl border border-amber-900/10">
        <div className="flex items-center gap-1.5">
          <span className="text-xl">{stop.emoji}</span>
          <div>
            <span className="text-xs font-black text-amber-950 block">
              {stop.gameTitle}
            </span>
            <span className="text-[10px] text-amber-900/60 font-mono block">
              {stop.title}
            </span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono font-bold text-orange-800 bg-orange-100 px-2 py-0.5 rounded-md">
            解鎖進度：{Math.min(clickCount, targetClicks)} / {targetClicks}
          </span>
        </div>
      </div>

      {/* Center Stage Decor */}
      <div className="z-10 text-center space-y-1">
        <div className="text-4xl animate-bounce" style={{ animationDuration: "2s" }}>
          {stop.emoji}
        </div>
        <p className="text-xs font-bold text-amber-900/80 max-w-xs mx-auto">
          {stop.gameInstruction}
        </p>
      </div>

      {/* Click Particles */}
      {clicks.map((c) => (
        <div
          key={c.id}
          className="absolute pointer-events-none select-none z-30"
          style={{ left: c.x, top: c.y }}
        >
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl"
            style={{
              animation: "generic-pop 0.9s cubic-bezier(0.1, 0.8, 0.3, 1) forwards",
            }}
          >
            {c.emoji}
          </div>
        </div>
      ))}

      {/* Footer Progress */}
      <div className="z-10 w-full bg-white/60 backdrop-blur-xs py-1 rounded-lg text-center text-[10px] text-amber-900 font-medium">
        {clickCount < targetClicks
          ? `再點擊畫布 ${targetClicks - clickCount} 次來探索景點足跡！`
          : `🎉 成功解鎖！獲得「${stop.title}」紀念徽章！`}
      </div>
    </div>
  );
}
