import React, { useState } from "react";
import {
  Sparkles,
  Trophy,
  CheckCircle2,
  RotateCcw,
  Heart,
  Bath,
  Mountain,
  Sun,
  Cloud,
  Footprints,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Compass,
  Train,
  Zap,
} from "lucide-react";

interface GameProps {
  onSuccess: () => void;
}

/* =========================================================================
   1. 清境農場天空步道 • 尋找小羊小遊戲
   "走天空步道尋找小羊，看到小羊集體跑回家真可愛，爸爸一人徒步走上坡回去開車給鐵腿之旅開啟序章"
   ========================================================================= */
export function QingjingSheepGame({ onSuccess }: GameProps) {
  // 5 sheep hidden at various positions
  const initialSheep = [
    { id: 1, name: "棉花糖", x: 18, y: 35, found: false, hint: "天空步道欄杆旁" },
    { id: 2, name: "雲朵羊", x: 42, y: 20, found: false, hint: "高山大樹下" },
    { id: 3, name: "跳跳羊", x: 68, y: 48, found: false, hint: "綠油油斜坡上" },
    { id: 4, name: "捲捲羊", x: 82, y: 25, found: false, hint: "觀景步道入口" },
    { id: 5, name: "嘟嘟羊", x: 30, y: 65, found: false, hint: "草地野花叢" },
  ];

  const [sheepList, setSheepList] = useState(initialSheep);
  const [foundCount, setFoundCount] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [lastFoundName, setLastFoundName] = useState<string | null>(null);

  const handleFindSheep = (id: number, name: string) => {
    if (hasWon) return;

    setSheepList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, found: true } : s))
    );

    const nextCount = foundCount + 1;
    setFoundCount(nextCount);
    setLastFoundName(name);

    if (nextCount >= 5) {
      setHasWon(true);
      onSuccess();
    }
  };

  const handleReset = () => {
    setSheepList(initialSheep);
    setFoundCount(0);
    setHasWon(false);
    setLastFoundName(null);
  };

  return (
    <div className="relative w-full min-h-[300px] bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200 rounded-2xl border-2 border-emerald-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-950 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-emerald-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>☁️ 天空步道尋找小羊</span>
        </span>
        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
          已找到小羊：{foundCount} / 5
        </span>
      </div>

      {/* Interactive Skywalk & Pasture Canvas */}
      <div className="relative w-full h-44 my-2 rounded-xl border border-white/60 bg-gradient-to-b from-sky-200 via-emerald-100 to-emerald-300 overflow-hidden shadow-xs">
        {/* Sky & Mountain Background decor */}
        <div className="absolute top-2 left-6 text-2xl opacity-60 animate-pulse">☁️</div>
        <div className="absolute top-1 right-10 text-3xl opacity-70">🏔️</div>

        {/* Skywalk wooden bridge outline */}
        <div className="absolute top-1/2 -left-2 right-0 h-7 bg-amber-200/80 border-y-2 border-amber-800/40 -rotate-2 flex items-center justify-around px-4">
          <div className="w-full h-1 border-t border-dashed border-amber-900/40"></div>
        </div>

        {/* Home Barn (羊媽媽的家) */}
        <div className="absolute top-6 right-3 flex flex-col items-center">
          <span className="text-3xl drop-shadow-sm">🏠</span>
          <span className="text-xs font-black bg-amber-900 text-amber-50 px-1.5 py-0.5 rounded-md">
            羊媽媽的家
          </span>
        </div>

        {/* Render Sheep Buttons */}
        {sheepList.map((sheep) => (
          <div
            key={sheep.id}
            style={{ left: `${sheep.x}%`, top: `${sheep.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            {sheep.found ? (
              <div className="flex items-center gap-1 bg-white/90 px-2 py-0.5 rounded-full text-xs font-bold text-emerald-800 shadow-xs border border-emerald-300 animate-bounce">
                <span>🐑</span>
                <span>{sheep.name} 跑回家囉！</span>
              </div>
            ) : (
              <button
                onClick={() => handleFindSheep(sheep.id, sheep.name)}
                className="group relative cursor-pointer p-2 rounded-full bg-white/40 hover:bg-white/80 transition-all hover:scale-125 active:scale-95 border border-white/60 shadow-xs"
                title={sheep.hint}
              >
                <span className="text-2xl drop-shadow-md inline-block animate-pulse">
                  🐑
                </span>
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-bold bg-amber-950/80 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  點擊尋找！
                </span>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Story & Status Message */}
      <div className="bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-emerald-200 text-center text-xs font-bold text-emerald-950 space-y-1 my-1">
        {hasWon ? (
          <div className="space-y-1">
            <p className="text-sm font-black text-amber-900 flex items-center justify-center gap-1">
              <span>🎉 找到了所有 5 隻可愛小羊！看牠們集體歡樂跑回家！</span>
            </p>
            <p className="text-xs text-amber-800/90 font-medium italic">
              「走天空步道尋找小羊，看到小羊集體跑回家真可愛，爸爸一人徒步走上坡回去開車給鐵腿之旅開啟序章」
            </p>
          </div>
        ) : (
          <p className="text-emerald-900">
            {lastFoundName
              ? `✨ 咩~ 成功找到「${lastFoundName}」！看小羊蹦蹦跳跳跑回家~`
              : "請點擊草地與天空步道周邊隱藏的小羊 🐑 (尋找 5 隻小羊)"}
          </p>
        )}
      </div>

      {/* Completion Action */}
      <div className="flex gap-2">
        {hasWon ? (
          <button
            onClick={handleReset}
            className="w-full py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重新尋找小羊</span>
          </button>
        ) : (
          <button
            onClick={() => {
              setSheepList((prev) => prev.map((s) => ({ ...s, found: true })));
              setFoundCount(5);
              setHasWon(true);
              onSuccess();
            }}
            className="w-full py-2.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white"
          >
            <Sparkles className="w-4 h-4" />
            <span>點擊一鍵找出所有小羊 ({foundCount}/5)</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   2. 台大梅峰農場：上下左右走出迷宮小遊戲
   ========================================================================= */

/* 點擊上下左右走出迷宮 (7x7 含有分支死路迷宮) */
function MeifengMazeGame({ onFinish }: { onFinish: () => void }) {
  // 7x7 Maze layout with dead ends (1: tree wall, 0: path)
  const mazeLayout = [
    [0, 0, 0, 0, 0, 0, 0], // row 0: (0,0) Start. (0,3)-(0,6) top-right dead end branch
    [1, 1, 0, 0, 0, 1, 0], // row 1: (1,2)-(1,4) path
    [0, 0, 0, 1, 0, 1, 0], // row 2: (2,0)-(2,2) left dead end branch
    [0, 1, 1, 1, 0, 1, 1], // row 3: (3,0) dead end, (3,4) path
    [0, 1, 0, 0, 0, 0, 0], // row 4: (4,0) dead end, (4,2)-(4,4) path, (4,5)-(4,6) right dead end
    [1, 1, 0, 1, 1, 1, 0], // row 5: (5,2) path down
    [0, 0, 0, 1, 0, 0, 0], // row 6: (6,0) GOAL! Path comes from (6,2)->(6,1)->(6,0)
  ];

  const [pos, setPos] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [won, setWon] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  const move = (dr: number, dc: number) => {
    if (won) return;
    const nr = pos.r + dr;
    const nc = pos.c + dc;

    // Check bounds & wall
    if (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && mazeLayout[nr][nc] === 0) {
      setPos({ r: nr, c: nc });
      setStepCount((s) => s + 1);

      if (nr === 6 && nc === 0) {
        setWon(true);
        onFinish();
      }
    }
  };

  const handleReset = () => {
    setPos({ r: 0, c: 0 });
    setStepCount(0);
    setWon(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center text-xs font-bold text-emerald-950 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
        <span>🌲 點擊「上下左右」小心避開死路，走出樹木迷宮</span>
        <span className="font-mono text-emerald-700">移動步數：{stepCount}</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-1">
        {/* Maze Grid View */}
        <div className="grid grid-cols-7 gap-1 bg-emerald-800 p-2 rounded-2xl border-2 border-emerald-900 shadow-sm">
          {mazeLayout.map((row, r) =>
            row.map((cell, c) => {
              const isPlayer = pos.r === r && pos.c === c;
              const isGoal = r === 6 && c === 0;
              const isWall = cell === 1;

              return (
                <div
                  key={`${r}-${c}`}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center text-base font-bold transition-all ${
                    isWall
                      ? "bg-emerald-950 text-emerald-700 border border-emerald-900"
                      : "bg-emerald-100/90 border border-emerald-200"
                  }`}
                >
                  {isPlayer ? (
                    <span className="animate-bounce text-sm sm:text-base">👦🏻</span>
                  ) : isGoal ? (
                    <span className="animate-pulse text-base sm:text-lg">🌈</span>
                  ) : isWall ? (
                    <span className="text-xs opacity-60">🌳</span>
                  ) : null}
                </div>
              );
            })
          )}
        </div>

        {/* Directional Pad Controls */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            onClick={() => move(-1, 0)}
            disabled={won}
            className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white rounded-xl flex items-center justify-center shadow-xs cursor-pointer font-bold"
            title="向上"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => move(0, -1)}
              disabled={won}
              className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white rounded-xl flex items-center justify-center shadow-xs cursor-pointer font-bold"
              title="向左"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => move(1, 0)}
              disabled={won}
              className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white rounded-xl flex items-center justify-center shadow-xs cursor-pointer font-bold"
              title="向下"
            >
              <ArrowDown className="w-5 h-5" />
            </button>
            <button
              onClick={() => move(0, 1)}
              disabled={won}
              className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white rounded-xl flex items-center justify-center shadow-xs cursor-pointer font-bold"
              title="向右"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-center font-bold text-emerald-900 bg-white/80 py-1 px-2 rounded-lg">
        {won
          ? "🎉 成功繞過死路走出樹木迷宮！在觀景台看見山谷中的璀璨彩虹橋！"
          : "注意！路線中有死路 🌳 喔，控制 👦🏻 樂樂找到正確道路到達 🌈 觀景台！"}
      </p>

      {won && (
        <button
          onClick={handleReset}
          className="mx-auto block text-xs text-emerald-700 font-bold underline cursor-pointer"
        >
          重新走一次迷宮
        </button>
      )}
    </div>
  );
}

/* Master Container for Meifeng Farm */
export function MeifengGame({ onSuccess }: GameProps) {
  const [hasWon, setHasWon] = useState(false);

  const handleSubGameComplete = () => {
    setHasWon(true);
    onSuccess();
  };

  return (
    <div className="relative w-full min-h-[300px] bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-100 rounded-2xl border-2 border-emerald-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-xs">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 z-10">
        <span className="font-sans font-black text-xs text-emerald-950 flex items-center gap-1">
          <span>🌲 台大梅峰農場 • 樹木迷宮探險</span>
        </span>
      </div>

      {/* Render Maze Game directly */}
      <div className="bg-white/90 backdrop-blur-xs p-3 rounded-2xl border border-emerald-200/80 my-1 shadow-2xs">
        <MeifengMazeGame onFinish={handleSubGameComplete} />
      </div>

      {/* Action Button */}
      {!hasWon && (
        <button
          onClick={() => {
            setHasWon(true);
            onSuccess();
          }}
          className="w-full py-2.5 mt-2 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white"
        >
          <Sparkles className="w-4 h-4" />
          <span>走完迷宮！一鍵完成通關</span>
        </button>
      )}
    </div>
  );
}

/* =========================================================================
   3. 嵐山小鎮浴缸小木屋遊戲
   ========================================================================= */
export function LanshanTubGame({ onSuccess }: GameProps) {
  const [bubbles, setBubbles] = useState<number>(0);
  const [hasWon, setHasWon] = useState(false);

  const handleAddBubble = () => {
    if (hasWon) return;
    const next = bubbles + 1;
    setBubbles(next);
    if (next >= 6) {
      setHasWon(true);
      onSuccess();
    }
  };

  return (
    <div className="relative w-full h-64 bg-gradient-to-b from-amber-100 via-amber-50 to-orange-100 rounded-2xl border-2 border-amber-900/20 overflow-hidden select-none p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-950 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-amber-900/10 z-10">
        <span className="flex items-center gap-1 font-sans font-black">
          <Bath className="w-3.5 h-3.5 text-sky-600" /> 嵐山小鎮雙人浴缸小木屋
        </span>
        <span>泡湯歡樂度：{bubbles} / 6</span>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center my-2">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-4xl">
            <span>🛁</span>
            <span className="animate-bounce">🐥</span>
            <span>🧼</span>
            {bubbles >= 3 && <span>🍿</span>}
            {bubbles >= 6 && <span>🎬</span>}
          </div>
          <p className="text-xs font-bold text-amber-900 bg-white/90 px-3 py-1 rounded-full border border-amber-200">
            {hasWon
              ? "🎉 樂樂在浴缸玩足一小時，看卡通電影、花園散步超悠閒！"
              : `老闆免費升級小木屋！點擊加入泡泡與鴨鴨 (${bubbles}/6)`}
          </p>
        </div>
      </div>

      {!hasWon && (
        <button
          onClick={handleAddBubble}
          className="w-full py-2.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs bg-amber-600 hover:bg-amber-700 active:scale-98 text-white"
        >
          <Bath className="w-4 h-4" />
          <span>給樂樂的浴室加水花與黃色小鴨 ({bubbles}/6)</span>
        </button>
      )}
    </div>
  );
}

/* =========================================================================
   4. 武嶺牌樓 & 合歡東峰高山症克服遊戲
   ========================================================================= */
export function HehuanEastGame({ onSuccess }: GameProps) {
  const [stepsCount, setStepsCount] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const [restProgress, setRestProgress] = useState(100);

  const handleClimb = () => {
    if (hasWon || isResting) return;
    const next = stepsCount + 20;
    setStepsCount(next);

    if (next >= 100) {
      setHasWon(true);
      onSuccess();
    } else {
      setIsResting(true);
      setRestProgress(0);

      const startTime = Date.now();
      const duration = 500; // 0.5s rest

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(100, (elapsed / duration) * 100);
        setRestProgress(pct);

        if (elapsed >= duration) {
          clearInterval(interval);
          setIsResting(false);
          setRestProgress(100);
        }
      }, 20);
    }
  };

  return (
    <div className="relative w-full h-64 bg-gradient-to-b from-slate-200 via-slate-100 to-stone-200 rounded-2xl border-2 border-slate-700/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-xs">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-900 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-slate-300 z-10">
        <span className="flex items-center gap-1 font-sans font-black">
          <Mountain className="w-3.5 h-3.5 text-slate-700" /> 武嶺雨風交加 • 改走合歡東峰
        </span>
        <span>爬升階梯：{stepsCount} / 100 階</span>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center my-1">
        <div className="text-center space-y-2 w-full">
          <div className="flex items-center justify-center gap-2 text-3xl">
            <span>🌧️</span>
            <span>💨</span>
            <span className="text-4xl animate-pulse">🏔️</span>
            <span>🫁</span>
            <span className={isResting ? "animate-ping" : "animate-bounce"}> Climbing 🧗‍♂️</span>
          </div>

          <p className="text-xs font-bold text-slate-800 bg-white/90 px-3 py-1.5 rounded-xl border border-slate-200">
            {hasWon
              ? "🏆 花費4小時成功登頂合歡東峰！超級滿足！"
              : isResting
              ? "😮💨 停下腳步深呼吸... 高山適應調節中 (休息 0.5 秒)..."
              : stepsCount === 0
              ? "武嶺雨大風大！領隊改走東峰，每20階深呼吸調節高山症..."
              : `深呼吸... 爬升 ${stepsCount} 階，調節高山氣息準備繼續！`}
          </p>

          {/* Rest Progress Bar */}
          {isResting && (
            <div className="w-full max-w-xs mx-auto space-y-1 my-1">
              <div className="flex justify-between text-xs font-mono text-slate-700 font-bold px-1">
                <span>🫁 氧氣充能休息中...</span>
                <span>{((500 - (restProgress / 100) * 500) / 1000).toFixed(1)}s</span>
              </div>
              <div className="w-full bg-slate-300 rounded-full h-2.5 overflow-hidden border border-slate-400/40 shadow-inner">
                <div
                  className="bg-amber-500 h-full transition-all duration-75 ease-linear"
                  style={{ width: `${restProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {!hasWon && (
        <button
          onClick={handleClimb}
          disabled={isResting}
          className={`w-full py-2.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs ${
            isResting
              ? "bg-slate-400 text-white cursor-not-allowed opacity-80"
              : "bg-slate-800 hover:bg-slate-900 active:scale-98 text-white cursor-pointer"
          }`}
        >
          {isResting ? (
            <>
              <Footprints className="w-4 h-4 animate-spin" />
              <span>高山喘息休息中 (0.5秒)...</span>
            </>
          ) : (
            <>
              <Footprints className="w-4 h-4" />
              <span>爬升20階 + 深呼吸一口氣 ({stepsCount}/100)</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

/* =========================================================================
   5. 松雪樓夜遊小遊戲改成兩個女生拿著燈條假裝自己是小火車
   ========================================================================= */
export function SongxuelouMoonGame({ onSuccess }: GameProps) {
  const [trainProgress, setTrainProgress] = useState(0);
  const [isLightOn, setIsLightOn] = useState(true);
  const [hasWon, setHasWon] = useState(false);

  const handleDriveTrain = () => {
    if (hasWon) return;
    const next = trainProgress + 1;
    setTrainProgress(next);
    setIsLightOn((prev) => !prev);

    if (next >= 5) {
      setHasWon(true);
      onSuccess();
    }
  };

  return (
    <div className="relative w-full h-64 bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-900 rounded-2xl border-2 border-amber-500/30 overflow-hidden select-none p-4 flex flex-col justify-between text-white shadow-xl">
      {/* Night Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold bg-black/60 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/10 z-10">
        <span className="flex items-center gap-1.5 font-sans font-black text-amber-300">
          <Train className="w-3.5 h-3.5 text-amber-400" />
          <span>松雪樓 20:30 高山螢光小火車</span>
        </span>
        <span className="text-amber-200">巡航進度：{trainProgress} / 5</span>
      </div>

      {/* High Mountain Night Trail Canvas */}
      <div className="relative flex-1 flex flex-col items-center justify-center my-2">
        <div className="text-center space-y-3">
          {/* Animated Night Train Girls & Glow Light Strips */}
          <div className="flex items-center justify-center gap-2 text-3xl">
            <span className="text-amber-300 text-2xl animate-pulse">🌕</span>
            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full border-2 transition-all duration-300 ${
                isLightOn
                  ? "bg-amber-400/30 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.6)] scale-105"
                  : "bg-indigo-900/50 border-indigo-400/40"
              }`}
            >
              <span className="text-2xl animate-bounce">👩🏻‍🤝‍👩🏼</span>
              <span className="text-xl">💡</span>
              <span className="text-2xl animate-pulse">✨</span>
              <span className="text-xl">🚂</span>
            </div>
            <span className="text-sky-300 text-2xl animate-spin">⭐</span>
          </div>

          <p className="text-xs font-bold text-amber-100 bg-black/70 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-amber-400/30 max-w-xs mx-auto">
            {hasWon
              ? "🎉 嘟嘟~ 鏘鏘~ 兩位女生手持螢光燈條化身高山夜間小火車！漆黑步道充滿歡笑聲！"
              : trainProgress === 0
              ? "點擊燈條按鈕，讓兩位女生揮舞螢光燈條，假裝自己是高山小火車開動！"
              : `嘟嘟~ 鏘鏘~ 高山夜間小火車前進中 (${trainProgress}/5)！漆黑山徑超熱鬧！`}
          </p>
        </div>
      </div>

      {!hasWon && (
        <button
          onClick={handleDriveTrain}
          className="w-full py-2.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 active:scale-98 text-white"
        >
          <Zap className="w-4 h-4 text-amber-300" />
          <span>揮舞螢光燈條 • 小火車發車囉！ ({trainProgress}/5)</span>
        </button>
      )}
    </div>
  );
}

/* =========================================================================
   6. 合歡尖峰攻頂遊戲 (左右手輪流攀登)
   ========================================================================= */
export function HehuanJianfengGame({ onSuccess }: GameProps) {
  const [progress, setProgress] = useState(0); // 0 to 6
  const [nextHand, setNextHand] = useState<"left" | "right">("left");
  const [hasWon, setHasWon] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("請交替點擊「左手 🖐️」與「右手 🤚」抓緊岩壁向上攀登！");

  const handleHandClick = (hand: "left" | "right") => {
    if (hasWon) return;

    if (hand === nextHand) {
      const nextProgress = progress + 1;
      setProgress(nextProgress);

      if (nextProgress >= 6) {
        setHasWon(true);
        setFeedbackMsg("🎉 成功交替左右手攻頂合歡尖峰！看見迎面而來的浩瀚日出！");
        onSuccess();
      } else {
        const nextTarget = hand === "left" ? "right" : "left";
        setNextHand(nextTarget);
        setFeedbackMsg(
          hand === "left"
            ? "✨ 左手抓緊岩壁！快點擊「右手 🤚」！"
            : "✨ 右手拉住繩索！快點擊「左手 🖐️」！"
        );
      }
    } else {
      setFeedbackMsg(
        hand === "left"
          ? "⚠️ 錯啦！現在應該用「右手 🤚」抓岩壁喔！"
          : "⚠️ 錯啦！現在應該用「左手 🖐️」抓岩壁喔！"
      );
    }
  };

  return (
    <div className="relative w-full h-72 bg-gradient-to-b from-orange-200 via-amber-100 to-stone-200 rounded-2xl border-2 border-orange-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-xs">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-orange-950 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-orange-800/10 z-10">
        <span className="font-sans font-black">🌅 04:30 集合攻頂合歡尖峰</span>
        <span>攀登高度：{progress} / 6 步</span>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center my-1">
        <div className="text-center space-y-2 w-full">
          <p className="text-xs font-bold text-orange-950 bg-white/95 px-3 py-1.5 rounded-xl border border-orange-200 shadow-2xs">
            {feedbackMsg}
          </p>

          {/* Left and Right Hand Control Buttons */}
          <div className="flex gap-4 items-center justify-center my-1">
            <button
              onClick={() => handleHandClick("left")}
              disabled={hasWon}
              className={`flex-1 max-w-[130px] py-2.5 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer font-bold ${
                hasWon
                  ? "bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed"
                  : nextHand === "left"
                  ? "bg-orange-500 hover:bg-orange-600 text-white border-2 border-orange-600 shadow-md scale-105 animate-pulse"
                  : "bg-white hover:bg-orange-50 text-slate-700 border border-orange-200 shadow-xs active:scale-95 opacity-80"
              }`}
            >
              <span className="text-3xl">🖐️</span>
              <span className="text-xs">左手抓壁</span>
              {nextHand === "left" && !hasWon && (
                <span className="text-xs bg-orange-950 text-orange-100 px-1.5 py-0.5 rounded-full font-mono">
                  下一步👈
                </span>
              )}
            </button>

            <button
              onClick={() => handleHandClick("right")}
              disabled={hasWon}
              className={`flex-1 max-w-[130px] py-2.5 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer font-bold ${
                hasWon
                  ? "bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed"
                  : nextHand === "right"
                  ? "bg-orange-500 hover:bg-orange-600 text-white border-2 border-orange-600 shadow-md scale-105 animate-pulse"
                  : "bg-white hover:bg-orange-50 text-slate-700 border border-orange-200 shadow-xs active:scale-95 opacity-80"
              }`}
            >
              <span className="text-3xl">🤚</span>
              <span className="text-xs">右手抓壁</span>
              {nextHand === "right" && !hasWon && (
                <span className="text-xs bg-orange-950 text-orange-100 px-1.5 py-0.5 rounded-full font-mono">
                  👉下一步
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="w-full">
        {!hasWon && (
          <div className="w-full bg-orange-900/10 rounded-full h-2 overflow-hidden border border-orange-200">
            <div
              className="bg-orange-500 h-full transition-all duration-300"
              style={{ width: `${(progress / 6) * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   7. 彰化百果山彩虹滑梯 7條軌道暢玩遊戲
   ========================================================================= */
export function BaiguoshanSlideGame({ onSuccess }: GameProps) {
  const [visitedLanes, setVisitedLanes] = useState<string[]>([]);
  const [lastSelectedLane, setLastSelectedLane] = useState<string | null>(null);
  const [hasWon, setHasWon] = useState(false);

  const LANES = [
    { id: "red", label: "紅軌", color: "bg-red-500 hover:bg-red-600 text-white border-red-600 shadow-red-200" },
    { id: "orange", label: "橙軌", color: "bg-orange-500 hover:bg-orange-600 text-white border-orange-600 shadow-orange-200" },
    { id: "yellow", label: "黃軌", color: "bg-amber-400 hover:bg-amber-500 text-slate-900 border-amber-500 shadow-amber-200" },
    { id: "green", label: "綠軌", color: "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-emerald-200" },
    { id: "blue", label: "藍軌", color: "bg-sky-500 hover:bg-sky-600 text-white border-sky-600 shadow-sky-200" },
    { id: "indigo", label: "靛軌", color: "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700 shadow-indigo-200" },
    { id: "purple", label: "紫軌", color: "bg-purple-600 hover:bg-purple-700 text-white border-purple-700 shadow-purple-200" },
  ];

  const handleChooseLane = (laneId: string, laneLabel: string) => {
    if (hasWon) return;

    setLastSelectedLane(laneLabel);
    let updated = visitedLanes;
    if (!visitedLanes.includes(laneId)) {
      updated = [...visitedLanes, laneId];
      setVisitedLanes(updated);
    }

    if (updated.length >= 7) {
      setHasWon(true);
      onSuccess();
    }
  };

  return (
    <div className="relative w-full h-80 bg-gradient-to-b from-purple-200 via-pink-100 to-lime-100 rounded-2xl border-2 border-purple-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-xs">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-purple-950 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-purple-800/10 z-10">
        <span className="font-sans font-black">🦖 彰化百果山樂園 • 7軌彩虹滑梯</span>
        <span>已體驗軌道：{visitedLanes.length} / 7 條</span>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center my-1 space-y-2">
        <p className="text-xs font-bold text-purple-950 bg-white/95 px-3 py-1.5 rounded-xl border border-purple-200 text-center shadow-2xs">
          {hasWon
            ? "🎉 太棒了！樂樂體驗完了全部 7 條彩虹滑梯！爸爸滑了好多次腿超酸！"
            : lastSelectedLane
            ? `咻~~ 樂樂從「${lastSelectedLane}」衝下來了！請選擇下一條標示「未體驗」的軌道！`
            : "請依次點擊下方 7 條不同顏色的彩虹軌道，收集全部 7 種滑道體驗！"}
        </p>

        {/* 7 Vertical Rainbow Slide Lanes */}
        <div className="w-full grid grid-cols-7 gap-1 h-36 p-1.5 bg-white/70 backdrop-blur-xs rounded-2xl border border-purple-300 shadow-inner">
          {LANES.map((lane) => {
            const isVisited = visitedLanes.includes(lane.id);
            const isCurrent = lastSelectedLane === lane.label;

            return (
              <button
                key={lane.id}
                onClick={() => handleChooseLane(lane.id, lane.label)}
                disabled={hasWon}
                className={`relative flex flex-col items-center justify-between py-1.5 rounded-xl transition-all cursor-pointer font-extrabold border shadow-xs ${
                  lane.color
                } ${
                  isCurrent
                    ? "scale-105 border-2 border-white ring-2 ring-purple-500 z-10"
                    : "active:scale-95 hover:opacity-90"
                }`}
              >
                {/* Status Badge */}
                <span
                  className={`text-[10px] font-bold px-1 rounded-full leading-tight ${
                    isVisited
                      ? "bg-emerald-950 text-emerald-200"
                      : "bg-white/30 text-white"
                  }`}
                >
                  {isVisited ? "✓已溜" : "待體驗"}
                </span>

                <span className="text-xs font-mono leading-none my-0.5">{lane.label}</span>

                <div className="flex-1 flex items-center justify-center">
                  {isCurrent ? (
                    <span className="animate-bounce text-xl">👦🏻</span>
                  ) : isVisited ? (
                    <span className="text-xs opacity-90">✨</span>
                  ) : (
                    <span className="text-xs opacity-60">🛷</span>
                  )}
                </div>

                <span className="text-[10px] opacity-90">
                  {isVisited ? "完成" : "滑~"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full">
        {!hasWon && (
          <div className="w-full bg-purple-900/10 rounded-full h-2 overflow-hidden border border-purple-200">
            <div
              className="bg-purple-600 h-full transition-all duration-300"
              style={{ width: `${(visitedLanes.length / 7) * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
