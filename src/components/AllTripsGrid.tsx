import React, { useState } from "react";
import { Trip } from "../types";
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  PlusCircle,
  Compass,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Smile,
} from "lucide-react";

interface AllTripsGridProps {
  trips: Trip[];
  activeTripId: string;
  onSelectTrip: (tripId: string, mode?: "interactive" | "blog") => void;
  unlockedStamps: Record<string, boolean>;
  onOpenNewTripModal: () => void;
}

export default function AllTripsGrid({
  trips,
  activeTripId,
  onSelectTrip,
  unlockedStamps,
  onOpenNewTripModal,
}: AllTripsGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("全部");

  // Get unique regions
  const regions = [
    "全部",
    ...Array.from(new Set(trips.map((t) => t.region))),
  ];

  // Filter trips
  const filteredTrips = trips.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesRegion =
      selectedRegion === "全部" || t.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  // Calculate total stats
  const totalDays = trips.reduce((acc, t) => acc + t.days.length, 0);
  const totalStops = trips.reduce((acc, t) => acc + t.stops.length, 0);
  const unlockedCount = Object.values(unlockedStamps).filter(Boolean).length;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Blog Directory Hero Banner */}
      <section className="bg-white rounded-3xl p-6 md:p-10 border border-amber-900/10 shadow-xs relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="text-xs font-mono font-bold text-amber-900/60 uppercase tracking-widest flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-orange-600" />
            樂樂家族 • 旅遊日記與隨筆彙整
          </span>

          <h1 className="text-2xl md:text-4xl font-black text-amber-950 tracking-tight leading-tight">
            📚 精彩旅遊記憶庫與冒險足跡
          </h1>

          <p className="text-xs md:text-sm text-amber-900/80 leading-relaxed font-sans">
            歡迎來到樂樂家的旅遊部落格選單！這裡紀錄了每一次全家出遊的點點滴滴，點擊下方任何一篇旅程故事，即可瀏覽精彩日記專欄或體驗獨家互動小遊戲！
          </p>
        </div>

        {/* Aggregate Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-amber-900/10 font-sans">
          <div className="bg-[#faf7f2] p-3 rounded-2xl border border-amber-900/5 text-center">
            <span className="text-xl font-black text-amber-950 block">
              {trips.length} 篇
            </span>
            <span className="text-[10px] font-mono text-amber-900/60 block">
              旅遊專輯日記
            </span>
          </div>

          <div className="bg-[#faf7f2] p-3 rounded-2xl border border-amber-900/5 text-center">
            <span className="text-xl font-black text-amber-950 block">
              {totalDays} 天
            </span>
            <span className="text-[10px] font-mono text-amber-900/60 block">
              累積回憶天數
            </span>
          </div>

          <div className="bg-[#faf7f2] p-3 rounded-2xl border border-amber-900/5 text-center">
            <span className="text-xl font-black text-amber-950 block">
              {totalStops} 個
            </span>
            <span className="text-[10px] font-mono text-amber-900/60 block">
              景點歷史足跡
            </span>
          </div>

          <div className="bg-[#faf7f2] p-3 rounded-2xl border border-amber-900/5 text-center">
            <span className="text-xl font-black text-amber-950 block text-orange-600">
              {unlockedCount} 個
            </span>
            <span className="text-[10px] font-mono text-amber-900/60 block">
              收集冒險印章
            </span>
          </div>
        </div>
      </section>

      {/* Search Bar & Region Selector Controls */}
      <section className="bg-white rounded-3xl p-4 md:p-6 border border-amber-900/10 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-900/40" />
            <input
              type="text"
              placeholder="搜尋景點、旅程名稱、標籤..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-2xl bg-[#faf7f2] border border-amber-900/15 focus:outline-none focus:border-orange-500 font-sans"
            />
          </div>

          {/* Region Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-mono text-amber-900/50 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" />
              地區篩選:
            </span>
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedRegion === reg
                    ? "bg-amber-900 text-amber-50 shadow-2xs"
                    : "bg-[#faf7f2] hover:bg-amber-100 text-amber-900/70"
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          {/* Add New Memory Button */}
          <button
            onClick={onOpenNewTripModal}
            className="w-full md:w-auto py-2 px-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>新增旅遊隨筆草稿</span>
          </button>
        </div>
      </section>

      {/* Trips Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-mono font-bold text-amber-900/60 uppercase tracking-wider">
            顯示 {filteredTrips.length} 篇旅遊文章
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTrips.map((trip) => {
            const isCurrentActive = trip.id === activeTripId;

            return (
              <div
                key={trip.id}
                className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md relative group ${
                  isCurrentActive
                    ? "border-orange-500 ring-2 ring-orange-500/20"
                    : "border-amber-900/10 hover:border-amber-900/25"
                }`}
              >
                {/* Header Gradient Banner */}
                <div
                  className={`p-5 md:p-6 bg-gradient-to-br ${trip.coverBg} text-white space-y-3 relative`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="bg-black/20 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
                      📅 {trip.dateRange}
                    </span>
                    <span className="bg-black/20 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20 font-bold">
                      📍 {trip.region}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-4xl select-none">{trip.coverEmoji}</div>
                    <h3 className="text-lg md:text-xl font-black leading-snug">
                      {trip.title}
                    </h3>
                    <p className="text-xs text-white/90 line-clamp-1 font-sans">
                      {trip.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Body & Summary */}
                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs text-amber-950/80 line-clamp-3 font-sans leading-relaxed">
                      {trip.summary}
                    </p>

                    {/* Timeline stops preview chips */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono text-amber-900/50 block font-bold">
                        🗺️ 景點歷史路線 ({trip.stops.length} 個足跡):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {trip.stops.slice(0, 4).map((s) => (
                          <span
                            key={s.id}
                            className="text-[10px] font-mono font-bold bg-[#faf7f2] text-amber-900/80 px-2 py-0.5 rounded-lg border border-amber-900/10 flex items-center gap-1"
                          >
                            <span>{s.emoji}</span>
                            <span>{s.title}</span>
                          </span>
                        ))}
                        {trip.stops.length > 4 && (
                          <span className="text-[10px] font-mono text-amber-900/40 px-1.5 py-0.5">
                            +{trip.stops.length - 4} ...
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-amber-900/5 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectTrip(trip.id, "blog")}
                      className="py-2 px-3.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-xs transition-all flex items-center gap-1.5 cursor-pointer border border-amber-900/10"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>閱讀專欄</span>
                    </button>

                    <button
                      onClick={() => onSelectTrip(trip.id, "interactive")}
                      className="py-2 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>玩小遊戲</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
