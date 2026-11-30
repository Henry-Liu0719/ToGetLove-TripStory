import React, { useState, useEffect, useRef } from "react";

interface GameProps {
  onSuccess?: () => void;
}

// -------------------------------------------------------------
// 1. ButterflyGame (女乃山步道)
// -------------------------------------------------------------
interface Butterfly {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  vx: number;
  vy: number;
}

export function ButterflyGame({ onSuccess }: GameProps) {
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);
  const [leleState, setLeleState] = useState<"sleeping" | "awake">("sleeping");
  const [count, setCount] = useState(0);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number; particles: { id: number; tx: number; ty: number; rot: number; emoji: string }[] }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const spawnButterfly = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const countToSpawn = 3;
    const newFlies: Butterfly[] = [];

    for (let i = 0; i < countToSpawn; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 2;
      newFlies.push({
        id: Date.now() + Math.random() + i,
        x,
        y,
        rotation: Math.random() * 360,
        scale: 0.6 + Math.random() * 0.8,
        vx: Math.cos(angle) * speed,
        vy: -Math.abs(Math.sin(angle) * speed) - 1, // flutter upwards
      });
    }

    setButterflies((prev) => [...prev, ...newFlies]);
    
    // Spawn satisfying popping particles right at click location
    const clickId = Date.now() + Math.random();
    const particleCount = 6;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
      const angle = (i * (360 / particleCount) + Math.random() * 30) * (Math.PI / 180);
      const dist = 30 + Math.random() * 45;
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 25, // lift slightly
        rot: -60 + Math.random() * 120,
        emoji: ["🦋", "✨", "🌸", "🦋"][Math.floor(Math.random() * 4)],
      };
    });

    setClicks((prev) => [...prev, { id: clickId, x, y, particles }]);
    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== clickId));
    }, 1000);

    const nextCount = count + 1;
    setCount(nextCount);
    if (nextCount >= 12 && leleState === "sleeping" && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      setLeleState("awake");
      if (onSuccess) onSuccess();
    }
  };

  // Physics animation loop
  useEffect(() => {
    let active = true;
    const update = () => {
      if (!active) return;
      setButterflies((prev) =>
        prev
          .map((b) => ({
            ...b,
            x: b.x + b.vx + (Math.sin(Date.now() / 150) * 0.8),
            y: b.y + b.vy,
            rotation: b.rotation + (b.vx > 0 ? 1 : -1) * 2,
          }))
          .filter((b) => b.y > -50 && b.x > -50 && b.x < 500)
      );
      requestAnimationFrame(update);
    };
    const animId = requestAnimationFrame(update);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onClick={(e) => spawnButterfly(e.clientX, e.clientY)}
      className="relative w-full h-64 bg-gradient-to-b from-emerald-100 to-green-50 rounded-2xl border-2 border-green-800/20 overflow-hidden cursor-crosshair select-none flex flex-col justify-between p-4"
      id="butterfly-canvas-container"
    >
      <style>{`
        @keyframes butterfly-pop {
          0% { transform: translate(-50%, -50%) scale(0.3) rotate(0deg); opacity: 1; }
          60% { opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(1.1) rotate(var(--rot)); opacity: 0; }
        }
      `}</style>

      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-green-300/20 via-transparent to-transparent pointer-events-none" />

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-xs bg-emerald-800 text-white px-2 py-1 rounded-md font-bold">
          🦋 紫斑蝶數量: {count} 隻
        </span>
        <span className="text-xs text-green-800/80 font-mono">
          {leleState === "sleeping" ? "💤 點擊畫面喚醒熟睡的樂樂！" : "✨ 樂樂醒來了！一臉驚喜地看著紫斑蝶！"}
        </span>
      </div>

      {/* Forest Background Shadows */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-emerald-900/10 rounded-b-xl flex items-end justify-between px-8 pointer-events-none">
        <span className="text-4xl opacity-40">🌲</span>
        <span className="text-4xl opacity-30">🌳</span>
        <span className="text-4xl opacity-40">🌲</span>
      </div>

      {/* Lele and Dad Car Character */}
      <div className="z-10 self-center flex flex-col items-center select-none pointer-events-none mt-4 transition-all duration-500">
        <div className="relative">
          {leleState === "sleeping" ? (
            <div className="flex flex-col items-center">
              <span className="text-4xl animate-bounce">🚗💤</span>
              <span className="text-xs bg-amber-100 border border-amber-300 rounded px-1.5 text-amber-900/70 mt-1 font-mono">
                樂樂正在後座熟睡中...
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center animate-[pulse_2s_infinite]">
              <span className="text-5xl">🤩🦋🚗</span>
              <span className="text-xs bg-orange-100 border border-orange-300 rounded px-1.5 text-orange-900 font-bold mt-1">
                樂樂醒了！「哇！好多漂亮的蝴蝶！」
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Butterflies Particles rendering */}
      {butterflies.map((b) => (
        <div
          key={b.id}
          className="absolute pointer-events-none transition-transform"
          style={{
            left: 0,
            top: 0,
            transform: `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.rotation}deg) scale(${b.scale})`,
            fontSize: "24px",
          }}
        >
          🦋
        </div>
      ))}

      {/* Tap ripples and butterfly splash at clicking spot */}
      {clicks.map((c) => (
        <div
          key={c.id}
          className="absolute pointer-events-none select-none z-30"
          style={{ left: c.x, top: c.y }}
        >
          {/* Glowing Ripple Ring */}
          <div className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-emerald-400 bg-emerald-200/20 animate-ping" style={{ animationDuration: "0.8s" }} />
          
          {/* Sparkling Butterfly Particles */}
          {c.particles.map((p) => (
            <div
              key={p.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-lg pointer-events-none select-none"
              style={{
                "--tx": `${p.tx}px`,
                "--ty": `${p.ty}px`,
                "--rot": `${p.rot}deg`,
                animation: "butterfly-pop 0.9s cubic-bezier(0.1, 0.8, 0.3, 1) forwards",
              } as React.CSSProperties}
            >
              {p.emoji}
            </div>
          ))}
        </div>
      ))}

      {/* Progress Footer */}
      <div className="z-10 w-full bg-white/60 backdrop-blur-xs py-1 rounded-lg text-center text-[10px] text-green-900 font-medium">
        {count < 12 ? `再召喚 ${12 - count} 隻蝴蝶來叫醒樂樂` : "🎉 完成！清晨的溫馨紫斑蝶回憶解鎖！"}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. BeachGame (華源海灣)
// -------------------------------------------------------------
interface Footprint {
  id: number;
  x: number;
  y: number;
}

export function BeachGame({ onSuccess }: GameProps) {
  const [temp, setTemp] = useState(42);
  const [footprints, setFootprints] = useState<Footprint[]>([]);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleBeachClick = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Check if clicked sand vs ocean (ocean is at the top/left, sand is bottom/right)
    const isWater = y < 110;

    let nextTemp = temp;
    if (isWater) {
      nextTemp = Math.max(26, temp - 3);
    } else {
      // Add footprint
      setFootprints((prev) => [...prev.slice(-8), { id: Date.now(), x, y }]);
      nextTemp = Math.max(26, temp - 1);
    }

    setTemp(nextTemp);

    if (nextTemp <= 26 && temp > 26 && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={(e) => handleBeachClick(e.clientX, e.clientY)}
      className="relative w-full h-64 bg-amber-100 rounded-2xl border-2 border-amber-800/20 overflow-hidden cursor-pointer select-none flex flex-col justify-between p-4"
      id="beach-game-container"
    >
      {/* Ocean Waters (Top part) */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-cyan-400 to-cyan-200/40 border-b border-cyan-100/50 flex flex-col justify-start p-2 pointer-events-none">
        <div className="text-[10px] text-cyan-900 font-bold bg-white/60 self-start px-1.5 py-0.5 rounded shadow-xs">
          🌊 冰涼太平洋海水 (點擊潑水)
        </div>
        {/* Animated ocean waves */}
        <div className="w-full h-2 bg-white/20 absolute bottom-0 animate-pulse" />
      </div>

      {/* Footprints rendering */}
      {footprints.map((f) => (
        <div
          key={f.id}
          className="absolute pointer-events-none text-xl opacity-60 animate-fade-in text-amber-900/40"
          style={{ left: f.x - 8, top: f.y - 8, transform: "rotate(-10deg)" }}
        >
          👣
        </div>
      ))}

      {/* Temperature status indicator */}
      <div className="z-10 flex justify-between items-center w-full">
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold bg-amber-800 text-white px-2 py-0.5 rounded">
            ☀️ 陽光強烈
          </span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded text-white ${temp > 35 ? "bg-red-500 animate-pulse" : "bg-teal-600"}`}>
            沙灘溫度: {temp}°C
          </span>
        </div>
        <span className="text-[10px] text-amber-900/80 font-mono">
          {temp > 35 ? "🔥 燙腳！快帶樂樂去碰碰海水！" : "🌊 溫度適宜！踩沙灘玩水好消暑！"}
        </span>
      </div>

      {/* Dad holding Lele in the middle */}
      <div className="z-10 self-center flex flex-col items-center pointer-events-none mt-12">
        <div className="text-4xl animate-bounce">🧔🧒🌊</div>
        <span className="text-[10px] bg-white/90 border border-amber-300 rounded px-1.5 py-0.5 text-amber-900 font-medium mt-1">
          {temp > 35 ? "「好燙好燙！爸爸抱著我走！」" : "「海水好涼呀！踩踩沙灘玩玩水！」"}
        </span>
      </div>

      {/* Gauge and instruction footer */}
      <div className="z-10 w-full space-y-1">
        <div className="w-full bg-amber-200 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-cyan-500 h-full transition-all duration-300"
            style={{ width: `${((42 - temp) / 16) * 100}%` }}
          />
        </div>
        <div className="bg-white/60 backdrop-blur-xs py-1 rounded-lg text-center text-[10px] text-amber-950 font-medium">
          {temp > 26 ? `點擊海水或沙灘降溫（剩餘 ${temp - 26}°C）` : "🎉 成功！華源海灣冰涼足跡回憶解鎖！"}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. ExhibitionGame (藍蜻蜓速食 / 熱氣球特展)
// -------------------------------------------------------------
export function ExhibitionGame({ onSuccess }: GameProps) {
  const [chickenEaten, setChickenEaten] = useState(0);
  const [timeState, setTimeState] = useState(1245); // Representing 12:45 to 13:15
  const [queueState, setQueueState] = useState<"queuing" | "success" | "done">("queuing");
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);

  const eatChicken = () => {
    if (queueState !== "queuing") return;

    const nextEaten = chickenEaten + 1;
    setChickenEaten(nextEaten);

    const nextTime = timeState + 5;
    if (nextTime >= 1315) {
      setTimeState(1315);
      setQueueState("success");
      if (onSuccess && !hasReportedSuccess) {
        setHasReportedSuccess(true);
        setTimeout(() => onSuccess(), 2000);
      }
    } else {
      setTimeState(nextTime);
    }
  };

  const getFormattedTime = (t: number) => {
    const hrs = Math.floor(t / 100);
    const mins = t % 100;
    return `${hrs}:${mins < 10 ? "0" + mins : mins}`;
  };

  return (
    <div className="relative w-full h-64 bg-amber-50 rounded-2xl border-2 border-yellow-800/20 overflow-hidden select-none flex flex-col justify-between p-4" id="chicken-game-container">
      {/* Header */}
      <div className="flex justify-between items-center w-full z-10">
        <span className="text-xs bg-yellow-600 text-white px-2 py-0.5 rounded font-bold">
          🕰️ 當前時間: {getFormattedTime(timeState)}
        </span>
        <span className="text-xs text-amber-900 font-bold font-mono">
          🍗 藍蜻蜓炸雞吃到第 {chickenEaten} 塊
        </span>
      </div>

      {/* Main Queue Screen */}
      <div className="flex flex-col items-center justify-center flex-1 z-10">
        {queueState === "queuing" ? (
          <div className="flex flex-col items-center space-y-2">
            <span className="text-4xl animate-pulse">🚶‍♂️🚶‍♀️🚶‍♀️🍗🏢</span>
            <p className="text-xs text-amber-900 font-bold text-center">
              「熱氣球特展 13:15 即將截止現場候補！」<br />
              <span className="text-[10px] text-amber-800 font-normal">
                排隊好長喔，一邊排隊一邊把外帶的藍蜻蜓炸雞吃完吧！
              </span>
            </p>

            <button
              onClick={eatChicken}
              className="mt-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-xs font-bold py-1.5 px-4 rounded-full shadow-md border-b-4 border-orange-700 transition-all flex items-center gap-1.5 cursor-pointer"
              id="btn-eat-chicken"
            >
              <span>🍗 咬一口藍蜻蜓炸雞</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2 text-center animate-bounce">
            <span className="text-5xl">🎈🤩🎉👏</span>
            <p className="text-sm text-green-800 font-bold">
              「13:15 候補截止！現場 10 名候補全數錄取！」
            </p>
            <p className="text-xs text-green-700 bg-green-100 border border-green-300 rounded px-2 py-1">
              哇！運氣太好了！大家在展館門口開心地熱烈歡呼！
            </p>
          </div>
        )}
      </div>

      {/* Progress Footer */}
      <div className="z-10 w-full space-y-1">
        <div className="w-full bg-amber-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-yellow-500 h-full transition-all duration-300"
            style={{ width: `${((timeState - 1245) / 70) * 100}%` }}
          />
        </div>
        <div className="bg-white/60 backdrop-blur-xs py-1 rounded-lg text-center text-[10px] text-amber-950 font-medium">
          {queueState === "queuing" ? "點擊按鈕排隊吃炸雞，倒數 13:15 截止候補" : "🎉 成功！驚險又幸運的候補回憶解鎖！"}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. BeetleGame (金樽陸連島 / 獨角仙搶救)
// -------------------------------------------------------------
interface Ant {
  id: number;
  x: number;
  y: number;
  angle: number;
}

export function BeetleGame({ onSuccess }: GameProps) {
  const [ants, setAnts] = useState<Ant[]>([]);
  const [waterFlashes, setWaterFlashes] = useState<{ id: number; x: number; y: number }[]>([]);
  const [clearedCount, setClearedCount] = useState(0);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize ants
  useEffect(() => {
    const list: Ant[] = [];
    for (let i = 0; i < 15; i++) {
      list.push({
        id: i,
        x: 40 + Math.random() * 260,
        y: 40 + Math.random() * 140,
        angle: Math.random() * 360,
      });
    }
    setAnts(list);
  }, []);

  // Use effect to check for victory safely without nesting in state updater
  useEffect(() => {
    if (ants.length === 0 && clearedCount >= 15 && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      if (onSuccess) onSuccess();
    }
  }, [ants.length, clearedCount, hasReportedSuccess, onSuccess]);

  const handleWashBox = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Get client position for mouse vs touch
    let clientX = 0;
    let clientY = 0;
    if ("touches" in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Add water ripple
    const id = Date.now() + Math.random();
    setWaterFlashes((prev) => [...prev.slice(-10), { id, x, y }]);

    // Remove water ripple after animation
    setTimeout(() => {
      setWaterFlashes((prev) => prev.filter((w) => w.id !== id));
    }, 500);

    // Filter out ants close to click point (within 35px radius)
    let hitCount = 0;
    setAnts((prevAnts) => {
      return prevAnts.filter((ant) => {
        const dist = Math.hypot(ant.x - x, ant.y - y);
        const isHit = dist < 38;
        if (isHit) {
          hitCount++;
        }
        return !isHit;
      });
    });

    if (hitCount > 0) {
      setClearedCount((c) => c + hitCount);
    }
  };

  // Move ants slightly to look alive
  useEffect(() => {
    const interval = setInterval(() => {
      setAnts((prev) =>
        prev.map((ant) => {
          const dx = Math.cos((ant.angle * Math.PI) / 180) * 1.5;
          const dy = Math.sin((ant.angle * Math.PI) / 180) * 1.5;
          let nx = ant.x + dx;
          let ny = ant.y + dy;
          let nAngle = ant.angle;

          // Boundary bounce
          if (nx < 20 || nx > 310) nAngle = 180 - nAngle;
          if (ny < 20 || ny > 190) nAngle = -nAngle;

          return {
            ...ant,
            x: Math.max(15, Math.min(315, nx)),
            y: Math.max(15, Math.min(195, ny)),
            angle: nAngle,
          };
        })
      );
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        if (e.buttons === 1) handleWashBox(e);
      }}
      onMouseDown={handleWashBox}
      onTouchMove={handleWashBox}
      className="relative w-full h-64 bg-stone-100 rounded-2xl border-2 border-red-800/20 overflow-hidden cursor-crosshair select-none flex flex-col justify-between p-4"
      id="beetle-game-container"
    >
      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded font-bold">
          🚨 螞蟻入侵獨角仙飼養盒！
        </span>
        <span className="text-xs text-stone-800 font-bold font-mono">
          剩餘螞蟻: {ants.length} 隻
        </span>
      </div>

      {/* Breeding cage border rendering */}
      <div className="absolute inset-x-8 top-12 bottom-12 border-4 border-stone-400 bg-white/70 rounded-xl shadow-inner flex items-center justify-center pointer-events-none">
        {/* Giant Rhinoceros Beetle inside */}
        <div className="text-5xl select-none text-center">
          🪲
          <p className="text-[10px] text-stone-900 font-bold font-sans mt-1">
            {ants.length > 0 ? "😭 救命！好多螞蟻爬上來了！" : "😎 沖乾淨了！獨角仙沒事了！"}
          </p>
        </div>
      </div>

      {/* Ants rendering */}
      {ants.map((ant) => (
        <div
          key={ant.id}
          className="absolute pointer-events-none text-xs transition-all select-none"
          style={{
            left: ant.x,
            top: ant.y,
            transform: `rotate(${ant.angle}deg)`,
          }}
        >
          🐜
        </div>
      ))}

      {/* Water Spray Effects rendering */}
      {waterFlashes.map((w) => (
        <div
          key={w.id}
          className="absolute rounded-full border border-blue-400 bg-cyan-200/50 -translate-x-1/2 -translate-y-1/2 animate-ping"
          style={{
            left: w.x,
            top: w.y,
            width: "50px",
            height: "50px",
          }}
        />
      ))}

      {/* Progress Footer */}
      <div className="z-10 w-full bg-white/80 backdrop-blur-xs py-1 rounded-lg text-center text-[10px] text-stone-950 font-medium pointer-events-none">
        {ants.length > 0 ? "在畫面上按住並滑動「噴灑清水」洗掉螞蟻救出獨角仙！" : "🎉 獨角仙大救援成功！感恩大家細心照顧！"}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 5. XiaoyeliuGame (小野柳夜觀)
// -------------------------------------------------------------
interface Crab {
  id: number;
  x: number;
  y: number;
  name: string;
  found: boolean;
}

export function XiaoyeliuGame({ onSuccess }: GameProps) {
  const [crabs, setCrabs] = useState<Crab[]>([
    { id: 1, x: 80, y: 120, name: "短掌寄居蟹 🐚", found: false },
    { id: 2, x: 280, y: 140, name: "凹足寄居蟹 🐚", found: false },
    { id: 3, x: 190, y: 90, name: "藍光潮間蟹 🦀", found: false },
    { id: 4, x: 140, y: 180, name: "綠光寄居蟹 🐚", found: false },
  ]);
  const [flashlightPos, setFlashlightPos] = useState({ x: -200, y: -200 });
  const [factText, setFactText] = useState("移動手電筒照亮岩礁區，找出躲藏在黑暗中的寄居蟹與小動物！");
  const [isHovering, setIsHovering] = useState(false);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Safely watch victory condition
  useEffect(() => {
    const allFound = crabs.every((c) => c.found);
    if (allFound && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      if (onSuccess) onSuccess();
    }
  }, [crabs, hasReportedSuccess, onSuccess]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setFlashlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsHovering(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || e.touches.length === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    setFlashlightPos({
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
    });
    setIsHovering(true);
  };

  const clickCrab = (crabId: number, name: string) => {
    setCrabs((prev) =>
      prev.map((c) => {
        if (c.id === crabId) {
          if (!c.found) {
            setFactText(`🎉 發現了！「${name}」正背著美麗的螺殼在海邊散步呢！`);
          }
          return { ...c, found: true };
        }
        return c;
      })
    );
  };

  const foundCount = crabs.filter((c) => c.found).length;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-full h-64 bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden cursor-none select-none flex flex-col justify-between p-4"
      id="flashlight-game-container"
    >
      {/* Night Sky Background elements */}
      <div className="absolute inset-0 bg-[#0d1527] pointer-events-none" />

      {/* Rocky ocean shore contours background (always visible in shadow) */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[#0b0c10]/80 rounded-b-xl flex justify-between items-end px-12 pointer-events-none">
        <span className="text-4xl opacity-10">🪨</span>
        <span className="text-5xl opacity-10">🪨</span>
        <span className="text-4xl opacity-10">🐚</span>
      </div>

      {/* Black masking overlay (radial gradient focused on cursor) */}
      {isHovering && (
        <div
          className="absolute inset-0 pointer-events-none transition-all"
          style={{
            background: `radial-gradient(circle 60px at ${flashlightPos.x}px ${flashlightPos.y}px, transparent 100%, rgba(3, 7, 18, 0.94) 100%)`,
          }}
        />
      )}
      {!isHovering && (
        <div className="absolute inset-0 bg-slate-950/95 pointer-events-none flex items-center justify-center text-xs text-slate-500 font-mono">
          🔦 手電筒處於暗處（移動滑鼠或觸控以照亮）
        </div>
      )}

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-xs bg-indigo-900 text-white px-2 py-0.5 rounded font-bold">
          🔦 觀察日記: 尋找寄居蟹
        </span>
        <span className="text-xs text-indigo-300 font-bold font-mono">
          已尋獲: {foundCount} / 4 隻
        </span>
      </div>

      {/* Crab Nodes inside flashlight area */}
      {crabs.map((c) => {
        // Calculate distance to flashlight to check if visible
        const dist = Math.hypot(c.x - flashlightPos.x, c.y - flashlightPos.y);
        const isLighted = dist < 70 && isHovering;

        return (
          <div
            key={c.id}
            onClick={() => clickCrab(c.id, c.name)}
            className={`absolute cursor-pointer transition-all duration-300 ${
              isLighted ? "opacity-100 scale-110" : "opacity-0 pointer-events-none scale-90"
            }`}
            style={{ left: c.x, top: c.y }}
          >
            {c.found ? (
              <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(251,191,36,1)]">⭐</span>
            ) : (
              <span className="text-3xl hover:scale-125 filter drop-shadow-[0_0_5px_rgba(255,255,255,0.7)]">🐚</span>
            )}
          </div>
        );
      })}

      {/* Hand Drawn Flashlight Beam Decorator (centered on cursor) */}
      {isHovering && (
        <div
          className="absolute w-6 h-6 rounded-full border border-yellow-300/60 pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{ left: flashlightPos.x, top: flashlightPos.y }}
        >
          <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping" />
        </div>
      )}

      {/* Instruction/Observation text */}
      <div className="z-10 w-full bg-slate-900/90 border border-indigo-500/30 text-indigo-200 py-1.5 px-3 rounded-lg text-center text-[10px] leading-relaxed font-sans">
        {factText}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 6. CampsiteGame (山海楝露營區)
// -------------------------------------------------------------
export function CampsiteGame({ onSuccess }: GameProps) {
  const [placedItems, setPlacedItems] = useState<string[]>([]);
  const [campfireLit, setCampfireLit] = useState(false);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);

  const itemsToPlace = [
    { id: "table", name: "營本部餐桌 🪑", emoji: "🪑" },
    { id: "canopy", name: "防風天幕 ⛺", emoji: "⛺" },
    { id: "tent", name: "搭好帳篷 🏕️", emoji: "🏕️" },
  ];

  const handlePlace = (id: string) => {
    if (placedItems.includes(id)) return;
    setPlacedItems((prev) => {
      const next = [...prev, id];
      if (next.length === itemsToPlace.length) {
        // Automatically give a small delay before allowing fire lighting
      }
      return next;
    });
  };

  const handleLightFire = () => {
    if (placedItems.length < itemsToPlace.length) return;
    setCampfireLit(true);
    if (onSuccess && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      setTimeout(() => onSuccess(), 2000);
    }
  };

  const isComplete = placedItems.length === itemsToPlace.length && campfireLit;

  return (
    <div className="relative w-full h-64 bg-slate-900 rounded-2xl border-2 border-slate-800 overflow-hidden select-none flex flex-col justify-between p-4 text-white" id="campsite-game-container">
      {/* Starry sky twinkling background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950 via-slate-900 to-black pointer-events-none" />
      
      {/* Star sparkles */}
      <div className="absolute top-6 left-12 w-1 h-1 bg-white rounded-full animate-ping" />
      <div className="absolute top-12 right-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      <div className="absolute top-24 left-1/3 w-1 h-1 bg-yellow-100 rounded-full animate-pulse" />
      <div className="absolute top-8 right-1/3 w-1 h-1 bg-white rounded-full animate-ping" />

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-xs bg-slate-800 border border-slate-700 text-white px-2 py-0.5 rounded font-bold">
          🌌 山海楝夜空星繁
        </span>
        <span className="text-xs text-yellow-300 font-bold font-mono">
          星空營地進度: {placedItems.length} / 3
        </span>
      </div>

      {/* Campsite Layout rendering */}
      <div className="flex-1 relative flex items-center justify-center z-10 w-full">
        {/* Table representation */}
        {placedItems.includes("table") && (
          <div className="absolute bottom-4 left-6 text-3xl animate-bounce">
            🪑
            <span className="block text-[8px] bg-black/60 text-stone-200 px-1 rounded text-center">宵夜桌</span>
          </div>
        )}

        {/* Canopy representation */}
        {placedItems.includes("canopy") && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-5xl animate-[pulse_2s_infinite]">
            ⛺
            <span className="block text-[8px] bg-black/60 text-stone-200 px-1 rounded text-center">天幕</span>
          </div>
        )}

        {/* Tent representation */}
        {placedItems.includes("tent") && (
          <div className="absolute bottom-4 right-6 text-4xl animate-bounce">
            🏕️
            <span className="block text-[8px] bg-black/60 text-stone-200 px-1 rounded text-center">帳篷</span>
          </div>
        )}

        {/* Campfire representation */}
        {campfireLit && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 ml-10 text-3xl animate-[bounce_1.5s_infinite]">
            🔥
          </div>
        )}

        {placedItems.length === 0 && (
          <p className="text-center text-xs text-slate-400 max-w-[200px] leading-relaxed">
            營地空蕩蕩的，在星空下動手安置裝備吧！
          </p>
        )}
      </div>

      {/* Button controls */}
      <div className="z-10 flex flex-wrap gap-2 justify-center w-full">
        {itemsToPlace.map((item) => {
          const isPlaced = placedItems.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handlePlace(item.id)}
              disabled={isPlaced}
              className={`text-[10px] font-bold py-1 px-2.5 rounded transition-all cursor-pointer ${
                isPlaced
                  ? "bg-slate-800 text-slate-500 line-through border border-transparent"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400 active:scale-95"
              }`}
            >
              安置 {item.name}
            </button>
          );
        })}

        {placedItems.length === itemsToPlace.length && !campfireLit && (
          <button
            onClick={handleLightFire}
            className="text-[10px] font-bold py-1 px-4 bg-orange-500 hover:bg-orange-600 border border-orange-400 rounded text-white active:scale-95 animate-pulse cursor-pointer"
            id="btn-light-campfire"
          >
            🔥 點燃溫暖營火
          </button>
        )}
      </div>

      {/* Progress Footer */}
      <div className="z-10 w-full bg-slate-950/80 border border-slate-800 py-1 rounded-lg text-center text-[10px] text-yellow-100 font-medium">
        {isComplete ? "🎉 太棒了！不急不徐的浪漫星空露營完美落幕！" : "請安置好天幕與帳篷，並點燃營火！"}
      </div>
    </div>
  );
}
