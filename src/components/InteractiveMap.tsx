import React from "react";
import { TravelStop } from "../types";
import { Navigation } from "lucide-react";

interface InteractiveMapProps {
  tripId?: string;
  allStops?: TravelStop[];
  stops: TravelStop[];
  activeStopId: string;
  onSelectStop: (id: string) => void;
  activeDay?: number;
  onSelectDay?: (day: number) => void;
}

export default function InteractiveMap({
  tripId = "meishan2026",
  allStops = [],
  stops,
  activeStopId,
  onSelectStop,
  activeDay = 1,
  onSelectDay,
}: InteractiveMapProps) {
  const isMeishan = tripId === "meishan2026";
  const isQingjing = tripId === "qingjing2026";

  // Coordinates mapping for Meishan Trip
  const meishanCoordinates: Record<
    string,
    { x: number; y: number; name: string; day: number; labelOffset: { x: number; y: number } }
  > = {
    zhuqi_park: { x: 130, y: 340, name: "竹崎親水公園", day: 1, labelOffset: { x: -85, y: 15 } },
    hidden_campsite: { x: 260, y: 250, name: "太興隱藏營位", day: 1, labelOffset: { x: 15, y: 15 } },
    stone_lotus_rescue: { x: 285, y: 205, name: "晨間石蓮花", day: 2, labelOffset: { x: 15, y: -5 } },
    taixing_falls_oldstreet: { x: 220, y: 165, name: "老街大採買", day: 2, labelOffset: { x: -80, y: -10 } },
    egret_spectacle_dinner: { x: 290, y: 140, name: "萬鷺朝鳳/茶莊", day: 2, labelOffset: { x: 15, y: 10 } },
    taiping_skybridge: { x: 170, y: 140, name: "老街&太平雲梯", day: 3, labelOffset: { x: -95, y: -10 } },
    coco_orchestra: { x: 100, y: 440, name: "高展館草地電影", day: 3, labelOffset: { x: 15, y: 15 } },
    wenhua_elementary: { x: 200, y: 450, name: "文華國小", day: 4, labelOffset: { x: 15, y: -5 } },
  };

  // Coordinates mapping for Qingjing Trip
  const qingjingCoordinates: Record<
    string,
    { x: number; y: number; name: string; day: number; labelOffset: { x: number; y: number } }
  > = {
    qingjing_farm: { x: 195, y: 225, name: "清境農場", day: 1, labelOffset: { x: -65, y: -10 } },
    meifeng: { x: 250, y: 185, name: "梅峰農場", day: 1, labelOffset: { x: 15, y: -5 } },
    lanshan: { x: 220, y: 155, name: "嵐山小鎮", day: 1, labelOffset: { x: -65, y: -10 } },
    wuling_dongfeng: { x: 285, y: 120, name: "武嶺/東峰", day: 2, labelOffset: { x: 15, y: -10 } },
    songxuelou: { x: 330, y: 100, name: "松雪樓", day: 2, labelOffset: { x: 15, y: 15 } },
    hehuan_jianfeng: { x: 350, y: 70, name: "合歡尖峰", day: 3, labelOffset: { x: -70, y: -10 } },
    baiguoshan: { x: 100, y: 260, name: "彰化百果山", day: 3, labelOffset: { x: -85, y: 15 } },
  };

  // Taitung Coordinates
  const taitungCoordinates: Record<
    string,
    { x: number; y: number; name: string; day: number; labelOffset: { x: number; y: number } }
  > = {
    nvnaishan: { x: 80, y: 440, name: "南迴/女乃山", day: 1, labelOffset: { x: 10, y: 15 } },
    huayuan: { x: 180, y: 350, name: "華源海灣", day: 1, labelOffset: { x: 15, y: -5 } },
    exhibition: { x: 230, y: 280, name: "卑南展演館", day: 1, labelOffset: { x: -105, y: -10 } },
    xiaoyeliu: { x: 260, y: 230, name: "小野柳", day: 1, labelOffset: { x: 15, y: 5 } },
    jinzun: { x: 300, y: 140, name: "金樽陸連島", day: 1, labelOffset: { x: -130, y: -10 } },
    shanhailian: { x: 330, y: 60, name: "山海楝露營區", day: 1, labelOffset: { x: -145, y: 10 } },
    duli: { x: 320, y: 100, name: "都歷遊客中心", day: 2, labelOffset: { x: -115, y: -10 } },
    supermarket: { x: 230, y: 280, name: "卑南全聯", day: 2, labelOffset: { x: 15, y: 10 } },
    luye: { x: 170, y: 200, name: "鹿野高台", day: 2, labelOffset: { x: -125, y: -10 } },
    campsitedisaster: { x: 330, y: 60, name: "山海楝暴雨夜", day: 2, labelOffset: { x: -145, y: 10 } },
  };

  const coordinates = isMeishan
    ? meishanCoordinates
    : isQingjing
    ? qingjingCoordinates
    : taitungCoordinates;

  // Use allStops if available, else stops
  const displayStops = allStops.length > 0 ? allStops : stops;

  // Path data calculations
  const meishanDay1Nodes = ["zhuqi_park", "hidden_campsite"]
    .map((id) => coordinates[id])
    .filter(Boolean);
  const meishanDay2Nodes = ["hidden_campsite", "stone_lotus_rescue", "taixing_falls_oldstreet", "egret_spectacle_dinner"]
    .map((id) => coordinates[id])
    .filter(Boolean);
  const meishanDay3Nodes = ["egret_spectacle_dinner", "taiping_skybridge", "coco_orchestra"]
    .map((id) => coordinates[id])
    .filter(Boolean);
  const meishanDay4Nodes = ["coco_orchestra", "wenhua_elementary"]
    .map((id) => coordinates[id])
    .filter(Boolean);

  const qingjingDay1Nodes = ["qingjing_farm", "meifeng", "lanshan"]
    .map((id) => coordinates[id])
    .filter(Boolean);
  const qingjingDay2Nodes = ["lanshan", "wuling_dongfeng", "songxuelou"]
    .map((id) => coordinates[id])
    .filter(Boolean);
  const qingjingDay3Nodes = ["songxuelou", "hehuan_jianfeng", "baiguoshan"]
    .map((id) => coordinates[id])
    .filter(Boolean);

  const day1Nodes = isMeishan ? meishanDay1Nodes : qingjingDay1Nodes;
  const day2Nodes = isMeishan ? meishanDay2Nodes : qingjingDay2Nodes;
  const day3Nodes = isMeishan ? meishanDay3Nodes : qingjingDay3Nodes;
  const day4Nodes = isMeishan ? meishanDay4Nodes : [];

  const day1Path = day1Nodes.length > 0 ? `M ${day1Nodes.map((n) => `${n.x} ${n.y}`).join(" L ")}` : "";
  const day2Path = day2Nodes.length > 0 ? `M ${day2Nodes.map((n) => `${n.x} ${n.y}`).join(" L ")}` : "";
  const day3Path = day3Nodes.length > 0 ? `M ${day3Nodes.map((n) => `${n.x} ${n.y}`).join(" L ")}` : "";
  const day4Path = day4Nodes.length > 0 ? `M ${day4Nodes.map((n) => `${n.x} ${n.y}`).join(" L ")}` : "";

  // Dynamic route for taitung or fallback
  const fallbackCoords = stops.map((stop) => coordinates[stop.id]).filter(Boolean);
  const fallbackPath =
    fallbackCoords.length > 0 ? `M ${fallbackCoords.map((c) => `${c.x} ${c.y}`).join(" L ")}` : "";

  const availableDays = isMeishan ? [1, 2, 3, 4] : isQingjing ? [1, 2, 3] : [1, 2];

  return (
    <div className="relative bg-[#faf8f5] border-4 border-[#8b5a2b]/25 rounded-3xl p-4 shadow-md overflow-hidden select-none">
      {/* Map Header */}
      <div className="flex justify-between items-start mb-2 z-10 relative">
        <div className="flex flex-col">
          <span className="font-mono text-xs font-bold tracking-wider text-amber-800/80 uppercase flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5 text-amber-700" />
            <span>Interactive Route Map</span>
          </span>
          <span className="text-base font-black text-amber-950 flex items-center gap-1.5">
            {isMeishan
              ? "🦅 嘉義梅山萬鷺朝鳳 & 高雄足跡"
              : isQingjing
              ? "🌲 合歡山 & 彰化百果山 巡迴軌跡"
              : "🗺️ 台東海岸冒險路線圖"}
          </span>
        </div>

        {/* Day selector shortcut inside map */}
        {onSelectDay && (
          <div className="flex bg-amber-900/10 p-0.5 rounded-full text-xs font-bold font-mono text-amber-900">
            {availableDays.map((d) => {
              const isActiveDay = activeDay === d;
              return (
                <button
                  key={d}
                  onClick={() => onSelectDay(d)}
                  className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                    isActiveDay
                      ? "bg-amber-800 text-white shadow-2xs font-bold"
                      : "hover:bg-amber-800/10 text-amber-900/70"
                  }`}
                >
                  D{d}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* SVG Canvas */}
      <div className="w-full flex justify-center items-center relative py-1">
        <svg
          viewBox="0 0 400 500"
          className="w-full max-w-[360px] h-auto drop-shadow-sm"
          id="trip-svg-map"
        >
          <defs>
            {/* Gradients for Day paths */}
            <linearGradient id="day1Grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="day2Grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="day3Grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
            <linearGradient id="day4Grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>

            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Styling for Meishan Map */}
          {isMeishan ? (
            <>
              {/* Mountain Valley Contour Lines (太興山谷茶園區) */}
              <path
                d="M 100 400 Q 180 320 220 240 T 280 160 T 320 100"
                fill="none"
                stroke="#047857"
                strokeWidth="38"
                opacity="0.08"
                strokeLinecap="round"
              />
              <path
                d="M 100 400 Q 180 320 220 240 T 280 160 T 320 100"
                fill="none"
                stroke="#065f46"
                strokeWidth="14"
                opacity="0.12"
                strokeLinecap="round"
              />

              {/* Decorative Icons & Mountain Elements */}
              <g opacity="0.4" fill="#065f46">
                <text x="305" y="130" fontSize="16" className="animate-pulse">
                  🦅
                </text>
                <text x="330" y="145" fontSize="12">
                  🦅
                </text>
                <text x="315" y="165" fontSize="10">
                  🦅
                </text>

                {/* Waterfall */}
                <text x="215" y="295" fontSize="12">
                  🌊
                </text>

                {/* Campsite & Tea farm */}
                <text x="290" y="270" fontSize="12">
                  ⛺
                </text>
                <text x="235" y="145" fontSize="12">
                  🍵
                </text>

                {/* 36 Bends curve graphic */}
                <text x="135" y="150" fontSize="11">
                  🌀
                </text>

                {/* Kaohsiung Orchestra */}
                <text x="120" y="430" fontSize="13">
                  🎶
                </text>
                <text x="230" y="440" fontSize="13">
                  🛹
                </text>
              </g>

              {/* Highway labels */}
              <g fontSize="7" fontWeight="bold" fill="#78350f" opacity="0.6" fontFamily="sans-serif">
                <rect x="75" y="325" width="34" height="12" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="0.5" />
                <text x="79" y="334">台三線</text>

                <rect x="145" y="195" width="40" height="12" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.5" />
                <text x="149" y="204">162甲線</text>

                <rect x="80" y="470" width="40" height="12" rx="3" fill="#fae8ff" stroke="#a855f7" strokeWidth="0.5" />
                <text x="84" y="479">高雄港灣</text>
              </g>
            </>
          ) : isQingjing ? (
            <>
              {/* Central Mountain Range Outline (中央山脈高山區) */}
              <path
                d="M 160 260 Q 210 200 240 160 T 320 110 T 370 60"
                fill="none"
                stroke="#15803d"
                strokeWidth="36"
                opacity="0.08"
                strokeLinecap="round"
              />
              <path
                d="M 160 260 Q 210 200 240 160 T 320 110 T 370 60"
                fill="none"
                stroke="#166534"
                strokeWidth="14"
                opacity="0.12"
                strokeLinecap="round"
              />

              {/* Mountains Decorative Icons & Peak Elevations */}
              <g opacity="0.35" fill="#166534">
                {/* Wuling Peak */}
                <path d="M 275 120 L 285 102 L 295 120 Z" />
                <text x="270" y="98" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                  ▲ 武嶺 3275m
                </text>

                {/* Hehuan Peak */}
                <path d="M 340 70 L 350 50 L 360 70 Z" />
                <text x="330" y="46" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                  ▲ 合歡山 3217m
                </text>

                {/* Baiguoshan Park Icon Decor */}
                <text x="68" y="278" fontSize="11">
                  🦖
                </text>

                {/* Cingjing Sheep Farm Decor */}
                <text x="182" y="242" fontSize="11">
                  🐑
                </text>

                {/* Lanshan Bath Hut Decor */}
                <text x="206" y="148" fontSize="11">
                  🏡
                </text>

                {/* Meifeng Rainbow Arc */}
                <path
                  d="M 235 180 Q 250 165 265 180"
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="2"
                  opacity="0.6"
                />
                <text x="245" y="166" fontSize="9">
                  🌈
                </text>

                {/* Songxuelou Moon Decor */}
                <text x="345" y="118" fontSize="10">
                  🌕
                </text>
              </g>

              {/* Highway labels */}
              <g fontSize="7" fontWeight="bold" fill="#78350f" opacity="0.6" fontFamily="sans-serif">
                <rect x="115" y="350" width="32" height="12" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="0.5" />
                <text x="119" y="359">國道三號</text>

                <rect x="160" y="270" width="32" height="12" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="0.5" />
                <text x="164" y="279">國道六號</text>

                <rect x="235" y="130" width="32" height="12" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.5" />
                <text x="239" y="139">台14甲線</text>
              </g>
            </>
          ) : (
            /* Taitung Coastal Map background */
            <>
              <path
                d="M 20 490 Q 90 470 110 420 T 170 360 T 210 290 T 250 240 T 290 150 T 320 70 Q 340 20 380 10"
                fill="none"
                stroke="#1e3a8a/10"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <text x="310" y="380" fill="#1e3a8a" opacity="0.18" fontSize="16" fontWeight="bold" fontFamily="monospace">
                太平洋 PACIFIC
              </text>
            </>
          )}

          {/* Path Rendering */}
          {isMeishan || isQingjing ? (
            <>
              {/* Day 1 Path */}
              {day1Path && (
                <path
                  d={day1Path}
                  fill="none"
                  stroke="url(#day1Grad)"
                  strokeWidth={activeDay === 1 ? "5" : "3"}
                  strokeDasharray="6,5"
                  opacity={activeDay === 1 ? 1 : 0.4}
                  strokeLinecap="round"
                  className={activeDay === 1 ? "animate-[dash_12s_linear_infinite]" : ""}
                />
              )}

              {/* Day 2 Path */}
              {day2Path && (
                <path
                  d={day2Path}
                  fill="none"
                  stroke="url(#day2Grad)"
                  strokeWidth={activeDay === 2 ? "5" : "3"}
                  strokeDasharray="6,5"
                  opacity={activeDay === 2 ? 1 : 0.4}
                  strokeLinecap="round"
                  className={activeDay === 2 ? "animate-[dash_12s_linear_infinite]" : ""}
                />
              )}

              {/* Day 3 Path */}
              {day3Path && (
                <path
                  d={day3Path}
                  fill="none"
                  stroke="url(#day3Grad)"
                  strokeWidth={activeDay === 3 ? "5" : "3"}
                  strokeDasharray="6,5"
                  opacity={activeDay === 3 ? 1 : 0.4}
                  strokeLinecap="round"
                  className={activeDay === 3 ? "animate-[dash_12s_linear_infinite]" : ""}
                />
              )}

              {/* Day 4 Path (for Meishan) */}
              {day4Path && (
                <path
                  d={day4Path}
                  fill="none"
                  stroke="url(#day4Grad)"
                  strokeWidth={activeDay === 4 ? "5" : "3"}
                  strokeDasharray="6,5"
                  opacity={activeDay === 4 ? 1 : 0.4}
                  strokeLinecap="round"
                  className={activeDay === 4 ? "animate-[dash_12s_linear_infinite]" : ""}
                />
              )}
            </>
          ) : (
            /* Fallback single route line */
            <path
              d={fallbackPath}
              fill="none"
              stroke="#d97706"
              strokeWidth="4"
              strokeDasharray="6,6"
              strokeLinecap="round"
              className="animate-[dash_15s_linear_infinite]"
            />
          )}

          {/* Clickable Stop Nodes */}
          {displayStops.map((stop) => {
            const coord = coordinates[stop.id];
            if (!coord) return null;

            const isActive = stop.id === activeStopId;
            const isCurrentDay = stop.day === activeDay;

            return (
              <g
                key={stop.id}
                onClick={() => onSelectStop(stop.id)}
                className="cursor-pointer group"
                id={`map-node-${stop.id}`}
              >
                {/* Outer Glow Ring for Active Selected Node */}
                {isActive && (
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r="20"
                    className="fill-orange-500/25 stroke-orange-500/60 stroke-2 animate-pulse"
                  />
                )}

                {/* Base Node Circle */}
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isActive ? "10" : isCurrentDay ? "8" : "6"}
                  className={`transition-all duration-300 ${
                    isActive
                      ? "fill-orange-500 stroke-white stroke-[3px]"
                      : isCurrentDay
                      ? "fill-amber-700 hover:fill-orange-400 stroke-white stroke-2 group-hover:r-9"
                      : "fill-amber-900/40 hover:fill-amber-700 stroke-white/80 stroke-1"
                  }`}
                />

                {/* Micro White Dot inside active node */}
                {isActive && <circle cx={coord.x} cy={coord.y} r="3" fill="white" />}

                {/* Floating Emoji Badge over active node */}
                {isActive && (
                  <g transform={`translate(${coord.x - 14}, ${coord.y - 32})`}>
                    <rect
                      width="28"
                      height="26"
                      rx="8"
                      fill="white"
                      className="shadow-md stroke-orange-400 stroke-2"
                    />
                    <text x="6" y="18" fontSize="15">
                      {stop.emoji}
                    </text>
                  </g>
                )}

                {/* Location Name Label Tag */}
                <g transform={`translate(${coord.x + coord.labelOffset.x}, ${coord.y + coord.labelOffset.y})`}>
                  <rect
                    x="-4"
                    y="-13"
                    width={stop.title.split(" ")[0].length * 11 + 16}
                    height="19"
                    rx="6"
                    fill={isActive ? "#fff7ed" : isCurrentDay ? "#ffffff" : "#fef3c7"}
                    className={`transition-all duration-200 ${
                      isActive
                        ? "stroke-orange-500 stroke-2 shadow-xs"
                        : "stroke-amber-900/15 group-hover:stroke-amber-800/40"
                    }`}
                  />
                  <text
                    x="2"
                    y="1"
                    className={`font-sans text-[10px] font-bold select-none ${
                      isActive
                        ? "fill-orange-900 font-extrabold"
                        : isCurrentDay
                        ? "fill-amber-950"
                        : "fill-amber-900/60"
                    }`}
                  >
                    {stop.title.split(" ")[0].substring(0, 8)}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Map Legend Footer - tablet responsive column layout */}
      <div className="mt-2 pt-2 border-t border-amber-900/10 flex flex-col lg:flex-row items-start lg:items-center justify-between text-xs text-amber-900/80 font-mono gap-2">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-3">
          {isMeishan ? (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                <span>Day 1 (竹崎親水公園/太興隱藏營位)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                <span>Day 2 (太興飛瀑/老街大採買/萬鷺朝鳳)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                <span>Day 3 (老街烤雞/太平雲梯俯瞰/搶椅子大風吹)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block"></span>
                <span>Day 4 (無限劇團運動會 @文華國小)</span>
              </span>
            </>
          ) : isQingjing ? (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                <span>Day 1 (清境/梅峰/嵐山)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                <span>Day 2 (武嶺/合歡東峰/松雪樓)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                <span>Day 3 (合歡尖峰/百果山)</span>
              </span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                <span>Day 1 (南迴/華源/小野柳/露營區)</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                <span>Day 2 (都歷/全聯/鹿野高台)</span>
              </span>
            </>
          )}
        </div>

        <div className="text-xs text-amber-800/70 italic font-sans font-semibold">
          💡 點擊地圖景點標籤即可切換瀏覽詳細遊記
        </div>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </div>
  );
}
