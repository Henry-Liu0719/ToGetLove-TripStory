import React, { useState } from "react";
import { Trip, TravelStop } from "../types";
import { X, Plus, Sparkles, MapPin, Calendar, Heart } from "lucide-react";

interface NewTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTrip: (newTrip: Trip) => void;
}

export default function NewTripModal({
  isOpen,
  onClose,
  onAddTrip,
}: NewTripModalProps) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [region, setRegion] = useState("宜蘭");
  const [dateRange, setDateRange] = useState("2026.08.01 - 2026.08.02");
  const [coverEmoji, setCoverEmoji] = useState("🏕️");
  const [summary, setSummary] = useState("");
  const [firstStopTitle, setFirstStopTitle] = useState("");
  const [firstStopDesc, setFirstStopDesc] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTripId = "custom_" + Date.now();
    const stopId1 = newTripId + "_stop1";

    const initialStop: TravelStop = {
      id: stopId1,
      day: 1,
      title: firstStopTitle.trim() || "旅程啟程第一站",
      subtitle: "啟程精彩第一站",
      timeLabel: "上午 09:30",
      location: `${region} 景點秘境`,
      emoji: coverEmoji,
      description:
        firstStopDesc.trim() ||
        "滿懷期待地踏上這趟嶄新的冒險之旅，路上天氣晴朗，沿途記錄下美好的景致與歡笑！",
      gameTitle: "旅行尋寶遊戲",
      gameInstruction: "點擊畫面收集屬於這趟旅行的獨家紀念，開啟快樂回憶！",
    };

    const newTrip: Trip = {
      id: newTripId,
      title: title.trim(),
      subtitle: subtitle.trim() || "探索台灣的美好家庭時光",
      dateRange: dateRange.trim(),
      location: `${region} 縣`,
      coverEmoji: coverEmoji,
      coverBg: "from-amber-500 via-orange-500 to-rose-500",
      region: region.trim(),
      season: "精彩回憶",
      tags: [region.trim(), "家庭旅行", "旅遊隨筆"],
      author: "樂樂一家人",
      weather: "☀️ 晴朗快樂 26°C",
      mood: "🥳 滿心期待與歡笑",
      summary:
        summary.trim() ||
        "這是一篇剛記錄下的嶄新旅遊日記！未來的日子裡，我們將繼續邁開步伐，走遍台灣的各個美麗角落，留下一頁頁溫暖的回憶手札。",
      days: [
        {
          day: 1,
          dateLabel: dateRange.split("-")[0]?.trim() || "2026年",
          title: "啟程探險與驚喜初體驗",
        },
      ],
      stops: [initialStop],
      stampsConfig: {
        [stopId1]: {
          title: `${region}探險家`,
          desc: `解鎖「${title.trim()}」旅遊紀念`,
          emoji: coverEmoji,
          color: "from-amber-400 to-orange-600",
          day: 1,
        },
      },
      blogPost: {
        intro: summary.trim() || "歡迎閱讀我們最新新增的旅遊日記文章！",
        highlights: [
          `解鎖${region}當地獨特美景與歷史`,
          "溫馨美味的家庭聚餐與點心時間",
          "手做 DIY 與在地人文體驗",
        ],
        reflections: [
          {
            author: "樂樂一家",
            role: "旅遊日誌作者",
            avatar: coverEmoji,
            quote: "每一次的出發，都是家庭最棒的養分與珍貴回憶！",
          },
        ],
        gallery: [
          {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            caption: "微風拂過的綺麗景色",
            tag: "風景",
          },
        ],
        tips: ["出發前記得檢查即時天氣與路況。", "準備好相機與愉快的心情！"],
      },
    };

    onAddTrip(newTrip);
    onClose();
  };

  const emojiOptions = ["🏕️", "🌊", "🌲", "🌸", "♨️", "🧗‍♀️", "🍓", "🎈", "🚗", "⛵"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#faf7f2] rounded-3xl border border-amber-900/20 shadow-2xl w-full max-w-lg p-6 space-y-5 relative max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-amber-900/60 hover:text-amber-950 rounded-full hover:bg-amber-200/50 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-xs font-mono font-bold text-orange-800 bg-orange-100/80 px-2.5 py-0.5 rounded-full border border-orange-200 inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            新增旅遊隨筆日記
          </span>
          <h2 className="text-xl font-black text-amber-950">
            ✍️ 添加新的旅行記憶手札
          </h2>
          <p className="text-xs text-amber-900/60 font-sans">
            無需後台，寫下旅程標題與簡介，即可加入部落格選單切換閱讀！
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Cover Emoji */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-amber-950 block">
              選擇旅程代表 Emoji 圖示:
            </label>
            <div className="flex flex-wrap gap-2">
              {emojiOptions.map((e) => (
                <button
                  type="button"
                  key={e}
                  onClick={() => setCoverEmoji(e)}
                  className={`w-9 h-9 rounded-xl text-xl flex items-center justify-center border transition-all cursor-pointer ${
                    coverEmoji === e
                      ? "bg-amber-200 border-amber-900 shadow-2xs scale-105"
                      : "bg-white border-amber-900/10 hover:bg-amber-100/50"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-2">
            <div>
              <label className="text-xs font-bold text-amber-950 block mb-1">
                旅程名稱 (例如：2026 夏季南投清境農場高山遊):
              </label>
              <input
                type="text"
                required
                placeholder="2026 夏季南投清境高山之旅"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-amber-950 block mb-1">
                副標題 / 主題短語:
              </label>
              <input
                type="text"
                placeholder="高山青青草原綿羊餵食與星空觀星"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans"
              />
            </div>
          </div>

          {/* Region & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-amber-950 block mb-1">
                旅遊縣市地區:
              </label>
              <input
                type="text"
                placeholder="南投"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-amber-950 block mb-1">
                旅行日期區間:
              </label>
              <input
                type="text"
                placeholder="2026.08.01 - 2026.08.02"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans"
              />
            </div>
          </div>

          {/* Summary text */}
          <div>
            <label className="text-xs font-bold text-amber-950 block mb-1">
              旅遊日誌短評摘要:
            </label>
            <textarea
              rows={3}
              placeholder="這次我們來到清境農場，空氣涼爽、綿羊超級可愛！夕陽西下時遠眺高山雲海..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans resize-none"
            />
          </div>

          {/* First Stop Title */}
          <div>
            <label className="text-xs font-bold text-amber-950 block mb-1">
              第一站景點名稱 (預設):
            </label>
            <input
              type="text"
              placeholder="清境農場綿羊城堡"
              value={firstStopTitle}
              onChange={(e) => setFirstStopTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 rounded-xl border border-amber-900/15 bg-white text-amber-900 font-bold text-xs hover:bg-amber-100/50 transition-all cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="py-2 px-5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs transition-all cursor-pointer"
            >
              🚀 加入部落格日記目錄
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
