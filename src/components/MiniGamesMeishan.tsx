import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Trophy,
  RotateCcw,
  Heart,
  Droplets,
  Coffee,
  Check,
  Compass,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Eye,
  Footprints,
  Music,
  Wind,
} from "lucide-react";

interface GameProps {
  onSuccess: () => void;
}

/* =========================================================================
   1. 竹崎親水公園 & 竹崎炸肉圓 • 樂樂玩美食翻牌配對遊戲
   ========================================================================= */
interface PairCard {
  id: number;
  itemKey: string;
  name: string;
  emoji: string;
  bgColor: string;
}

export function ZhuqiPairMatchingGame({ onSuccess }: GameProps) {
  const foodItems = [
    { itemKey: "yiren", name: "薏仁湯", emoji: "🥣", bgColor: "bg-amber-50 text-amber-900 border-amber-300" },
    { itemKey: "douhua", name: "花生豆花", emoji: "🍧", bgColor: "bg-orange-50 text-orange-900 border-orange-300" },
    { itemKey: "yangrou", name: "羊肉冬粉湯", emoji: "🍲", bgColor: "bg-rose-50 text-rose-900 border-rose-300" },
    { itemKey: "bawan", name: "炸肉圓", emoji: "🥟", bgColor: "bg-emerald-50 text-emerald-900 border-emerald-300" },
  ];

  const generateShuffledCards = (): PairCard[] => {
    const deck: PairCard[] = [];
    foodItems.forEach((food, idx) => {
      deck.push({ id: idx * 2 + 1, ...food });
      deck.push({ id: idx * 2 + 2, ...food });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  };

  const [cards, setCards] = useState<PairCard[]>(generateShuffledCards);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [hasWon, setHasWon] = useState(false);

  const handleCardClick = (card: PairCard) => {
    if (hasWon) return;
    if (flippedIds.length === 2) return;
    if (flippedIds.includes(card.id) || matchedKeys.includes(card.itemKey)) return;

    const newFlipped = [...flippedIds, card.id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = cards.find((c) => c.id === newFlipped[0])!;
      const secondCard = card;

      if (firstCard.itemKey === secondCard.itemKey) {
        const newMatched = [...matchedKeys, firstCard.itemKey];
        setMatchedKeys(newMatched);
        setFlippedIds([]);
        if (newMatched.length === foodItems.length) {
          setHasWon(true);
          onSuccess();
        }
      } else {
        setTimeout(() => {
          setFlippedIds([]);
        }, 800);
      }
    }
  };

  const handleReset = () => {
    setCards(generateShuffledCards());
    setFlippedIds([]);
    setMatchedKeys([]);
    setMoves(0);
    setHasWon(false);
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-cyan-100 via-sky-50 to-blue-100 rounded-2xl border-2 border-cyan-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-950 bg-white/95 px-3 py-2 rounded-xl border border-cyan-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🥟 樂樂美食翻牌配對</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded-full">
            已配對：{matchedKeys.length} / 4 對
          </span>
          <span className="text-cyan-900/60 font-mono">步數: {moves}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5 my-3">
        {cards.map((card) => {
          const isFlipped = flippedIds.includes(card.id) || matchedKeys.includes(card.itemKey);
          const isMatched = matchedKeys.includes(card.itemKey);

          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card)}
              disabled={isMatched}
              className={`h-24 sm:h-28 rounded-2xl border-2 transition-all duration-300 transform flex flex-col items-center justify-center p-2 text-center cursor-pointer shadow-xs ${
                isMatched
                  ? `${card.bgColor} scale-95 opacity-90 border-emerald-500 shadow-emerald-200`
                  : isFlipped
                  ? `${card.bgColor} scale-100 ring-2 ring-cyan-500`
                  : "bg-white hover:bg-cyan-50/80 border-cyan-300 hover:border-cyan-400 active:scale-95"
              }`}
            >
              {isFlipped ? (
                <>
                  <span className="text-3xl mb-1 drop-shadow-2xs">{card.emoji}</span>
                  <span className="text-xs font-black tracking-tight leading-tight">
                    {card.name}
                  </span>
                  {isMatched && (
                    <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5">
                      <Check className="w-3 h-3" /> 配對成功
                    </span>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <span className="text-2xl text-cyan-500/70 mb-0.5">❓</span>
                  <span className="text-[11px] font-bold text-cyan-800/60 font-mono">點擊翻牌</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-cyan-900/80 bg-white/95 px-3 py-2 rounded-xl border border-cyan-800/10">
        <span>
          {hasWon
            ? "🎉 太棒了！炸肉圓、羊肉冬粉湯、花生豆花、薏仁湯全部配對成功！"
            : "找出相同的美食卡片湊成一對（共 4 對）"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-cyan-700 hover:text-cyan-950 font-bold px-2 py-1 bg-cyan-100 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 再玩一次
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   2. 太興隱藏營位 • 營位烏龍搶救三步驟
   "step1>A5有人、step2>A7太小、step3>爸爸相中隱藏營位，營主說OK，皆大歡喜"
   ========================================================================= */
export function HiddenCampsiteGame({ onSuccess }: GameProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [hasWon, setHasWon] = useState(false);

  const handleStep1 = () => {
    setStep(2);
  };

  const handleStep2 = () => {
    setStep(3);
  };

  const handleStep3 = () => {
    setStep(4);
    setHasWon(true);
    onSuccess();
  };

  const handleReset = () => {
    setStep(1);
    setHasWon(false);
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-amber-100 via-emerald-50 to-teal-100 rounded-2xl border-2 border-emerald-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-950 bg-white/95 px-3 py-2 rounded-xl border border-emerald-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>⛺ 太興露營區：營位大搶救三部曲</span>
        </span>
        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
          進度：Step {Math.min(step, 3)} / 3
        </span>
      </div>

      {/* Main interactive area */}
      <div className="my-2 p-4 bg-white/90 rounded-2xl border border-emerald-200 flex flex-col justify-between space-y-3 min-h-[220px]">
        {step === 1 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 animate-in fade-in">
            <span className="text-4xl animate-bounce">🎪🚫</span>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 bg-rose-100 text-rose-800 text-xs font-mono font-bold rounded-full">
                Step 1: 抵達現場
              </span>
              <h4 className="text-sm font-black text-rose-950">
                營主原本在入口說我們是 A5，但走進去一看...
              </h4>
              <p className="text-xs text-rose-900/80">
                整個 A 區（A1 到 A6）全被別人的巨大充氣帳塞得滿滿的！根本進不去！
              </p>
            </div>
            <button
              onClick={handleStep1}
              className="py-2.5 px-5 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              ⚠️ A5 有人！查看其他剩下的營位 ➔
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 animate-in fade-in">
            <span className="text-4xl animate-bounce">📦❌</span>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-800 text-xs font-mono font-bold rounded-full">
                Step 2: 檢查備案
              </span>
              <h4 className="text-sm font-black text-amber-950">
                營主問要不要搭剩下的 A7 營位？
              </h4>
              <p className="text-xs text-amber-900/80">
                走過去一看，A7 位置小到根本搭不下我們的帳篷！四角營繩都拉不開！
              </p>
            </div>
            <button
              onClick={handleStep2}
              className="py-2.5 px-5 bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              👀 A7 太小了搭不下！爸爸四處張望尋找新地點 ➔
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 animate-in fade-in">
            <span className="text-4xl animate-bounce">🔭✨</span>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-mono font-bold rounded-full">
                Step 3: 絕地逆轉
              </span>
              <h4 className="text-sm font-black text-emerald-950">
                爸爸相中下層邊緣的三角型大空間！
              </h4>
              <p className="text-xs text-emerald-900/80">
                前面完全沒有任何遮蔽物，草皮又大又平整，直面整個壯麗山谷！
              </p>
            </div>
            <button
              onClick={handleStep3}
              className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-md cursor-pointer active:scale-95 transition-all"
            >
              🙋‍♂️ 爸爸厚著臉皮問營主那一塊能不能搭？
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 animate-in zoom-in-95">
            <span className="text-5xl animate-bounce">⛺🌄🎉</span>
            <div className="space-y-1">
              <h4 className="text-base font-black text-emerald-950">
                營主爽快答應：「那是空白保留區，沒問題，給你們搭！」
              </h4>
              <p className="text-xs font-bold text-emerald-800">
                因禍得福！直接升級比原本大上 1.5 倍、視野極佳的隱藏神位！皆大歡喜！
              </p>
              <div className="pt-2 flex justify-center gap-2">
                <span className="px-2.5 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-lg border border-amber-300">
                  🦅 傍晚黃頭鷺開胡
                </span>
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-lg border border-emerald-300">
                  🌰 吃現烤龍眼大餐
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs font-mono text-emerald-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-emerald-800/10">
        <span>
          {hasWon
            ? "🎉 成功解鎖下層絕景隱藏營位！皆大歡喜！"
            : "依序經歷 A5有人 ➔ A7太小 ➔ 爸爸相中隱藏營位"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-emerald-700 hover:text-emerald-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重新經歷
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   3. 石蓮花遊戲 • 依序出現小中大水桶！
   "石蓮花遊戲，依序出現小中大水桶" (50cc, 80cc, 400cc)
   ========================================================================= */
export function StoneLotusMathGame({ onSuccess }: GameProps) {
  const mathStages = [
    {
      stage: 1,
      bucketName: "小水桶",
      bucketEmoji: "🪣",
      bucketSizeText: "",
      juiceAmount: 50,
      question: "量杯倒入 50 cc 純原汁，依照 1:10 比例，需要用【小水桶】加入多少清水？",
      options: [250, 500, 1000, 50],
      answer: 500,
      hint: "50 cc × 10 = 500 cc（剛好裝滿小水桶！）",
    },
    {
      stage: 2,
      bucketName: "中水桶",
      bucketEmoji: "🪣",
      bucketSizeText: "",
      juiceAmount: 80,
      question: "量杯倒入 80 cc 純原汁，依照 1:10 比例，需要用【中水桶】加入多少清水？",
      options: [400, 800, 1600, 80],
      answer: 800,
      hint: "80 cc × 10 = 800 cc（剛好裝滿中水桶！）",
    },
    {
      stage: 3,
      bucketName: "大水桶",
      bucketEmoji: "🪣",
      bucketSizeText: "",
      juiceAmount: 400,
      question: "妹妹倒了整整 400 cc 純原汁！依照 1:10 比例，需要用【大水桶】加入多少清水？",
      options: [2000, 4000, 1000, 400],
      answer: 4000,
      hint: "400 cc × 10 = 4000 cc（整整 4 公升大水桶！）",
    },
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isWrong, setIsWrong] = useState(false);
  const [hasWon, setHasWon] = useState(false);

  const currentStage = mathStages[currentIdx];

  const handleSelectOption = (opt: number) => {
    if (hasWon) return;

    if (opt === currentStage.answer) {
      setFeedback(`🎉 答對了！${currentStage.hint}`);
      setIsWrong(false);

      if (currentIdx + 1 < mathStages.length) {
        setTimeout(() => {
          setCurrentIdx((idx) => idx + 1);
          setFeedback(null);
        }, 1100);
      } else {
        setHasWon(true);
        onSuccess();
      }
    } else {
      setIsWrong(true);
      setFeedback(`❌ 比例是 1:10（原汁 cc × 10）喔！再試一次！`);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setFeedback(null);
    setIsWrong(false);
    setHasWon(false);
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-lime-100 via-emerald-50 to-amber-100 rounded-2xl border-2 border-lime-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-lime-950 bg-white/95 px-3 py-2 rounded-xl border border-lime-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🧪 稀釋比例挑戰：依序使用小、中、大水桶！</span>
        </span>
        <span className="bg-lime-100 text-lime-900 px-2 py-0.5 rounded-full font-bold">
          關卡：{currentIdx + 1} / 3 ({currentStage.bucketName})
        </span>
      </div>

      {/* Main card */}
      <div className="my-2 p-4 bg-white/90 rounded-2xl border border-lime-200 flex flex-col justify-between space-y-3">
        {/* Bucket visual display: progressively showing small -> medium -> large */}
        <div className="flex items-center justify-between p-2.5 bg-lime-50/70 rounded-xl border border-lime-200">
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-2xl transition-all duration-300 ${
                currentIdx === 0
                  ? "w-12 h-12 bg-amber-200 border-2 border-amber-400 text-2xl"
                  : currentIdx === 1
                  ? "w-14 h-14 bg-sky-200 border-2 border-sky-400 text-3xl"
                  : "w-16 h-16 bg-blue-300 border-2 border-blue-500 text-4xl"
              }`}
            >
              <span>{currentStage.bucketEmoji}</span>
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 bg-lime-200 text-lime-900 text-xs font-bold rounded-md font-mono">
                當前水桶：【{currentStage.bucketName}】
              </span>
              <span className="block text-xs font-mono text-lime-800 mt-0.5">
                {currentStage.bucketSizeText}
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-lime-800/70 font-mono block">量杯原汁</span>
            <span className="text-base font-black text-emerald-900">
              {currentStage.juiceAmount} cc
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-black text-amber-950 leading-snug">
            {currentStage.question}
          </h4>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {currentStage.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelectOption(opt)}
              disabled={hasWon}
              className="py-3 px-4 rounded-xl border-2 border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100 active:bg-emerald-200 hover:border-emerald-400 text-emerald-950 font-black text-xs transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
            >
              <span>💧 加入</span>
              <span className="text-base text-emerald-800">{opt} cc</span>
              <span>清水</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div
            className={`text-xs font-bold text-center py-1.5 px-3 rounded-lg border ${
              isWrong
                ? "bg-rose-50 text-rose-800 border-rose-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}
          >
            {feedback}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs font-mono text-lime-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-lime-800/10">
        <span>
          {hasWon
            ? "🎉 成功以小水桶、中水桶、大水桶稀釋出完美甘甜果汁！"
            : "依序完成小、中、大水桶水量計算"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-lime-700 hover:text-lime-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重新挑戰
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   4. 太平老街 • 樂樂大試吃 + 大採買
   ========================================================================= */
export function TaipingFoodTastingGame({ onSuccess }: GameProps) {
  const [boughtDonut, setBoughtDonut] = useState(false);
  const [boughtIceEgg, setBoughtIceEgg] = useState(false);
  const [tastedStrawberry, setTastedStrawberry] = useState(false);
  const [tastedCookie, setTastedCookie] = useState(false);
  const [tastedRiceCracker, setTastedRiceCracker] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleBuyDonut = () => {
    if (boughtDonut) return;
    setBoughtDonut(true);
    showToast("🍩 買了剛出爐的脆皮甜甜圈！外酥內軟，香氣四溢！");
    checkSuccess(true, boughtIceEgg, tastedStrawberry, tastedCookie, tastedRiceCracker);
  };

  const handleBuyIceEgg = () => {
    if (!boughtDonut) {
      showToast("⚠️ 老街採買指南：樂樂想先買香噴噴的「甜甜圈」，再買冰涼的「雞蛋冰」喔！");
      return;
    }
    if (boughtIceEgg) return;
    setBoughtIceEgg(true);
    showToast("🍦 買了古早味雞蛋冰！冰冰涼涼超消暑！");
    checkSuccess(boughtDonut, true, tastedStrawberry, tastedCookie, tastedRiceCracker);
  };

  const handleTasteStrawberry = () => {
    if (tastedStrawberry) return;
    setTastedStrawberry(true);
    showToast("🍓 試吃【草莓乾】：酸酸甜甜，整顆濃縮果香超多汁！");
    checkSuccess(boughtDonut, boughtIceEgg, true, tastedCookie, tastedRiceCracker);
  };

  const handleTasteCookie = () => {
    if (tastedCookie) return;
    setTastedCookie(true);
    showToast("🍪 試吃【烤餅乾】：濃濃奶香，現烤出爐卡滋卡滋！");
    checkSuccess(boughtDonut, boughtIceEgg, tastedStrawberry, true, tastedRiceCracker);
  };

  const handleTasteRiceCracker = () => {
    if (tastedRiceCracker) return;
    setTastedRiceCracker(true);
    showToast("🍘 試吃【香脆米果】：酥脆帶勁，鹹甜醬油香氣超唰嘴！");
    checkSuccess(boughtDonut, boughtIceEgg, tastedStrawberry, tastedCookie, true);
  };

  const checkSuccess = (d: boolean, ie: boolean, sb: boolean, ck: boolean, rc: boolean) => {
    if (d && ie && sb && ck && rc) {
      setHasWon(true);
      onSuccess();
    }
  };

  const handleReset = () => {
    setBoughtDonut(false);
    setBoughtIceEgg(false);
    setTastedStrawberry(false);
    setTastedCookie(false);
    setTastedRiceCracker(false);
    setHasWon(false);
    setToastMessage(null);
  };

  const buyProgress = [boughtDonut, boughtIceEgg].filter(Boolean).length;
  const tasteProgress = [tastedStrawberry, tastedCookie, tastedRiceCracker].filter(Boolean).length;

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-amber-100 via-orange-50 to-amber-100 rounded-2xl border-2 border-amber-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-950 bg-white/95 px-3 py-2 rounded-xl border border-amber-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🛍️ 太平老街：樂樂大試吃＋大採買</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
            採買：{buyProgress}/2 (甜甜圈 ➔ 雞蛋冰)
          </span>
          <span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
            試吃：{tasteProgress}/3
          </span>
        </div>
      </div>

      <div className="my-2 p-3 bg-white/80 rounded-2xl border border-amber-200 space-y-3">
        <div>
          <span className="text-xs font-bold text-amber-900 flex items-center gap-1 mb-1.5">
            <span>🛒 採買任務（順序：甜甜圈 ➔ 雞蛋冰）</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleBuyDonut}
              className={`p-2.5 rounded-xl border-2 font-black text-xs flex items-center justify-between transition-all cursor-pointer ${
                boughtDonut
                  ? "bg-amber-100 border-amber-500 text-amber-950 shadow-xs"
                  : "bg-white hover:bg-amber-50 border-amber-200 text-amber-900 active:scale-95"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🍩</span>
                <div className="text-left">
                  <span>買：脆皮甜甜圈</span>
                  <span className="block text-[10px] text-amber-700/70 font-mono">第 1 站</span>
                </div>
              </div>
              {boughtDonut ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-xs text-amber-600 font-mono">買入</span>}
            </button>

            <button
              onClick={handleBuyIceEgg}
              className={`p-2.5 rounded-xl border-2 font-black text-xs flex items-center justify-between transition-all cursor-pointer ${
                boughtIceEgg
                  ? "bg-cyan-100 border-cyan-500 text-cyan-950 shadow-xs"
                  : boughtDonut
                  ? "bg-white hover:bg-cyan-50 border-cyan-200 text-cyan-900 active:scale-95"
                  : "bg-stone-100 border-stone-200 text-stone-400 opacity-60"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🍦</span>
                <div className="text-left">
                  <span>買：古早味雞蛋冰</span>
                  <span className="block text-[10px] text-cyan-700/70 font-mono">第 2 站 (先買甜甜圈)</span>
                </div>
              </div>
              {boughtIceEgg ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-xs text-cyan-600 font-mono">買入</span>}
            </button>
          </div>
        </div>

        <div>
          <span className="text-xs font-bold text-rose-900 flex items-center gap-1 mb-1.5">
            <span>😋 攤位免費試吃專區（試吃滿 3 樣）</span>
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={handleTasteStrawberry}
              className={`p-2 rounded-xl border-2 font-bold text-xs flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                tastedStrawberry
                  ? "bg-rose-100 border-rose-400 text-rose-950"
                  : "bg-white hover:bg-rose-50 border-rose-200 text-rose-900 active:scale-95"
              }`}
            >
              <span className="text-xl">🍓</span>
              <span className="text-xs font-black">試吃草莓乾</span>
              {tastedStrawberry ? <span className="text-[10px] text-emerald-600 font-bold">✓ 嚐鮮美味</span> : <span className="text-[10px] text-rose-500">點擊試吃</span>}
            </button>

            <button
              onClick={handleTasteCookie}
              className={`p-2 rounded-xl border-2 font-bold text-xs flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                tastedCookie
                  ? "bg-amber-100 border-amber-400 text-amber-950"
                  : "bg-white hover:bg-amber-50 border-amber-200 text-amber-900 active:scale-95"
              }`}
            >
              <span className="text-xl">🍪</span>
              <span className="text-xs font-black">試吃烤餅乾</span>
              {tastedCookie ? <span className="text-[10px] text-emerald-600 font-bold">✓ 奶香卡滋</span> : <span className="text-[10px] text-amber-600">點擊試吃</span>}
            </button>

            <button
              onClick={handleTasteRiceCracker}
              className={`p-2 rounded-xl border-2 font-bold text-xs flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                tastedRiceCracker
                  ? "bg-orange-100 border-orange-400 text-orange-950"
                  : "bg-white hover:bg-orange-50 border-orange-200 text-orange-900 active:scale-95"
              }`}
            >
              <span className="text-xl">🍘</span>
              <span className="text-xs font-black">試吃香脆米果</span>
              {tastedRiceCracker ? <span className="text-[10px] text-emerald-600 font-bold">✓ 鹹甜酥脆</span> : <span className="text-[10px] text-orange-600">點擊試吃</span>}
            </button>
          </div>
        </div>

        {toastMessage && (
          <div className="text-xs font-bold text-center py-1.5 px-3 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 animate-in fade-in">
            {toastMessage}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-amber-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-amber-800/10">
        <span>
          {hasWon
            ? "🎉 大豐收！甜甜圈、雞蛋冰買齊，草莓乾、烤餅乾、米果全試吃！樂樂超滿足！"
            : "依序買好甜點並試吃所有小點心"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-amber-700 hover:text-amber-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重逛老街
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   5. 萬鷺朝鳳大盤旋 • 候鳥左往右飛 6 次，氣流上按上、氣流下按下，順利翻過山頭
   "盤旋遊戲改成候鳥從左邊走到右邊，總共6次，氣流上按上、氣流下按下，最後順利翻過山頭"
   ========================================================================= */
export function EgretFlightSteeringGame({ onSuccess }: GameProps) {
  // 6 flight legs with alternating currents
  const legPatterns: ("up" | "down")[] = ["up", "down", "up", "up", "down", "up"];

  const [currentLeg, setCurrentLeg] = useState(0); // 0 to 5 (6 legs)
  const [birdXPercent, setBirdXPercent] = useState(10); // 10% to 90%
  const [altitude, setAltitude] = useState(50); // 50%
  const [hasWon, setHasWon] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("遇到氣流提示時，點擊對應方向按鈕助飛！");

  const currentPattern = legPatterns[currentLeg];

  const handleAction = (direction: "up" | "down") => {
    if (hasWon) return;

    if (direction === currentPattern) {
      // Correct!
      const newAlt = direction === "up" ? Math.min(altitude + 15, 80) : Math.max(altitude - 15, 20);
      setAltitude(newAlt);

      // Animate bird moving from left across to right
      setBirdXPercent(88);
      setStatusMessage(direction === "up" ? "✨ 氣流上升！順利乘風拉升！" : "✨ 氣流下沉！順利俯衝順風前進！");

      setTimeout(() => {
        if (currentLeg + 1 >= legPatterns.length) {
          setHasWon(true);
          setStatusMessage("🏆 順利翻過山頭！雪白候鳥隊伍壯觀飛越南向山谷！");
          onSuccess();
        } else {
          setCurrentLeg((l) => l + 1);
          setBirdXPercent(10);
          setAltitude(50);
          setStatusMessage("準備進入下一個山谷氣流區段！");
        }
      }, 700);
    } else {
      setStatusMessage(`⚠️ 氣流方向是【${currentPattern === "up" ? "氣流上升 ⬆️" : "氣流下沉 ⬇️"}】喔！快調整方向！`);
    }
  };

  const handleReset = () => {
    setCurrentLeg(0);
    setBirdXPercent(10);
    setAltitude(50);
    setHasWon(false);
    setStatusMessage("遇到氣流提示時，點擊對應方向按鈕助飛！");
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-100 rounded-2xl border-2 border-emerald-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-950 bg-white/95 px-3 py-2 rounded-xl border border-emerald-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🦅 萬鷺朝鳳：順應氣流翻過山頭</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
            飛行段數：{currentLeg + 1} / 6 次
          </span>
          <span className="text-emerald-900/60 font-mono">
            {hasWon ? "已翻越山頭！" : `氣流：${currentPattern === "up" ? "上升 ⬆️" : "下沉 ⬇️"}`}
          </span>
        </div>
      </div>

      {/* Flight Canvas: Left to Right across mountain ridge */}
      <div className="relative w-full h-48 my-2 rounded-2xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-200 border-2 border-emerald-300 overflow-hidden p-3 flex flex-col justify-between">
        {/* Mountain background profile */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Mountain silhouettes at the bottom */}
          <svg viewBox="0 0 400 150" className="w-full h-full opacity-35" preserveAspectRatio="none">
            <polygon points="0,150 70,60 140,110 230,40 320,100 400,30 400,150" fill="#047857" />
          </svg>
        </div>

        {/* Top Current indicator */}
        <div className="flex justify-between items-center z-10">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/85 rounded-xl border border-emerald-300 shadow-2xs">
            <Wind className="w-4 h-4 text-emerald-700 animate-pulse" />
            <span className="text-xs font-black text-emerald-950">
              當前山谷氣流：
              <span className={currentPattern === "up" ? "text-blue-700 ml-1" : "text-amber-700 ml-1"}>
                {currentPattern === "up" ? "💨 氣流上升 ⬆️" : "💨 氣流下沉 ⬇️"}
              </span>
            </span>
          </div>

          <div className="text-xs font-mono font-bold bg-emerald-800 text-white px-2 py-0.5 rounded-md">
            終點：翻越大山嶺 ⛰️
          </div>
        </div>

        {/* Flying bird element moving left to right */}
        <div className="relative w-full h-24 z-10">
          <div
            className="absolute transition-all duration-500 ease-out flex items-center"
            style={{
              left: `${birdXPercent}%`,
              top: `${100 - altitude}%`,
            }}
          >
            <div className="relative flex items-center">
              <span className="text-3xl drop-shadow-md">🦅</span>
              <span className="text-xs opacity-60 ml-0.5">🕊️🕊️</span>
            </div>
          </div>
        </div>

        {/* Status prompt */}
        <div className="text-center z-10">
          <span className="text-xs font-bold text-emerald-900 bg-white/80 px-3 py-0.5 rounded-full border border-emerald-200">
            {statusMessage}
          </span>
        </div>
      </div>

      {/* Up & Down Flight Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleAction("up")}
          disabled={hasWon}
          className="py-3 px-4 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2 disabled:bg-stone-300"
        >
          <ArrowUp className="w-5 h-5" />
          <span>向上飛 ⬆️</span>
        </button>

        <button
          onClick={() => handleAction("down")}
          disabled={hasWon}
          className="py-3 px-4 bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2 disabled:bg-stone-300"
        >
          <ArrowDown className="w-5 h-5" />
          <span>向下飛 ⬇️</span>
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs font-mono text-emerald-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-emerald-800/10 mt-2">
        <span>
          {hasWon
            ? "🎉 完成 6 次氣流迎風挑戰，順利翻過山頭！黃頭鷺壯觀翱翔！"
            : "順應氣流指示按上或下，橫越 6 次山谷順利翻過山頭"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-emerald-700 hover:text-emerald-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重新翻山
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   6. 太平老街 & 太平雲梯合併 • 太平雲梯高空漫步（在吊橋上可以俯瞰橋底）
   ========================================================================= */
export function TaipingSkybridgeGame({ onSuccess }: GameProps) {
  const [bridgePosition, setBridgePosition] = useState(0);
  const [isLookingDown, setIsLookingDown] = useState(false);
  const [bottomDiscoveries, setBottomDiscoveries] = useState<string[]>([]);
  const [hasWon, setHasWon] = useState(false);

  const handleStepForward = () => {
    if (hasWon) return;
    const nextPos = Math.min(bridgePosition + 25, 100);
    setBridgePosition(nextPos);

    if (nextPos >= 100 && bottomDiscoveries.length >= 2) {
      setHasWon(true);
      onSuccess();
    }
  };

  const handleToggleLookDown = () => {
    const nextLook = !isLookingDown;
    setIsLookingDown(nextLook);
    if (nextLook) {
      let newDiscovery = "俯瞰山谷三十六彎髮夾公路";
      if (bridgePosition >= 50) {
        newDiscovery = "俯瞰雲海深谷透明鋼纜橋底";
      }
      if (!bottomDiscoveries.includes(newDiscovery)) {
        const updated = [...bottomDiscoveries, newDiscovery];
        setBottomDiscoveries(updated);
        if (bridgePosition >= 100 && updated.length >= 2) {
          setHasWon(true);
          onSuccess();
        }
      }
    }
  };

  const handleReset = () => {
    setBridgePosition(0);
    setIsLookingDown(false);
    setBottomDiscoveries([]);
    setHasWon(false);
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-teal-100 via-sky-50 to-emerald-100 rounded-2xl border-2 border-teal-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-teal-950 bg-white/95 px-3 py-2 rounded-xl border border-teal-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🌉 太平雲梯高空漫步：俯瞰千米透視橋底</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-bold">
            雲梯進度：{bridgePosition} %
          </span>
          <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full font-mono">
            俯瞰發現：{bottomDiscoveries.length} / 2
          </span>
        </div>
      </div>

      <div className="relative w-full h-48 my-2 rounded-2xl border-2 border-teal-300 overflow-hidden shadow-xs">
        {isLookingDown ? (
          <div className="relative w-full h-full bg-gradient-to-b from-emerald-900 via-teal-950 to-emerald-900 p-4 flex flex-col justify-between text-white animate-in zoom-in-95 duration-200">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            <div className="flex justify-between items-center z-10">
              <span className="text-xs font-bold font-mono bg-black/60 px-2 py-1 rounded-md text-amber-300 flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> 俯瞰模式：透過橋底透明格網直視千米深谷！
              </span>
              <span className="text-xs bg-red-600/80 text-white font-mono px-2 py-0.5 rounded-md">
                海拔 1000m
              </span>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1.5 z-10">
              <span className="text-3xl animate-pulse">⛰️🌀⛰️</span>
              <p className="text-xs font-black text-amber-200 text-center drop-shadow-xs">
                看得到底下的嘉南平原、山巒層疊與太平三十六彎蜿蜒公路線條！
              </p>
              <div className="flex gap-2">
                {bottomDiscoveries.map((disc, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-bold bg-emerald-800/80 text-emerald-100 border border-emerald-400 px-2 py-0.5 rounded-full"
                  >
                    ✓ {disc}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-center z-10">
              <span className="text-[11px] text-teal-200/80 font-mono">
                雙腳彷彿踏在雲端上，震撼又刺激！
              </span>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full bg-gradient-to-b from-sky-300 via-teal-100 to-amber-100 p-3 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-teal-900 bg-white/80 px-2 py-0.5 rounded-md border border-teal-200">
                ☁️ 太平雲梯吊橋步道 (全長 281 公尺)
              </span>
              <span className="text-xs font-bold text-teal-800">
                踏板鏤空透視區 ✨
              </span>
            </div>

            <div className="relative w-full h-14 bg-amber-200/90 border-y-2 border-amber-800/40 rounded-lg flex items-center px-4 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-amber-800/60" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-800/60" />

              <div
                className="absolute transition-all duration-500 flex items-center"
                style={{ left: `calc(${bridgePosition}% - 16px)` }}
              >
                <span className="text-2xl drop-shadow-xs animate-bounce">🚶‍♂️</span>
              </div>
            </div>

            <div className="text-center text-xs font-bold text-teal-900">
              點擊「低頭俯瞰橋底」一窺千米高空深谷絕景！
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={handleStepForward}
          disabled={bridgePosition >= 100}
          className="py-2.5 px-3 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 disabled:bg-stone-300 disabled:text-stone-500 transition-all flex items-center justify-center gap-1.5"
        >
          <Footprints className="w-4 h-4" />
          <span>向前漫步邁進 (+25%)</span>
        </button>

        <button
          onClick={handleToggleLookDown}
          className={`py-2.5 px-3 rounded-xl border-2 font-black text-xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
            isLookingDown
              ? "bg-amber-400 hover:bg-amber-500 text-amber-950 border-amber-600 shadow-md"
              : "bg-white hover:bg-teal-50 text-teal-950 border-teal-300"
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>{isLookingDown ? "抬頭看前方風景" : "低頭俯瞰深邃橋底！"}</span>
        </button>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-teal-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-teal-800/10 mt-2">
        <span>
          {hasWon
            ? "🎉 成功走完太平雲梯並俯瞰千米橋底，壯闊山谷一覽無遺！"
            : "漫步走完全程 (100%) 並俯瞰橋底深谷"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-teal-700 hover:text-teal-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重新走雲梯
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   7. 可可夜總會 • 搶椅子大風吹遊戲
   ========================================================================= */
export function CocoMusicalChairsGame({ onSuccess }: GameProps) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicStopped, setMusicStopped] = useState(false);
  const [seatsClaimed, setSeatsClaimed] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [statusText, setStatusText] = useState("點擊「開始播放交響樂」繞著椅子走動");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRound = () => {
    if (hasWon) return;
    setIsPlayingMusic(true);
    setMusicStopped(false);
    setStatusText("🎵 音樂播放中～大夥兒繞著草地椅子走動～🎶");

    const stopDuration = 1800 + Math.random() * 1400;
    timerRef.current = setTimeout(() => {
      setIsPlayingMusic(false);
      setMusicStopped(true);
      setStatusText("🛑 音樂停了！大風吹！快手手腳俐落點擊椅子搶座！");
    }, stopDuration);
  };

  const handleClaimSeat = () => {
    if (!musicStopped || hasWon) return;

    const nextSeats = seatsClaimed + 1;
    setSeatsClaimed(nextSeats);
    setMusicStopped(false);

    if (nextSeats >= 3) {
      setHasWon(true);
      setStatusText("🎉 太神了！涵雯與全家手腳俐落搶到了 3 張椅子！全家舒服坐著看交響樂！");
      onSuccess();
    } else {
      setStatusText(`✅ 成功搶到第 ${nextSeats} 張椅子！準備搶下一張！`);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsPlayingMusic(false);
    setMusicStopped(false);
    setSeatsClaimed(0);
    setHasWon(false);
    setStatusText("點擊「開始播放交響樂」繞著椅子走動");
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-purple-100 via-indigo-50 to-pink-100 rounded-2xl border-2 border-purple-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-purple-950 bg-white/95 px-3 py-2 rounded-xl border border-purple-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🎸 高展館草地：可可夜總會「搶椅子大風吹」</span>
        </span>
        <span className="bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-full font-bold">
          搶到椅子：{seatsClaimed} / 3 張
        </span>
      </div>

      <div className="relative w-full h-48 my-2 rounded-2xl bg-gradient-to-b from-indigo-900 via-purple-950 to-emerald-950 border border-purple-300/40 p-4 flex flex-col justify-between overflow-hidden shadow-xs">
        <div className="absolute top-2 right-4 text-xs text-amber-300 opacity-60">✨ 露天草地星光</div>

        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 bg-black/50 text-pink-300 px-2.5 py-1 rounded-lg text-xs font-mono border border-pink-500/30">
            <Music className={`w-3.5 h-3.5 ${isPlayingMusic ? "animate-spin" : ""}`} />
            <span>《可可夜總會》LIVE 交響樂演奏台</span>
          </div>

          <span className="text-xs font-mono text-amber-200">
            {isPlayingMusic ? "🎶 演奏中..." : musicStopped ? "🛑 停！快搶！" : "等候開演"}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center z-10">
          {musicStopped ? (
            <button
              onClick={handleClaimSeat}
              className="py-3 px-6 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-white font-black text-sm rounded-2xl shadow-xl border-2 border-white animate-bounce cursor-pointer flex items-center gap-2 transform active:scale-95"
            >
              <span className="text-3xl">🪑</span>
              <div className="text-left">
                <span className="block text-xs uppercase tracking-wider text-yellow-100 font-mono">
                  空椅子出現！
                </span>
                <span className="text-base font-black">手腳俐落！點我搶椅子！</span>
              </div>
            </button>
          ) : isPlayingMusic ? (
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-bounce">👨🏻‍🦱</span>
              <span className="text-2xl animate-spin" style={{ animationDuration: "3s" }}>
                🪑
              </span>
              <span className="text-3xl animate-bounce" style={{ animationDelay: "0.2s" }}>
                👩🏻
              </span>
              <span className="text-2xl animate-spin" style={{ animationDuration: "3s" }}>
                🪑
              </span>
              <span className="text-3xl animate-bounce" style={{ animationDelay: "0.4s" }}>
                👦🏻
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-white/80">
              <span className="text-3xl">🪑</span>
              <span className="text-3xl">🪑</span>
              <span className="text-3xl">🪑</span>
            </div>
          )}
        </div>

        <div className="text-center z-10">
          <p className="text-xs font-bold text-yellow-200 drop-shadow-xs">{statusText}</p>
        </div>
      </div>

      <div className="pt-1">
        {!isPlayingMusic && !musicStopped && !hasWon && (
          <button
            onClick={startRound}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Music className="w-4 h-4" />
            <span>開始播放交響樂 (大家繞著椅子轉)</span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-purple-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-purple-800/10 mt-2">
        <span>
          {hasWon
            ? "🎉 搶下 3 張椅子！全家坐滿滿，沈浸在《可可夜總會》LIVE交響樂的深深感動！"
            : "大風吹音樂停時快速點擊搶椅，搶滿 3 張！"}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-purple-700 hover:text-purple-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 再玩一次
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   8. 文華國小 • 依序出現遊戲：
   1. 樂樂折返跑 > 人物icon左右來回
   2. 爸爸玩棒球 > 打擊出去 > 守備成功
   3. 媽媽打羽球 > 漂亮扣殺得分
   4. 午餐聊天 > 爸爸媽媽跟姐姐聊天 > 樂樂抗議金句
   ========================================================================= */
export function WenhuaSchoolGame({ onSuccess }: GameProps) {
  // Stages: 1 = Shuttle Run, 2 = Baseball, 3 = Badminton, 4 = Lunch Chat
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1);

  // Stage 1: Shuttle Run (Character icon moving left and right)
  const [runnerPos, setRunnerPos] = useState<"left" | "right">("left");
  const [shuttleCount, setShuttleCount] = useState(0); // 0 to 4 (left -> right -> left -> right -> left)

  // Stage 2: Baseball (Step 2a: Hit ball -> Step 2b: Field defense)
  const [baseballStep, setBaseballStep] = useState<"ready" | "hit" | "defend_success">("ready");

  // Stage 3: Badminton
  const [badmintonStep, setBadmintonStep] = useState<"serve" | "smash_success">("serve");

  // Stage 4: Lunch Quote
  const [quoteTriggered, setQuoteTriggered] = useState(false);
  const [hasWon, setHasWon] = useState(false);

  // Shuttle run handler
  const handleShuttleRun = () => {
    const nextCount = shuttleCount + 1;
    setShuttleCount(nextCount);
    setRunnerPos(runnerPos === "left" ? "right" : "left");

    if (nextCount >= 4) {
      setTimeout(() => {
        setStage(2);
      }, 700);
    }
  };

  // Baseball handlers
  const handleHitBall = () => {
    setBaseballStep("hit");
  };

  const handleDefend = () => {
    setBaseballStep("defend_success");
    setTimeout(() => {
      setStage(3);
    }, 700);
  };

  // Badminton handlers
  const handleBadmintonSmash = () => {
    setBadmintonStep("smash_success");
    setTimeout(() => {
      setStage(4);
    }, 700);
  };

  // Lunch Quote handler
  const handleTriggerQuote = () => {
    setQuoteTriggered(true);
    setHasWon(true);
    onSuccess();
  };

  const handleReset = () => {
    setStage(1);
    setRunnerPos("left");
    setShuttleCount(0);
    setBaseballStep("ready");
    setBadmintonStep("serve");
    setQuoteTriggered(false);
    setHasWon(false);
  };

  return (
    <div className="relative w-full min-h-[350px] bg-gradient-to-b from-rose-100 via-amber-50 to-emerald-100 rounded-2xl border-2 border-rose-800/20 overflow-hidden select-none p-4 flex flex-col justify-between shadow-inner">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-rose-950 bg-white/95 px-3 py-2 rounded-xl border border-rose-800/10 z-10 shadow-2xs">
        <span className="flex items-center gap-1.5 font-sans font-black">
          <span>🏫 無限劇團運動會：抗議金句</span>
        </span>
        <span className="bg-rose-100 text-rose-900 px-2.5 py-0.5 rounded-full font-bold">
          當前項目：{stage === 1 ? "1. 樂樂折返跑" : stage === 2 ? "2. 爸爸玩棒球" : stage === 3 ? "3. 媽媽打羽球" : "4. 午餐姊姊爭奪戰"}
        </span>
      </div>

      {/* Main Stage Display */}
      <div className="my-2 p-4 bg-white/90 rounded-2xl border border-rose-200 min-h-[220px] flex flex-col justify-between">
        {/* Stage 1: Lele Shuttle Run with Left-Right Moving Character Icon */}
        {stage === 1 && (
          <div className="flex-1 flex flex-col justify-between space-y-3 animate-in fade-in">
            <div className="flex justify-between items-center border-b border-rose-100 pb-2">
              <span className="text-xs font-black text-rose-950">
                🏃‍♂️ 樂樂折返跑接力
              </span>
              <span className="text-xs font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                折返完成：{shuttleCount} / 4 次
              </span>
            </div>

            {/* Track with Left and Right Cones/Flags */}
            <div className="relative w-full h-20 bg-rose-50 rounded-xl border-2 border-dashed border-rose-300 flex items-center px-6 overflow-hidden">
              {/* Left Flag */}
              <div className="absolute left-4 flex flex-col items-center">
                <span className="text-2xl">🚩</span>
                <span className="text-[10px] font-mono font-bold text-rose-800">左折返點</span>
              </div>

              {/* Right Flag */}
              <div className="absolute right-4 flex flex-col items-center">
                <span className="text-2xl">🚩</span>
                <span className="text-[10px] font-mono font-bold text-rose-800">右折返點</span>
              </div>

              {/* Character Icon moving left <-> right */}
              <div
                className={`absolute transition-all duration-500 ease-in-out flex flex-col items-center ${
                  runnerPos === "left" ? "left-14" : "right-14"
                }`}
              >
                <span className="text-3xl drop-shadow-xs animate-bounce">👦🏻💨</span>
                <span className="text-[10px] font-bold bg-white px-1.5 py-0.2 rounded-md shadow-2xs text-rose-900">
                  樂樂衝刺
                </span>
              </div>
            </div>

            <button
              onClick={handleShuttleRun}
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <span>🏃‍♂️ 點擊衝刺往{runnerPos === "left" ? "【右旗標】" : "【左旗標】"}折返！</span>
            </button>
          </div>
        )}

        {/* Stage 2: Dad Baseball (Hit ball -> Field defense) */}
        {stage === 2 && (
          <div className="flex-1 flex flex-col justify-between space-y-3 animate-in fade-in">
            <div className="flex justify-between items-center border-b border-rose-100 pb-2">
              <span className="text-xs font-black text-blue-950">
                ⚾ 爸爸玩棒球
              </span>
              <span className="text-xs font-mono font-bold bg-blue-100 text-blue-900 px-2 py-0.5 rounded-md">
                {baseballStep === "ready" ? "等候打擊" : baseballStep === "hit" ? "飛球守備中" : "守備成功！"}
              </span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-2">
              {baseballStep === "ready" ? (
                <div className="text-center space-y-2">
                  <span className="text-4xl animate-bounce">⚾👨🏻‍🦱🏏</span>
                  <p className="text-xs font-bold text-blue-900">
                    投手投出好球！爸爸就定位準備揮棒！
                  </p>
                  <button
                    onClick={handleHitBall}
                    className="py-2.5 px-6 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all"
                  >
                    💥 揮棒！打擊出去！
                  </button>
                </div>
              ) : baseballStep === "hit" ? (
                <div className="text-center space-y-2">
                  <span className="text-4xl animate-pulse">⚾💨💨🧤</span>
                  <p className="text-xs font-bold text-amber-900">
                    棒球高高飛向外野！快手手套就定位接殺！
                  </p>
                  <button
                    onClick={handleDefend}
                    className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all"
                  >
                    🧤 手套接球！守備成功！
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-1 animate-in zoom-in-95">
                  <span className="text-4xl">🏆🧤✨</span>
                  <h4 className="text-sm font-black text-emerald-950">
                    漂亮接殺！守備成功！爸爸球技大發威！
                  </h4>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 3: Mom Badminton */}
        {stage === 3 && (
          <div className="flex-1 flex flex-col justify-between space-y-3 animate-in fade-in">
            <div className="flex justify-between items-center border-b border-rose-100 pb-2">
              <span className="text-xs font-black text-emerald-950">
                🏸 媽媽打羽球
              </span>
              <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md">
                {badmintonStep === "serve" ? "準備發球" : "扣殺得分！"}
              </span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-2 text-center">
              {badmintonStep === "serve" ? (
                <>
                  <span className="text-4xl animate-bounce">🏸👩🏻✨</span>
                  <p className="text-xs font-bold text-emerald-900">
                    媽媽活動筋骨，反手高遠球發出！對手回擊高吊球！
                  </p>
                  <button
                    onClick={handleBadmintonSmash}
                    className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-xs cursor-pointer active:scale-95 transition-all"
                  >
                    💥 躍起反手殺球得分！
                  </button>
                </>
              ) : (
                <div className="text-center space-y-1 animate-in zoom-in-95">
                  <span className="text-4xl">🏸🔥👏</span>
                  <h4 className="text-sm font-black text-emerald-950">
                    漂亮扣殺得分！媽媽全身流汗大伸展！
                  </h4>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 4: Lunch Conversation & Lele's hilarious complaint */}
        {stage === 4 && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-3 py-1 animate-in fade-in">
            <div className="flex items-center gap-3 bg-amber-50 p-2.5 rounded-xl border border-amber-200 w-full">
              <span className="text-3xl">🍲👧👩🏻👨🏻</span>
              <div className="text-left">
                <span className="text-xs font-mono font-bold text-amber-900">
                  午餐時間：爸爸媽媽正熱絡跟高中姐姐聊大學科系聊個不停...
                </span>
                <p className="text-xs text-amber-950 font-sans mt-0.5">
                  樂樂在旁邊插不上話，越聽越著急，快要受不了啦！
                </p>
              </div>
            </div>

            {!quoteTriggered ? (
              <button
                onClick={handleTriggerQuote}
                className="w-full py-3 px-4 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-black text-xs rounded-xl shadow-md cursor-pointer animate-pulse active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>😤 樂樂忍無可忍！插腰大聲抗議！</span>
              </button>
            ) : (
              <div className="w-full p-4 rounded-2xl bg-gradient-to-r from-rose-100 via-amber-100 to-orange-100 border-2 border-rose-300 text-center space-y-2 shadow-xs animate-in zoom-in-95">
                <span className="text-4xl">🧒🏻💬💥</span>
                <h4 className="text-base font-black text-rose-950 tracking-tight">
                  「我是找姊姊來跟我聊天的，不是跟你們聊天！」
                </h4>
                <p className="text-xs font-bold text-rose-800">
                  全場全體笑翻！
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs font-mono text-rose-900/80 bg-white/95 px-3 py-1.5 rounded-xl border border-rose-800/10">
        <span>
          {hasWon
            ? "🎉 無限劇團運動會滿頭大汗，樂樂金句逗樂全場，中秋連假完美落幕！"
            : `階段 ${stage} / 4 進行中`}
        </span>
        {hasWon && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-rose-700 hover:text-rose-950 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 重新體驗
          </button>
        )}
      </div>
    </div>
  );
}
