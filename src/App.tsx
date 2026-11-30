import React, { useState, useEffect } from "react";
import { defaultTrips } from "./tripsData";
import { Trip, TravelStop } from "./types";
import InteractiveMap from "./components/InteractiveMap";
import BlogNavbar from "./components/BlogNavbar";
import BlogView from "./components/BlogView";
import AllTripsGrid from "./components/AllTripsGrid";
import NewTripModal from "./components/NewTripModal";
import { GenericStopGame } from "./components/GenericStopGame";
import {
  ButterflyGame,
  BeachGame,
  ExhibitionGame,
  BeetleGame,
  XiaoyeliuGame,
  CampsiteGame,
} from "./components/MiniGames";
import {
  DuliGame,
  SupermarketGame,
  LuyeRescueGame,
  TentDisasterGame,
} from "./components/MiniGamesDay2";
import {
  QingjingSheepGame,
  MeifengGame,
  LanshanTubGame,
  HehuanEastGame,
  SongxuelouMoonGame,
  HehuanJianfengGame,
  BaiguoshanSlideGame,
} from "./components/MiniGamesQingjing";
import {
  ZhuqiPairMatchingGame,
  HiddenCampsiteGame,
  StoneLotusMathGame,
  TaipingFoodTastingGame,
  EgretFlightSteeringGame,
  TaipingSkybridgeGame,
  CocoMusicalChairsGame,
  WenhuaSchoolGame,
} from "./components/MiniGamesMeishan";
import {
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Trophy,
  Compass,
  ChevronRight,
  ChevronLeft,
  Award,
  ArrowRight,
  RotateCcw,
  PartyPopper,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [trips, setTrips] = useState<Trip[]>(defaultTrips);
  const [activeTripId, setActiveTripId] = useState<string>("meishan2026");
  const [viewMode, setViewMode] = useState<"interactive" | "blog" | "grid">("interactive");
  const [activeDay, setActiveDay] = useState<number>(1);
  const [activeStopId, setActiveStopId] = useState<string>("zhuqi_park");
  const [isNewTripModalOpen, setIsNewTripModalOpen] = useState(false);
  const [unlockedStamps, setUnlockedStamps] = useState<Record<string, boolean>>({
    nvnaishan: false,
    huayuan: false,
    exhibition: false,
    jinzun: false,
    xiaoyeliu: false,
    shanhailian: false,
    duli: false,
    supermarket: false,
    luye: false,
    campsitedisaster: false,
  });

  // Load stored custom trips & unlocked stamps on mount
  useEffect(() => {
    try {
      const storedStamps = localStorage.getItem("taitung_unlocked_stamps");
      if (storedStamps) {
        setUnlockedStamps(JSON.parse(storedStamps));
      }

      const customTripsJson = localStorage.getItem("custom_trips");
      if (customTripsJson) {
        const customTrips: Trip[] = JSON.parse(customTripsJson);
        setTrips([...defaultTrips, ...customTrips]);
      }
    } catch (e) {
      console.error("Failed to load state from localStorage", e);
    }
  }, []);

  const activeTrip = trips.find((t) => t.id === activeTripId) || trips[0];

  const handleSelectTrip = (tripId: string, mode?: "interactive" | "blog") => {
    setActiveTripId(tripId);
    const targetTrip = trips.find((t) => t.id === tripId) || trips[0];
    setActiveDay(1);
    if (targetTrip.stops.length > 0) {
      setActiveStopId(targetTrip.stops[0].id);
    }
    if (mode) {
      setViewMode(mode);
    }
  };

  const handleSelectDay = (day: number) => {
    setActiveDay(day);
    const stopsOfDay = activeTrip.stops.filter((s) => s.day === day);
    if (stopsOfDay.length > 0) {
      setActiveStopId(stopsOfDay[0].id);
    }
  };

  const handleSelectStop = (id: string) => {
    setActiveStopId(id);
    const foundStop = activeTrip.stops.find((s) => s.id === id);
    if (foundStop && foundStop.day !== activeDay) {
      setActiveDay(foundStop.day);
    }
  };

  const handleSelectStampAndGoToGame = (stopId: string) => {
    handleSelectStop(stopId);
    setViewMode("interactive");
    setTimeout(() => {
      const cardElement = document.getElementById("diary-stop-card");
      if (cardElement) {
        cardElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const handleUnlockStamp = (stopId: string) => {
    setUnlockedStamps((prev) => {
      const next = { ...prev, [stopId]: true };
      localStorage.setItem("taitung_unlocked_stamps", JSON.stringify(next));
      return next;
    });
  };

  const handleResetStamp = (stopId: string) => {
    setUnlockedStamps((prev) => {
      const next = { ...prev, [stopId]: false };
      localStorage.setItem("taitung_unlocked_stamps", JSON.stringify(next));
      return next;
    });
  };

  const handleProceedToNextStop = () => {
    const globalIndex = activeTrip.stops.findIndex((s) => s.id === activeStopId);
    if (globalIndex === -1) return;
    const nextIndex = (globalIndex + 1) % activeTrip.stops.length;
    const nextStop = activeTrip.stops[nextIndex];

    if (nextStop.day !== activeDay) {
      setActiveDay(nextStop.day);
    }
    setActiveStopId(nextStop.id);

    // Smooth scroll down to article/story card
    setTimeout(() => {
      const cardElement = document.getElementById("diary-stop-card");
      if (cardElement) {
        cardElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const handleAddTrip = (newTrip: Trip) => {
    const updated = [newTrip, ...trips];
    setTrips(updated);
    setActiveTripId(newTrip.id);
    setActiveDay(1);
    if (newTrip.stops.length > 0) {
      setActiveStopId(newTrip.stops[0].id);
    }
    setViewMode("interactive");

    try {
      const customOnly = updated.filter(
        (t) => !defaultTrips.some((dt) => dt.id === t.id)
      );
      localStorage.setItem("custom_trips", JSON.stringify(customOnly));
    } catch (e) {
      console.error(e);
    }
  };

  const getNextStopInfo = () => {
    const globalIndex = activeTrip.stops.findIndex((s) => s.id === activeStopId);
    if (globalIndex === -1) return null;
    const nextIndex = (globalIndex + 1) % activeTrip.stops.length;
    return activeTrip.stops[nextIndex];
  };

  const filteredStops = activeTrip.stops.filter((s) => s.day === activeDay);
  const currentStop =
    activeTrip.stops.find((s) => s.id === activeStopId) || activeTrip.stops[0] || {
      id: "empty",
      day: 1,
      title: "尚未新增景點",
      subtitle: "",
      timeLabel: "",
      location: "",
      emoji: "📍",
      description: "這是一個新的行程紀錄。",
      gameTitle: "旅行闖關",
      gameInstruction: "點擊畫布進行遊戲",
    };

  const currentIndex = filteredStops.findIndex((s) => s.id === activeStopId);

  const handleNext = () => {
    if (filteredStops.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredStops.length;
    setActiveStopId(filteredStops[nextIdx].id);
  };

  const handlePrev = () => {
    if (filteredStops.length === 0) return;
    const prevIdx =
      (currentIndex - 1 + filteredStops.length) % filteredStops.length;
    setActiveStopId(filteredStops[prevIdx].id);
  };

  const currentStampsConfig = activeTrip.stampsConfig || {};
  const totalUnlockedInTrip = Object.keys(currentStampsConfig).filter(
    (key) => unlockedStamps[key]
  ).length;
  const totalStampsInTrip = Object.keys(currentStampsConfig).length;

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-amber-950 flex flex-col antialiased">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#8b5a2b_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03] pointer-events-none" />

      {/* Top Navbar with Trip Selector Dropdown & View Mode Switcher */}
      <BlogNavbar
        trips={trips}
        activeTrip={activeTrip}
        onSelectTrip={handleSelectTrip}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onOpenNewTripModal={() => setIsNewTripModalOpen(true)}
      />

      {/* VIEW MODE 1: All Trips Grid / Blog Library */}
      {viewMode === "grid" && (
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-8">
          <AllTripsGrid
            trips={trips}
            activeTripId={activeTripId}
            onSelectTrip={handleSelectTrip}
            unlockedStamps={unlockedStamps}
            onOpenNewTripModal={() => setIsNewTripModalOpen(true)}
          />
        </main>
      )}

      {/* VIEW MODE 2: Blog Article Mode */}
      {viewMode === "blog" && (
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-8">
          <BlogView
            trip={activeTrip}
            unlockedStamps={unlockedStamps}
            onSwitchToInteractive={(stopId) => {
              if (stopId) setActiveStopId(stopId);
              setViewMode("interactive");
            }}
          />
        </main>
      )}

      {/* VIEW MODE 3: Interactive Journey Map & Games Mode */}
      {viewMode === "interactive" && (
        <>
          {/* Retro Hero Banner */}
          <header className="relative w-full py-6 px-4 text-center border-b border-amber-900/10 bg-[#faf7f2]/90 backdrop-blur-md shadow-xs shrink-0">
            <div className="max-w-4xl mx-auto space-y-2">
              <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-amber-900/60 tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                <span>{activeTrip.dateRange}</span>
                <span>•</span>
                <Compass
                  className="w-3.5 h-3.5 animate-spin"
                  style={{ animationDuration: "20s" }}
                />
                <span>{activeTrip.location}</span>
              </div>

              {/* Day Selector Buttons */}
              <div className="flex justify-center gap-2 pt-2 flex-wrap">
                {activeTrip.days.map((d) => (
                  <button
                    key={d.day}
                    onClick={() => handleSelectDay(d.day)}
                    className={`px-3.5 py-1.5 rounded-2xl font-extrabold text-xs transition-all border-2 cursor-pointer flex items-center gap-1 ${
                      activeDay === d.day
                        ? "bg-amber-100 text-amber-950 border-amber-900/40 shadow-xs"
                        : "bg-white/60 text-amber-900/60 border-transparent hover:bg-white hover:text-amber-950"
                    }`}
                  >
                    📅 第 {d.day} 天 ({d.dateLabel})
                  </button>
                ))}
              </div>

              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-amber-950 flex justify-center items-center gap-2 pt-1">
                {activeTrip.coverEmoji} {activeTrip.title} 🎒
              </h1>

              <p className="text-xs md:text-sm text-amber-900/75 max-w-xl mx-auto leading-relaxed font-sans">
                {activeTrip.subtitle}。點擊地圖上的冒險足跡，閱讀真實家庭日記，玩玩互動小遊戲收集解鎖專屬旅行印章！
              </p>
            </div>
          </header>

          {/* Main Workspace Layout Container */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (5/12 width) - Interactive Route Map and Timeline navigation */}
            <section className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
              {/* Map widget */}
              <InteractiveMap
                tripId={activeTrip.id}
                allStops={activeTrip.stops}
                stops={filteredStops}
                activeStopId={activeStopId}
                onSelectStop={handleSelectStop}
                activeDay={activeDay}
                onSelectDay={handleSelectDay}
              />

              {/* Quick Timeline Navigation List */}
              <div className="bg-white rounded-3xl border border-amber-900/10 p-4 shadow-sm space-y-3">
                <span className="text-xs font-mono font-bold text-amber-900/50 uppercase tracking-wider flex justify-between items-center">
                  <span>🧭 第 {activeDay} 天景點時間軸</span>
                  <span className="text-xs text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-900/5">
                    {filteredStops.length} 個足跡
                  </span>
                </span>
                <div className="space-y-1.5">
                  {filteredStops.map((stop) => {
                    const isActive = stop.id === activeStopId;
                    const isWon = unlockedStamps[stop.id];
                    return (
                      <button
                        key={stop.id}
                        onClick={() => handleSelectStop(stop.id)}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isActive
                            ? "bg-amber-50 border-orange-500 shadow-2xs font-bold scale-[1.01]"
                            : "bg-amber-50/10 hover:bg-amber-50/50 border-transparent text-amber-950/80"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg leading-none shrink-0">
                            {stop.emoji}
                          </span>
                          <div className="min-w-0">
                            <span className="block text-sm font-bold truncate leading-tight">
                              {stop.title}
                            </span>
                            <span className="block text-xs text-amber-900/60 font-mono truncate">
                              {stop.timeLabel} •{" "}
                              {stop.location.split(" ")[1] || stop.location}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {isWon ? (
                            <span className="text-xs bg-green-100 text-green-800 font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                              已解鎖
                            </span>
                          ) : (
                            <span className="text-xs bg-amber-100 text-amber-900/60 font-mono px-1.5 py-0.5 rounded-full">
                              未解鎖
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right Column (7/12 width) - Narrative Notebook and Game Canvas */}
            <section className="lg:col-span-7 space-y-6">
              <div className="space-y-6 scroll-mt-20" id="diary-stop-card">
                {/* Journal Book layout */}
                <div className="relative bg-white rounded-3xl border border-amber-900/10 p-6 md:p-8 shadow-sm space-y-6 overflow-hidden">
                  {/* Book spine decoration */}
                  <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-amber-100 to-transparent pointer-events-none border-r border-amber-900/5" />

                  {/* Notebook Header with pagination */}
                  <div className="flex items-center justify-between border-b border-dashed border-amber-900/10 pb-4">
                    <span className="text-xs font-mono bg-orange-50 text-orange-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {currentStop.timeLabel || "行程記錄"}
                    </span>

                    <div className="flex items-center gap-1.5 select-none">
                      <button
                        onClick={handlePrev}
                        className="p-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900/80 rounded-lg cursor-pointer transition-all active:scale-95"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono text-amber-900/60">
                        {currentIndex + 1} / {filteredStops.length}
                      </span>
                      <button
                        onClick={handleNext}
                        className="p-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900/80 rounded-lg cursor-pointer transition-all active:scale-95"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Stop Metadata */}
                  <div className="space-y-2 font-sans pl-2">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{currentStop.emoji}</span>
                      <div>
                        <h2
                          id="diary-stop-title"
                          className="text-lg md:text-xl font-extrabold text-amber-950 scroll-mt-24"
                        >
                          {currentStop.title}
                        </h2>
                        <span className="text-xs text-amber-900/60 font-mono flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-orange-600" />
                          {currentStop.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-amber-950/85 font-sans leading-relaxed pt-2">
                      {currentStop.description}
                    </p>
                  </div>

                  {/* Render targeted mini-game depending on selected stop */}
                  <div className="relative rounded-2xl overflow-hidden shadow-xs">
                    {currentStop.id === "nvnaishan" && (
                      <ButterflyGame onSuccess={() => handleUnlockStamp("nvnaishan")} />
                    )}
                    {currentStop.id === "huayuan" && (
                      <BeachGame onSuccess={() => handleUnlockStamp("huayuan")} />
                    )}
                    {currentStop.id === "exhibition" && (
                      <ExhibitionGame onSuccess={() => handleUnlockStamp("exhibition")} />
                    )}
                    {currentStop.id === "jinzun" && (
                      <BeetleGame onSuccess={() => handleUnlockStamp("jinzun")} />
                    )}
                    {currentStop.id === "xiaoyeliu" && (
                      <XiaoyeliuGame onSuccess={() => handleUnlockStamp("xiaoyeliu")} />
                    )}
                    {currentStop.id === "shanhailian" && (
                      <CampsiteGame onSuccess={() => handleUnlockStamp("shanhailian")} />
                    )}
                    {currentStop.id === "duli" && (
                      <DuliGame onSuccess={() => handleUnlockStamp("duli")} />
                    )}
                    {currentStop.id === "supermarket" && (
                      <SupermarketGame onSuccess={() => handleUnlockStamp("supermarket")} />
                    )}
                    {currentStop.id === "luye" && (
                      <LuyeRescueGame onSuccess={() => handleUnlockStamp("luye")} />
                    )}
                    {currentStop.id === "campsitedisaster" && (
                      <TentDisasterGame onSuccess={() => handleUnlockStamp("campsitedisaster")} />
                    )}
                    {currentStop.id === "qingjing_farm" && (
                      <QingjingSheepGame onSuccess={() => handleUnlockStamp("qingjing_farm")} />
                    )}
                    {currentStop.id === "meifeng" && (
                      <MeifengGame onSuccess={() => handleUnlockStamp("meifeng")} />
                    )}
                    {currentStop.id === "lanshan" && (
                      <LanshanTubGame onSuccess={() => handleUnlockStamp("lanshan")} />
                    )}
                    {currentStop.id === "wuling_dongfeng" && (
                      <HehuanEastGame onSuccess={() => handleUnlockStamp("wuling_dongfeng")} />
                    )}
                    {currentStop.id === "songxuelou" && (
                      <SongxuelouMoonGame onSuccess={() => handleUnlockStamp("songxuelou")} />
                    )}
                    {currentStop.id === "hehuan_jianfeng" && (
                      <HehuanJianfengGame onSuccess={() => handleUnlockStamp("hehuan_jianfeng")} />
                    )}
                    {currentStop.id === "baiguoshan" && (
                      <BaiguoshanSlideGame onSuccess={() => handleUnlockStamp("baiguoshan")} />
                    )}
                    {currentStop.id === "zhuqi_park" && (
                      <ZhuqiPairMatchingGame onSuccess={() => handleUnlockStamp("zhuqi_park")} />
                    )}
                    {currentStop.id === "hidden_campsite" && (
                      <HiddenCampsiteGame onSuccess={() => handleUnlockStamp("hidden_campsite")} />
                    )}
                    {currentStop.id === "stone_lotus_rescue" && (
                      <StoneLotusMathGame onSuccess={() => handleUnlockStamp("stone_lotus_rescue")} />
                    )}
                    {currentStop.id === "taixing_falls_oldstreet" && (
                      <TaipingFoodTastingGame onSuccess={() => handleUnlockStamp("taixing_falls_oldstreet")} />
                    )}
                    {currentStop.id === "egret_spectacle_dinner" && (
                      <EgretFlightSteeringGame onSuccess={() => handleUnlockStamp("egret_spectacle_dinner")} />
                    )}
                    {currentStop.id === "taiping_skybridge" && (
                      <TaipingSkybridgeGame onSuccess={() => handleUnlockStamp("taiping_skybridge")} />
                    )}
                    {currentStop.id === "coco_orchestra" && (
                      <CocoMusicalChairsGame onSuccess={() => handleUnlockStamp("coco_orchestra")} />
                    )}
                    {currentStop.id === "wenhua_elementary" && (
                      <WenhuaSchoolGame onSuccess={() => handleUnlockStamp("wenhua_elementary")} />
                    )}

                    {/* Generic playable game fallback for custom/other stops */}
                    {![
                      "nvnaishan",
                      "huayuan",
                      "exhibition",
                      "jinzun",
                      "xiaoyeliu",
                      "shanhailian",
                      "duli",
                      "supermarket",
                      "luye",
                      "campsitedisaster",
                      "qingjing_farm",
                      "meifeng",
                      "lanshan",
                      "wuling_dongfeng",
                      "songxuelou",
                      "hehuan_jianfeng",
                      "baiguoshan",
                      "zhuqi_park",
                      "hidden_campsite",
                      "stone_lotus_rescue",
                      "taixing_falls_oldstreet",
                      "egret_spectacle_dinner",
                      "taiping_skybridge",
                      "coco_orchestra",
                      "wenhua_elementary",
                    ].includes(currentStop.id) && (
                      <GenericStopGame
                        stop={currentStop}
                        onSuccess={() => handleUnlockStamp(currentStop.id)}
                      />
                    )}
                  </div>

                  {/* If the stamp is unlocked, render an elegant, non-blocking proceed action section directly below */}
                  {unlockedStamps[currentStop.id] && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-amber-50/90 rounded-2xl p-4 border border-amber-900/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-2xs relative overflow-hidden"
                      id="next-stop-banner"
                    >
                      <div className="absolute top-2 right-4 text-amber-500/30 animate-pulse text-xs pointer-events-none">
                        ✨
                      </div>

                      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-3 text-left w-full lg:w-auto">
                        <div
                          className={`w-12 h-12 rounded-full bg-gradient-to-tr ${
                            currentStampsConfig[currentStop.id]?.color ||
                            "from-amber-400 to-orange-500"
                          } p-0.5 shrink-0 flex items-center justify-center shadow-xs`}
                        >
                          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                            <span
                              className="text-2xl drop-shadow-3xs select-none animate-bounce"
                              style={{ animationDuration: "2s" }}
                            >
                              {currentStampsConfig[currentStop.id]?.emoji || "🏆"}
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="inline-flex items-center gap-1 bg-yellow-100/80 text-yellow-950 font-black text-xs px-2 py-0.5 rounded-md border border-yellow-200">
                            <PartyPopper className="w-3.5 h-3.5 text-yellow-600 shrink-0" />
                            <span>恭喜獲得徽章</span>
                          </div>
                          <h4 className="text-sm font-black text-amber-950 tracking-tight mt-0.5">
                            🏆 恭喜獲得「
                            {currentStampsConfig[currentStop.id]?.title ||
                              currentStop.title}
                            」紀念徽章！
                          </h4>
                          <p className="text-xs text-amber-900/80 font-sans leading-snug">
                            {currentStampsConfig[currentStop.id]?.desc ||
                              currentStop.description}
                          </p>
                        </div>
                      </div>

                      <div className="w-full lg:w-auto flex flex-col lg:flex-row items-stretch lg:items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleResetStamp(currentStop.id)}
                          className="py-2.5 px-3 rounded-xl border border-amber-900/10 bg-white/80 hover:bg-white text-amber-900/70 hover:text-amber-950 font-bold text-xs transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1 shrink-0"
                          title="重新挑戰"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span className="lg:hidden text-xs">重新挑戰</span>
                        </button>

                        <button
                          onClick={handleProceedToNextStop}
                          className="flex-1 lg:flex-none py-2.5 px-5 rounded-xl bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white font-extrabold text-xs shadow-xs hover:shadow-md transition-all duration-200 transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 group relative overflow-hidden"
                        >
                          <span className="relative z-10 flex items-center gap-1">
                            <span>
                              前往下一個小遊戲：{getNextStopInfo()?.emoji}{" "}
                              {getNextStopInfo()?.title}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Adventure Stamp Book - Shared across all tabs for game completion */}
              <div
                className="bg-white rounded-3xl border border-amber-900/10 p-6 shadow-sm space-y-5"
                id="stamp-book-panel"
              >
                <div className="flex items-center justify-between pb-3 border-b border-amber-900/5">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-yellow-100 rounded-xl text-yellow-600">
                      <Trophy className="w-5 h-5 animate-bounce" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-amber-950 font-sans flex items-center gap-1.5">
                        🎒 本旅程冒險印章收集冊
                      </h3>
                      <p className="text-xs text-amber-900/70 font-mono">
                        解鎖關卡即可收集紀念郵戳，目前獲得：{totalUnlockedInTrip} /{" "}
                        {totalStampsInTrip}
                      </p>
                    </div>
                  </div>

                  {totalUnlockedInTrip === totalStampsInTrip &&
                    totalStampsInTrip > 0 && (
                      <span className="text-xs font-bold bg-green-500 text-white font-mono px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        十全十美大滿貫！
                      </span>
                    )}
                </div>

                {/* Stamp display grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.keys(currentStampsConfig).map((stopId) => {
                    const stamp = currentStampsConfig[stopId];
                    const isUnlocked = unlockedStamps[stopId];

                    return (
                      <div
                        key={stopId}
                        onClick={() => handleSelectStampAndGoToGame(stopId)}
                        className={`relative p-3.5 rounded-2xl border transition-all flex flex-col items-center justify-center text-center space-y-2 select-none cursor-pointer hover:shadow-md hover:border-amber-500/60 active:scale-95 group ${
                          isUnlocked
                            ? "bg-[#faf7f2] border-yellow-500/40 shadow-xs"
                            : "bg-stone-50/50 border-stone-200/50 text-stone-600 hover:bg-amber-50/60"
                        }`}
                        title="點擊前往該關卡小遊戲"
                      >
                        <div
                          className={`w-14 h-14 rounded-full border-2 border-dashed flex items-center justify-center text-3xl transition-all duration-700 ${
                            isUnlocked
                              ? "border-yellow-600/40 bg-white shadow-sm scale-105"
                              : "border-stone-300"
                          }`}
                        >
                          <span>{stamp.emoji}</span>
                        </div>

                        <div className="space-y-0.5">
                          <span
                            className={`block text-xs font-bold ${
                              isUnlocked ? "text-amber-950" : "text-stone-600"
                            }`}
                          >
                            {stamp.title}
                          </span>
                          <p className="text-xs leading-relaxed text-stone-600 font-mono line-clamp-2">
                            {isUnlocked ? stamp.desc : "點擊玩遊戲獲得印章"}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </main>
        </>
      )}

      {/* New Trip Draft Modal */}
      <NewTripModal
        isOpen={isNewTripModalOpen}
        onClose={() => setIsNewTripModalOpen(false)}
        onAddTrip={handleAddTrip}
      />

      {/* Aesthetic Footer */}
      <footer className="w-full py-6 px-4 text-center border-t border-amber-900/10 bg-[#faf7f2]/40 font-mono text-[10px] text-amber-900/40 select-none shrink-0">
        <p>
          © 2026 兔貢樂家庭旅遊冒險互動式故事書 | 記錄每一趟歡笑與感動的大自然探險之旅
        </p>
      </footer>
    </div>
  );
}
