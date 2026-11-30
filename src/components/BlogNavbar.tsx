import React, { useState } from "react";
import { Trip } from "../types";
import {
  BookOpen,
  MapPin,
  Compass,
  PlusCircle,
  ChevronDown,
  Sparkles,
  Calendar,
  Grid,
  Map,
  CheckCircle2,
} from "lucide-react";

interface BlogNavbarProps {
  trips: Trip[];
  activeTrip: Trip;
  onSelectTrip: (tripId: string) => void;
  viewMode: "interactive" | "blog" | "grid";
  onChangeViewMode: (mode: "interactive" | "blog" | "grid") => void;
  onOpenNewTripModal: () => void;
}

export default function BlogNavbar({
  trips,
  activeTrip,
  onSelectTrip,
  viewMode,
  onChangeViewMode,
  onOpenNewTripModal,
}: BlogNavbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full bg-[#faf7f2]/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs">
      {/* Top Tape Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />

      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 border border-amber-900/15 flex items-center justify-center text-xl shadow-xs">
            🎒
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black tracking-tight text-amber-950 font-sans">
                兔貢樂家庭旅遊冒險互動式故事書
              </span>
              <span className="text-xs font-mono font-extrabold bg-amber-200/60 text-amber-950 px-1.5 py-0.2 rounded-md">
                Blog
              </span>
            </div>
            <p className="text-xs text-amber-900/70 font-mono hidden sm:block">
              記錄親子足跡 • 旅遊隨筆與互動遊戲誌
            </p>
          </div>
        </div>

        {/* Center: Trip Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-white hover:bg-amber-50/80 text-amber-950 border border-amber-900/15 px-3.5 py-1.5 rounded-2xl shadow-2xs font-extrabold text-sm transition-all cursor-pointer"
            id="trip-selector-dropdown-btn"
          >
            <span className="text-lg">{activeTrip.coverEmoji}</span>
            <span className="max-w-[150px] sm:max-w-[220px] truncate">
              {activeTrip.title}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-amber-900/60 transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <>
              {/* Overlay backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsDropdownOpen(false)}
              />

              <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-amber-900/15 shadow-xl z-50 p-2 space-y-1 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-2 border-b border-amber-900/5 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-900/60 uppercase tracking-wider">
                    🧭 選擇旅遊日記目錄
                  </span>
                  <span className="text-xs font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-900/10">
                    共 {trips.length} 篇旅程
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {trips.map((t) => {
                    const isCurrent = t.id === activeTrip.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          onSelectTrip(t.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                          isCurrent
                            ? "bg-amber-50 border-orange-500 shadow-2xs font-bold"
                            : "bg-white hover:bg-amber-50/50 border-transparent text-amber-950/80"
                        }`}
                      >
                        <span className="text-2xl shrink-0 p-1 bg-stone-50 rounded-lg border border-stone-200/60">
                          {t.coverEmoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-sm font-bold text-amber-950 truncate">
                              {t.title}
                            </span>
                            {isCurrent && (
                              <span className="text-xs bg-orange-600 text-white font-mono px-1.5 py-0.2 rounded-md shrink-0">
                                閱讀中
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-amber-900/70 line-clamp-1 mt-0.5">
                            {t.subtitle}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs font-mono text-amber-900/60">
                            <span>📅 {t.dateRange}</span>
                            <span>•</span>
                            <span>📍 {t.region}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Add New Trip Draft Option */}
                <div className="pt-1 border-t border-amber-900/5">
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      onOpenNewTripModal();
                    }}
                    className="w-full p-2 rounded-xl bg-orange-50 hover:bg-orange-100/80 text-orange-900 font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-orange-200"
                  >
                    <PlusCircle className="w-4 h-4 text-orange-600" />
                    <span>新增一筆旅遊回憶草稿...</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: View Mode Toggle Tabs */}
        <div className="flex items-center gap-1 bg-amber-200/40 p-1 rounded-2xl border border-amber-900/10 text-xs">
          <button
            onClick={() => onChangeViewMode("interactive")}
            className={`px-2.5 py-1.5 rounded-xl font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
              viewMode === "interactive"
                ? "bg-amber-900 text-amber-50 shadow-xs"
                : "text-amber-900/70 hover:text-amber-950"
            }`}
            title="互動關卡與地圖"
          >
            <Map className="w-3.5 h-3.5" />
            <span className="hidden md:inline">互動地圖與遊戲</span>
            <span className="md:hidden">遊戲</span>
          </button>

          <button
            onClick={() => onChangeViewMode("blog")}
            className={`px-2.5 py-1.5 rounded-xl font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
              viewMode === "blog"
                ? "bg-amber-900 text-amber-50 shadow-xs"
                : "text-amber-900/70 hover:text-amber-950"
            }`}
            title="日記文章閱讀模式"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden md:inline">日記圖文專欄</span>
            <span className="md:hidden">文章</span>
          </button>

          <button
            onClick={() => onChangeViewMode("grid")}
            className={`px-2.5 py-1.5 rounded-xl font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
              viewMode === "grid"
                ? "bg-amber-900 text-amber-50 shadow-xs"
                : "text-amber-900/70 hover:text-amber-950"
            }`}
            title="全站日誌總覽"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden md:inline">所有旅程總覽</span>
            <span className="md:hidden">總覽</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
