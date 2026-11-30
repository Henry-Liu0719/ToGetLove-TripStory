import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Trophy, ShoppingCart, Volume2, ShieldAlert, Wind, Thermometer, AlertCircle, PhoneCall } from "lucide-react";

interface GameProps {
  onSuccess?: () => void;
}

// -------------------------------------------------------------
// 1. DuliGame (都歷遊客中心 - 池塘搶食水花噴射！)
// -------------------------------------------------------------
interface Fish {
  id: number;
  x: number;
  y: number;
  emoji: string;
  vx: number;
  vy: number;
  scale: number;
}

export function DuliGame({ onSuccess }: GameProps) {
  const [fishList, setFishList] = useState<Fish[]>([]);
  const [feedCount, setFeedCount] = useState(0);
  const [splash, setSplash] = useState(0);
  const [boyState, setBoyState] = useState<"happy" | "soaked" | "laughing">("happy");
  const [lastFeedTime, setLastFeedTime] = useState<number>(0);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number; droplets: { id: number; tx: number; ty: number; emoji: string }[] }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize fish
  useEffect(() => {
    const emojis = ["🐟", "🐠", "🐡", "🐠", "🐟"];
    const initialFish = emojis.map((emoji, idx) => ({
      id: idx,
      x: 50 + idx * 60,
      y: 80 + Math.random() * 80,
      emoji,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 1.5,
      scale: 1,
    }));
    setFishList(initialFish);
  }, []);

  // Fish animation loop
  useEffect(() => {
    let active = true;
    const update = () => {
      if (!active) return;
      setFishList((prev) =>
        prev.map((f) => {
          let nx = f.x + f.vx;
          let ny = f.y + f.vy;
          let nvx = f.vx;
          let nvy = f.vy;

          if (nx < 20 || nx > 320) nvx = -nvx;
          if (ny < 40 || ny > 180) nvy = -nvy;

          return { ...f, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
      requestAnimationFrame(update);
    };
    const id = requestAnimationFrame(update);
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, []);

  // Cool down splash meter over time
  useEffect(() => {
    const interval = setInterval(() => {
      setSplash((s) => Math.max(0, s - 3));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  // Trigger win when splash reaches 100% (causing the main splash scene!) or fed 10 times
  useEffect(() => {
    if (splash >= 100 && boyState === "happy" && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      setBoyState("soaked");
      if (onSuccess) {
        onSuccess();
      }
      setTimeout(() => {
        setBoyState("laughing");
      }, 2000);
    }
  }, [splash, boyState, hasReportedSuccess, onSuccess]);

  const handleFeed = (clientX: number, clientY: number) => {
    if (boyState === "soaked") return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const fx = clientX - rect.left;
    const fy = clientY - rect.top;

    // Increment feed
    const nextFeedCount = feedCount + 1;
    setFeedCount(nextFeedCount);
    if (nextFeedCount >= 12 && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
    }

    // Check click speed for splash
    const now = Date.now();
    const diff = now - lastFeedTime;
    setLastFeedTime(now);

    const increment = diff < 300 ? 25 : 12;
    setSplash((s) => Math.min(100, s + increment));

    // Spawn lovely splash droplets right at click coordinates
    const clickId = Date.now() + Math.random();
    const dropletCount = 6;
    const droplets = Array.from({ length: dropletCount }).map((_, i) => {
      const angle = (i * (360 / dropletCount) + Math.random() * 20) * (Math.PI / 180);
      const dist = 35 + Math.random() * 45;
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 15, // float slightly upwards
        emoji: ["💦", "💧", "🫧", "🌊"][Math.floor(Math.random() * 4)],
      };
    });

    setClicks((prev) => [...prev, { id: clickId, x: fx, y: fy, droplets }]);
    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== clickId));
    }, 1000);

    // Make fish swim towards feed
    setFishList((prev) =>
      prev.map((f) => {
        const dx = fx - f.x;
        const dy = fy - f.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          return {
            ...f,
            vx: (dx / dist) * 3.5,
            vy: (dy / dist) * 3,
            scale: Math.min(2, f.scale + 0.08), // Fish grows
          };
        }
        return f;
      })
    );
  };

  return (
    <div
      ref={containerRef}
      onClick={(e) => handleFeed(e.clientX, e.clientY)}
      className="relative w-full h-64 bg-cyan-100 rounded-2xl border-2 border-cyan-800/20 overflow-hidden cursor-crosshair select-none flex flex-col justify-between p-4"
      id="duli-feeding-game"
    >
      <style>{`
        @keyframes splash-droplet {
          0% { transform: translate(-50%, -50%) scale(0.3); opacity: 1; }
          40% { opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(1.1); opacity: 0; }
        }
      `}</style>

      {/* Wave overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-sky-300/20 via-transparent to-transparent pointer-events-none" />

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-[10px] bg-sky-800 text-white px-2 py-0.5 rounded font-mono font-bold">
          🐟 餵魚餵食量: {feedCount} 次
        </span>
        <span className="text-[10px] bg-red-100 border border-red-300 text-red-700 px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1 animate-pulse">
          🌊 魚群搶食水花: {Math.round(splash)}%
        </span>
      </div>

      {/* Pond Content Area */}
      <div className="absolute inset-x-0 top-12 bottom-12 pointer-events-none">
        {fishList.map((f) => (
          <div
            key={f.id}
            className="absolute transition-transform duration-300"
            style={{
              transform: `translate(${f.x}px, ${f.y}px) scale(${f.scale})`,
              fontSize: "24px",
            }}
          >
            {f.emoji}
          </div>
        ))}
      </div>

      {/* Water ripple and splash droplets at feeding click points */}
      {clicks.map((c) => (
        <div
          key={c.id}
          className="absolute pointer-events-none select-none z-30"
          style={{ left: c.x, top: c.y }}
        >
          {/* Water ripple ring */}
          <div className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-cyan-400 bg-cyan-300/20 animate-ping" style={{ animationDuration: "0.8s" }} />
          
          {/* Splash droplets */}
          {c.droplets.map((d) => (
            <div
              key={d.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-lg pointer-events-none select-none"
              style={{
                "--tx": `${d.tx}px`,
                "--ty": `${d.ty}px`,
                animation: "splash-droplet 0.8s cubic-bezier(0.15, 0.85, 0.35, 1) forwards",
              } as React.CSSProperties}
            >
              {d.emoji}
            </div>
          ))}
        </div>
      ))}

      {/* The 2yo Soaked Kid Scene */}
      <div className="z-10 flex items-center justify-between bg-white/70 backdrop-blur-xs p-2 rounded-xl border border-sky-900/10 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="text-3xl">
            {boyState === "happy" ? "👶🏻" : boyState === "soaked" ? "😭💦" : "😆"}
          </span>
          <div className="text-[10px] leading-tight">
            <span className="font-bold text-amber-950 block">
              兩歲小弟弟
            </span>
            <span className="text-amber-900/60 block font-mono">
              {boyState === "happy" && "在一旁好奇地看著樂樂餵魚"}
              {boyState === "soaked" && "💦 哇！水花激起！噴在臉上了！"}
              {boyState === "laughing" && "😂 愣在當下，全場忍不住大笑！"}
            </span>
          </div>
        </div>

        {boyState === "soaked" && (
          <span className="text-xs bg-red-500 text-white font-bold px-1.5 py-0.5 rounded animate-bounce">
            水花大突襲！
          </span>
        )}
      </div>

      {/* Bottom instructional text */}
      <div className="z-10 w-full bg-cyan-950/80 text-white py-1 rounded-lg text-center text-[10px] font-mono">
        {boyState === "soaked" || boyState === "laughing"
          ? "🎉 成功噴濺水花！解鎖「消暑小勇士」都歷紀念郵戳！"
          : "👉 快速點擊水池拋出魚飼料，激發強烈魚群搶食水花！"}
      </div>
    </div>
  );
}


// -------------------------------------------------------------
// 2. SupermarketGame (馬利諾廚房與卑南地區農會生鮮超市 - 10元乖乖零食大補給)
// -------------------------------------------------------------
interface SupermarketItem {
  id: string;
  name: string;
  emoji: string;
  price: number;
  isGood: boolean; // Good to buy (乖乖, 卡迪那, 經典原味麵包)
}

export function SupermarketGame({ onSuccess }: GameProps) {
  const [basket, setBasket] = useState<string[]>([]);
  const [shelves, setShelves] = useState<SupermarketItem[]>([]);
  const [cost, setCost] = useState(0);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);

  const availableItems: SupermarketItem[] = [
    { id: "gg_green", name: "10元椰子乖乖", emoji: "🟢", price: 10, isGood: true },
    { id: "gg_yellow", name: "10元五香乖乖", emoji: "🟡", price: 10, isGood: true },
    { id: "kd_red", name: "10元卡迪那", emoji: "🍟", price: 10, isGood: true },
    { id: "marino_plain", name: "原味麵包", emoji: "🍞", price: 300, isGood: true },
    { id: "marino_mixed", name: "綜合麵包", emoji: "🥖", price: 360, isGood: false },
    { id: "donggua", name: "金冬瓜冬瓜露", emoji: "🧃", price: 35, isGood: false },
  ];

  // Refresh/shuffle shelves
  useEffect(() => {
    // Shuffled shelves list
    const shuffled = [...availableItems].sort(() => Math.random() - 0.5);
    setShelves(shuffled);
  }, []);

  const handleBuy = (item: SupermarketItem) => {
    setBasket((prev) => [...prev, item.name]);
    setCost((c) => c + item.price);

    // Refresh shelves so player can keep clicking
    setShelves((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleClear = () => {
    setBasket([]);
    setCost(0);
  };

  // Check if we met requirements: at least 3 items, cost is reasonable, and contains 10元 snack & plain bread
  const goodCount = basket.filter(name => name.includes("10元") || name.includes("原味")).length;
  const badCount = basket.filter(name => name.includes("綜合") || name.includes("冬瓜露")).length;
  const isWon = goodCount >= 4 && badCount === 0;

  useEffect(() => {
    if (isWon && !hasReportedSuccess) {
      setHasReportedSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
    }
  }, [isWon, hasReportedSuccess, onSuccess]);

  return (
    <div className="relative w-full p-4 bg-orange-50/50 rounded-2xl border-2 border-orange-800/20 overflow-hidden flex flex-col justify-between select-none space-y-3" id="supermarket-game">
      {/* Header Info */}
      <div className="flex justify-between items-center w-full">
        <span className="text-[10px] bg-orange-700 text-white px-2 py-0.5 rounded font-mono font-bold">
          🛒 超市採購車
        </span>
        <span className="text-[10px] text-amber-950 font-bold font-mono">
          購物籃總計: <strong className="text-red-600">${cost}</strong> 元
        </span>
      </div>

      {/* Target goals checklist */}
      <div className="bg-white/80 border border-orange-950/5 p-2 rounded-xl text-[9px] text-amber-950/80 grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1">
          <span className={goodCount >= 4 ? "text-green-600 font-bold" : "text-stone-400"}>
            {goodCount >= 4 ? "✅" : "⭕"} 搶購滿 4 件超高性價比零食 ({goodCount}/4)
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className={badCount === 0 && basket.length > 0 ? "text-green-600 font-bold" : "text-stone-400"}>
            {badCount === 0 && basket.length > 0 ? "✅" : "⭕"} 避開 360元綜合麵包或冬瓜露
          </span>
        </div>
      </div>

      {/* Shelves rendering */}
      <div className="space-y-1.5">
        <span className="text-[9px] font-mono text-amber-900/40 block">📦 點擊超市貨架補給：</span>
        <div className="grid grid-cols-3 gap-1.5">
          {shelves.map((item) => (
            <button
              key={item.id}
              onClick={() => handleBuy(item)}
              disabled={isWon}
              className={`p-2 bg-white hover:bg-orange-100 border border-orange-900/10 hover:border-orange-500 rounded-xl transition-all cursor-pointer text-center space-y-0.5 active:scale-95 ${
                isWon ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <span className="text-xl block">{item.emoji}</span>
              <span className="block text-[9px] font-bold text-amber-950 truncate">{item.name}</span>
              <span className="block text-[8px] font-mono text-red-600 font-bold">${item.price} 元</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Items List */}
      <div className="bg-white/90 border border-orange-900/5 p-2 rounded-xl min-h-[44px] max-h-[50px] overflow-y-auto flex flex-wrap gap-1 items-center">
        {basket.length === 0 ? (
          <span className="text-[9px] font-mono text-amber-900/30 w-full text-center flex items-center justify-center gap-1">
            <ShoppingCart className="w-3.5 h-3.5" />
            野餐籃空空如也，點擊貨架開始補給！
          </span>
        ) : (
          basket.map((name, idx) => (
            <span
              key={idx}
              className="text-[8px] font-bold bg-orange-100 text-orange-900 border border-orange-200 px-1.5 py-0.5 rounded-full flex items-center gap-0.5"
            >
              🍔 {name}
            </span>
          ))
        )}
      </div>

      {/* Reset & Progress Footer */}
      <div className="flex gap-2 w-full">
        <button
          onClick={handleClear}
          disabled={isWon}
          className="bg-stone-200 hover:bg-stone-300 disabled:opacity-50 text-stone-800 text-[10px] font-bold py-1 px-3 rounded-xl transition-all cursor-pointer active:scale-95"
        >
          重來
        </button>
        <div className="flex-1 bg-orange-950/80 text-white py-1 rounded-xl text-center text-[10px] font-mono font-medium flex items-center justify-center">
          {isWon ? "🎉 補給成功！帶上 10 元乖乖和原味麵包出發高台野餐！" : "請塞滿高 CP 值零食，避開不划算的綜合包！"}
        </div>
      </div>
    </div>
  );
}


// -------------------------------------------------------------
// 3. LuyeRescueGame (鹿野高台人海定位 - 人海尋人！十分鐘語音定位)
// -------------------------------------------------------------
interface CrowdPerson {
  id: number;
  emoji: string;
  isHanwen: boolean;
  name: string;
}

export function LuyeRescueGame({ onSuccess }: GameProps) {
  const [grid, setGrid] = useState<CrowdPerson[]>([]);
  const [hanwenIndex, setHanwenIndex] = useState<number>(-1);
  const [dialCount, setDialCount] = useState(0);
  const [ringing, setRinging] = useState(false);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [statusMessage, setStatusMessage] = useState("幾萬人的草皮！手機留在副駕，無法連線！");
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);

  // Load grid on mount
  useEffect(() => {
    const totalCells = 25;
    const hanwenIdx = Math.floor(Math.random() * totalCells);
    setHanwenIndex(hanwenIdx);

    const crowdEmojis = ["🧑‍🌾", "👩‍⚕️", "👨‍🍳", "👨‍🎓", "👩‍🎤", "👨‍🎨", "👩‍🚒", "👮‍♀️", "🕵️‍♂️", "💂", "👩‍🚀", "👨‍💻", "👩‍🌾", "👧", "🧒"];
    const cells: CrowdPerson[] = Array.from({ length: totalCells }, (_, idx) => {
      const isHanwen = idx === hanwenIdx;
      return {
        id: idx,
        emoji: isHanwen ? "🙋‍♀️🎈" : crowdEmojis[Math.floor(Math.random() * crowdEmojis.length)],
        isHanwen,
        name: isHanwen ? "涵雯" : "路人",
      };
    });
    setGrid(cells);
  }, []);

  const handleDial = () => {
    if (solved || ringing) return;
    setRinging(true);
    setDialCount((d) => d + 1);
    setStatusMessage("📞 撥打號碼中... 嘟—— 嘟——「鈴～鈴～」擴音正在大聲響起！");

    // After 2.5s, signal distance is revealed based on ring sound
    setTimeout(() => {
      setRinging(false);
      setStatusMessage("🔊 「鈴～鈴～」聲音好像在草皮正中央的某個地方傳來！請點擊人群定位！");
    }, 1500);
  };

  const handleCellClick = (idx: number) => {
    if (solved) return;
    setClickedIndex(idx);

    if (idx === hanwenIndex) {
      setSolved(true);
      setStatusMessage("🎉 「語音定位」成功！看見涵雯在正中央揮手揮舞熱氣球！");
      if (!hasReportedSuccess) {
        setHasReportedSuccess(true);
        if (onSuccess) {
          onSuccess();
        }
      }
    } else {
      // Show hint of distance (Grid is 5x5)
      const clickedRow = Math.floor(idx / 5);
      const clickedCol = idx % 5;
      const hanwenRow = Math.floor(hanwenIndex / 5);
      const hanwenCol = hanwenIndex % 5;

      const dist = Math.abs(clickedRow - hanwenRow) + Math.abs(clickedCol - hanwenCol);
      if (dist <= 1) {
        setStatusMessage("🔊 撥號鈴聲非常大聲！就在旁邊一兩步的距離！");
      } else if (dist <= 2) {
        setStatusMessage("🔉 聽得見隱約的音樂聲，就在這附近不遠！");
      } else {
        setStatusMessage("🔇 這裡完全聽不到鈴聲，去其他更遠的區域找找！");
      }
    }
  };

  return (
    <div className="relative w-full p-4 bg-amber-50 rounded-2xl border-2 border-amber-800/20 overflow-hidden flex flex-col justify-between select-none space-y-3" id="luye-rescue-game">
      {/* Header Info */}
      <div className="flex justify-between items-center w-full">
        <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1">
          <PhoneCall className="w-3 h-3 animate-bounce" />
          撥號語音定位
        </span>
        <span className="text-[10px] text-amber-950 font-mono font-bold">
          撥打次數: {dialCount} 次
        </span>
      </div>

      {/* Grid rendering (5x5 crowd) */}
      <div className="grid grid-cols-5 gap-1 max-w-[240px] mx-auto bg-stone-100 p-1.5 rounded-xl border border-amber-900/5">
        {grid.map((p, idx) => {
          const isClicked = clickedIndex === idx;
          const showSuccess = solved && p.isHanwen;

          return (
            <button
              key={p.id}
              onClick={() => handleCellClick(idx)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-all cursor-pointer ${
                showSuccess
                  ? "bg-orange-500 text-white border-2 border-yellow-400 scale-105 animate-[bounce_1s_infinite]"
                  : isClicked
                  ? "bg-stone-300 border border-stone-400 opacity-60"
                  : "bg-white hover:bg-orange-100/40 border border-stone-200"
              }`}
            >
              <span>{showSuccess ? "🙋‍♀️🎈" : isClicked ? "❌" : "👤"}</span>
            </button>
          );
        })}
      </div>

      {/* Status Screen */}
      <div className="bg-white/80 border border-amber-900/10 p-2 rounded-xl text-center">
        <p className="text-[10px] font-bold text-amber-950 leading-relaxed font-sans">
          {statusMessage}
        </p>
      </div>

      {/* Controller Buttons */}
      <div className="flex gap-2 w-full">
        <button
          onClick={handleDial}
          disabled={solved || ringing}
          className="bg-orange-500 hover:bg-orange-600 active:scale-95 disabled:bg-stone-300 text-white text-[10px] font-bold py-1.5 px-4 rounded-xl transition-all cursor-pointer shadow-xs flex items-center gap-1.5 justify-center"
        >
          <PhoneCall className="w-3 h-3" />
          {ringing ? "正在大聲響鈴中..." : "撥打我的手機 📞"}
        </button>
        <div className="flex-1 bg-amber-950/85 text-white py-1.5 rounded-xl text-center text-[10px] font-mono font-medium flex items-center justify-center">
          {solved ? "🎉 尋人成功！帶上望遠鏡和吉伊卡哇熱氣球歡呼吧！" : "撥打號碼讓手機大聲響鈴，聽音辨位！"}
        </div>
      </div>
    </div>
  );
}


// -------------------------------------------------------------
// 4. TentDisasterGame (成功的深夜天幕慘案 - 深夜海風！搶救天幕與製冰機)
// -------------------------------------------------------------
export function TentDisasterGame({ onSuccess }: GameProps) {
  const [canopyFixed, setCanopyFixed] = useState(false);
  const [nailHammered, setNailHammered] = useState(false);
  const [iceMakerRescued, setIceMakerRescued] = useState(false);
  const [windActive, setWindActive] = useState(true);
  const [hasReportedSuccess, setHasReportedSuccess] = useState(false);

  const handleAction = (type: "canopy" | "nail" | "ice") => {
    if (type === "canopy") setCanopyFixed(true);
    if (type === "nail") setNailHammered(true);
    if (type === "ice") setIceMakerRescued(true);
  };

  const stability = (canopyFixed ? 34 : 0) + (nailHammered ? 33 : 0) + (iceMakerRescued ? 33 : 0);
  const isWon = stability === 100;

  useEffect(() => {
    if (isWon) {
      setWindActive(false);
      if (!hasReportedSuccess) {
        setHasReportedSuccess(true);
        if (onSuccess) {
          onSuccess();
        }
      }
    }
  }, [isWon, hasReportedSuccess, onSuccess]);

  return (
    <div className="relative w-full h-64 bg-slate-950 rounded-2xl border-2 border-slate-900 overflow-hidden select-none flex flex-col justify-between p-4 text-white" id="tent-disaster-game">
      {/* Background Storm Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-950 via-slate-900 to-black pointer-events-none" />

      {/* Heavy Wind Lines */}
      {windActive && (
        <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden">
          <div className="absolute top-1/4 left-[-100px] w-48 h-0.5 bg-sky-200/50 rounded animate-[wind_1.5s_linear_infinite]" style={{ transform: "rotate(10deg)" }} />
          <div className="absolute top-2/4 left-[-80px] w-64 h-0.5 bg-sky-200/40 rounded animate-[wind_2s_linear_infinite]" style={{ transform: "rotate(12deg)", animationDelay: "0.5s" }} />
          <div className="absolute top-3/4 left-[-120px] w-56 h-0.5 bg-sky-200/50 rounded animate-[wind_1.8s_linear_infinite]" style={{ transform: "rotate(8deg)", animationDelay: "1s" }} />
        </div>
      )}

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center w-full">
        <span className="text-[10px] bg-indigo-950 border border-indigo-800 text-indigo-200 px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1">
          <Wind className={`w-3.5 h-3.5 ${windActive ? "animate-spin" : ""}`} />
          營地風暴 11:20 PM
        </span>
        <span className="text-[10px] text-yellow-300 font-bold font-mono">
          天幕安全係數: {stability}%
        </span>
      </div>

      {/* Main Interactive Stage */}
      <div className="flex-1 relative flex items-center justify-center z-10 w-full">
        {/* Sky stars if won, else cloudstorm */}
        {isWon ? (
          <div className="absolute inset-0 bg-blue-900/10 flex flex-col items-center justify-center text-center p-3 animate-[fadeIn_1s_ease-out]">
            <span className="text-4xl animate-bounce">🌌⛺🧸</span>
            <span className="text-[11px] font-bold text-yellow-300 mt-2">
              「天幕穩固拉緊！製冰機安全救回！」
            </span>
            <span className="text-[9px] text-slate-300 mt-1">
              雖然海風猛烈，但裝備們都挺住了，深夜回歸寧靜。
            </span>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-around">
            {/* Canopy illustration */}
            <div className="flex flex-col items-center">
              <span className={`text-4xl ${canopyFixed ? "animate-none" : "animate-[bounce_0.8s_infinite] rotate-12"}`}>
                ⛺
              </span>
              <span className="text-[8px] bg-black/60 px-1 py-0.5 rounded mt-1 text-slate-300 font-mono">
                {canopyFixed ? "✅ 天幕已拉直" : "⚠️ 天幕被風吹塌"}
              </span>
            </div>

            {/* Ground nail illustration */}
            <div className="flex flex-col items-center">
              <span className={`text-3xl ${nailHammered ? "animate-none" : "animate-[pulse_1s_infinite] scale-90"}`}>
                📌
              </span>
              <span className="text-[8px] bg-black/60 px-1 py-0.5 rounded mt-1 text-slate-300 font-mono">
                {nailHammered ? "✅ 地釘已搥牢" : "⚠️ 地釘被強風拔起"}
              </span>
            </div>

            {/* Ice Maker illustration */}
            <div className="flex flex-col items-center">
              <span className={`text-3xl ${iceMakerRescued ? "animate-none" : "animate-bounce translate-y-2 rotate-90"}`}>
                🧊
              </span>
              <span className="text-[8px] bg-black/60 px-1 py-0.5 rounded mt-1 text-slate-300 font-mono">
                {iceMakerRescued ? "✅ 製冰機已扶正" : "⚠️ 製冰機滾在地上"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Controls Buttons */}
      <div className="z-10 flex flex-wrap gap-1.5 justify-center w-full">
        <button
          onClick={() => handleAction("canopy")}
          disabled={canopyFixed || isWon}
          className={`text-[9px] font-bold py-1 px-2.5 rounded transition-all cursor-pointer ${
            canopyFixed
              ? "bg-slate-800 text-slate-500 line-through border border-transparent"
              : "bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400 active:scale-95 animate-pulse"
          }`}
        >
          🎪 拉緊天幕營繩
        </button>

        <button
          onClick={() => handleAction("nail")}
          disabled={nailHammered || isWon}
          className={`text-[9px] font-bold py-1 px-2.5 rounded transition-all cursor-pointer ${
            nailHammered
              ? "bg-slate-800 text-slate-500 line-through border border-transparent"
              : "bg-teal-600 hover:bg-teal-500 text-white border border-teal-400 active:scale-95 animate-pulse"
          }`}
        >
          🔨 搥牢拔起的地釘
        </button>

        <button
          onClick={() => handleAction("ice")}
          disabled={iceMakerRescued || isWon}
          className={`text-[9px] font-bold py-1 px-2.5 rounded transition-all cursor-pointer ${
            iceMakerRescued
              ? "bg-slate-800 text-slate-500 line-through border border-transparent"
              : "bg-amber-600 hover:bg-amber-500 text-white border border-amber-400 active:scale-95 animate-pulse"
          }`}
        >
          🧊 救起地上的製冰機
        </button>
      </div>

      {/* Progress Footer */}
      <div className="z-10 w-full bg-slate-950/80 border border-slate-800 py-1 rounded-lg text-center text-[10px] text-slate-300 font-medium font-mono">
        {isWon ? "🎉 太棒了！頂著強烈海風重新拉好營繩，裝備安全挺住！" : "快在漆黑營區中搶修，保障露營裝備的安全！"}
      </div>

      <style>{`
        @keyframes wind {
          0% { left: -100px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 400px; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
