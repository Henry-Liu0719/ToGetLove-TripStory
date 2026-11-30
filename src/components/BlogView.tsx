import React, { useState, useEffect } from "react";
import { Trip, BlogComment } from "../types";
import {
  Calendar,
  MapPin,
  Quote,
  Sparkles,
  Heart,
  MessageSquare,
  Send,
  Camera,
  Compass,
  Award,
  BookOpen,
  ArrowRight,
  Share2,
  Check,
  CheckCircle2,
  Tag,
  Clock,
  Sun,
  Smile,
  ShieldAlert,
} from "lucide-react";
import { motion } from "motion/react";

interface BlogViewProps {
  trip: Trip;
  unlockedStamps: Record<string, boolean>;
  onSwitchToInteractive: (stopId?: string) => void;
}

export default function BlogView({
  trip,
  unlockedStamps,
  onSwitchToInteractive,
}: BlogViewProps) {
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [commentName, setCommentName] = useState("");
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});

  // Load comments for this trip from LocalStorage
  useEffect(() => {
    try {
      const storageKey = `comments_${trip.id}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setComments(JSON.parse(saved));
      } else {
        // Default warm guestbook comments
        const defaultComments: BlogComment[] = [
          {
            id: "c1",
            author: "台東露營同好 阿偉",
            avatar: "⛺",
            text: "這篇紀錄好溫馨！我們去年去都歷餵魚時也是被噴了一臉水花，照片跟遊戲都好傳神！",
            date: "2024.07.08",
            likes: 6,
          },
          {
            id: "c2",
            author: "露營愛好者 小晴",
            avatar: "🌄",
            text: "太棒的親子旅遊隨筆了～金樽搶救獨角仙橋段太驚險，還好成功拯救了！",
            date: "2024.07.12",
            likes: 4,
          },
        ];
        setComments(defaultComments);
      }
    } catch (e) {
      console.error(e);
    }
  }, [trip.id]);

  const handleShare = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: BlogComment = {
      id: "c_" + Date.now(),
      author: commentName.trim() || "熱心讀者",
      avatar: ["😊", "🌟", "🎒", "🌺", "🚗"][Math.floor(Math.random() * 5)],
      text: commentText.trim(),
      date: new Date().toLocaleDateString("zh-TW"),
      likes: 1,
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    setCommentText("");
    try {
      localStorage.setItem(`comments_${trip.id}`, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLikeComment = (commentId: string) => {
    if (likedComments[commentId]) return;
    setLikedComments((prev) => ({ ...prev, [commentId]: true }));
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  const totalStampsCount = Object.keys(trip.stampsConfig).length;
  const unlockedCount = Object.keys(trip.stampsConfig).filter(
    (key) => unlockedStamps[key]
  ).length;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Blog Article Cover Banner */}
      <section className="relative rounded-3xl overflow-hidden shadow-md border border-amber-900/10 bg-white">
        <div
          className={`relative py-12 md:py-16 px-6 md:px-12 bg-gradient-to-br ${trip.coverBg} text-white space-y-4`}
        >
          {/* Subtle noise/pattern overlay */}
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-bold border border-white/20 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {trip.dateRange}
            </span>

            <div className="flex items-center gap-2">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-bold border border-white/20 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {trip.region}
              </span>
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-bold border border-white/20">
                {trip.season}
              </span>
            </div>
          </div>

          <div className="relative z-10 space-y-2">
            <div className="text-5xl md:text-6xl select-none animate-bounce" style={{ animationDuration: "3s" }}>
              {trip.coverEmoji}
            </div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">
              {trip.title}
            </h1>
            <p className="text-sm md:text-lg text-white/90 font-sans leading-relaxed max-w-3xl">
              {trip.subtitle}
            </p>
          </div>

          {/* Metadata Badges Bar */}
          <div className="relative z-10 pt-4 flex flex-wrap items-center gap-3 border-t border-white/20 text-xs text-white/90">
            <span className="flex items-center gap-1">
              ✍️ 紀錄：{trip.author}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              {trip.weather}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              {trip.mood}
            </span>
          </div>
        </div>

        {/* Tags and Share Row */}
        <div className="p-4 md:p-6 bg-[#faf7f2] flex flex-wrap items-center justify-between gap-4 border-t border-amber-900/10">
          <div className="flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-amber-900/50" />
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-extrabold bg-amber-100/80 text-amber-900 px-3 py-1 rounded-xl border border-amber-900/10"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="py-2 px-3.5 rounded-xl bg-white hover:bg-amber-100 text-amber-900 font-bold text-xs border border-amber-900/15 shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span>已複製連結</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>分享日記文章</span>
                </>
              )}
            </button>

            <button
              onClick={() => onSwitchToInteractive()}
              className="py-2 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>切換至互動關卡</span>
            </button>
          </div>
        </div>
      </section>

      {/* Article Intro & Highlights Summary */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-amber-900/10 shadow-xs space-y-6">
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200 inline-flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            日記前言與旅程摘要
          </span>
          <p className="text-base md:text-lg text-amber-950/90 leading-relaxed font-sans font-medium">
            {trip.blogPost.intro}
          </p>
        </div>

        {/* Key Highlights */}
        <div className="bg-[#faf7f2] rounded-2xl p-4 md:p-5 border border-amber-900/10 space-y-3">
          <h3 className="text-xs font-mono font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            旅程五大精彩 Highlights
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-bold text-amber-950/85">
            {trip.blogPost.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-amber-900/5">
                <span className="w-5 h-5 rounded-full bg-amber-200/80 text-amber-900 flex items-center justify-center text-xs font-mono shrink-0 font-extrabold">
                  {i + 1}
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Day by Day Detailed Travel Log */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-amber-900/10 pb-3">
          <h2 className="text-lg md:text-xl font-extrabold text-amber-950 flex items-center gap-2">
            <span>📖 Day by Day 每日詳細日誌與足跡</span>
          </h2>
          <span className="text-xs font-mono text-amber-900/60">
            共 {trip.days.length} 天行程
          </span>
        </div>

        {trip.days.map((d) => {
          const stopsForDay = trip.stops.filter((s) => s.day === d.day);
          return (
            <div
              key={d.day}
              className="bg-white rounded-3xl p-6 md:p-8 border border-amber-900/10 shadow-xs space-y-6"
            >
              {/* Day Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-amber-900/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-900 text-amber-50 font-mono font-extrabold text-xs px-2.5 py-0.5 rounded-lg">
                      DAY {d.day}
                    </span>
                    <span className="text-xs font-mono text-amber-900/60 font-bold">
                      {d.dateLabel}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-black text-amber-950 mt-1">
                    {d.title}
                  </h3>
                </div>

                <button
                  onClick={() => onSwitchToInteractive(stopsForDay[0]?.id)}
                  className="py-1.5 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs border border-amber-900/10 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>遊玩本日小遊戲</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Stops in this Day */}
              <div className="space-y-6">
                {stopsForDay.map((stop) => {
                  const stampInfo = trip.stampsConfig[stop.id];
                  const isWon = unlockedStamps[stop.id];

                  return (
                    <div
                      key={stop.id}
                      className="relative pl-6 md:pl-8 border-l-2 border-amber-200/80 space-y-3"
                    >
                      {/* Timeline dot */}
                      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-orange-500 border-2 border-white shadow-2xs flex items-center justify-center text-[8px] text-white font-bold">
                        {stop.emoji}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{stop.emoji}</span>
                          <div>
                            <h4 className="text-sm md:text-base font-black text-amber-950">
                              {stop.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs font-mono text-amber-900/70">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-orange-600" />
                                {stop.timeLabel}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-amber-800" />
                                {stop.location}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Stamp Status Badge */}
                        <div className="flex items-center gap-1.5">
                          {isWon ? (
                            <span className="text-xs bg-green-100 text-green-800 font-extrabold px-2.5 py-1 rounded-full border border-green-200 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                              解鎖「{stampInfo?.title}」徽章
                            </span>
                          ) : (
                            <button
                              onClick={() => onSwitchToInteractive(stop.id)}
                              className="text-xs bg-amber-50 hover:bg-amber-100 text-amber-900 font-extrabold px-2.5 py-1 rounded-full border border-amber-900/15 transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <span>未解鎖徽章 • 挑戰遊戲</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-sm md:text-base text-amber-950/90 font-sans leading-relaxed bg-[#faf7f2]/60 p-3.5 md:p-4 rounded-2xl border border-amber-900/5">
                        {stop.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Family Reflections & Quotes */}
      {trip.blogPost.reflections.length > 0 && (
        <section className="bg-white rounded-3xl p-6 md:p-8 border border-amber-900/10 shadow-xs space-y-4">
          <h3 className="text-base md:text-lg font-black text-amber-950 flex items-center gap-2">
            <Quote className="w-5 h-5 text-orange-600" />
            <span>家庭成員旅遊感言隨筆</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trip.blogPost.reflections.map((r, idx) => (
              <div
                key={idx}
                className="bg-[#faf7f2] p-4 rounded-2xl border border-amber-900/10 space-y-2 relative"
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl p-1 bg-white rounded-xl shadow-2xs">
                    {r.avatar}
                  </span>
                  <div>
                    <span className="text-sm font-black text-amber-950 block">
                      {r.author}
                    </span>
                    <span className="text-xs font-mono text-amber-900/60 block">
                      {r.role}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-amber-950/90 italic font-sans leading-relaxed pt-1">
                  「{r.quote}」
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Travel Tips & Advice */}
      {trip.blogPost.tips.length > 0 && (
        <section className="bg-amber-50/80 rounded-3xl p-6 border border-amber-900/15 space-y-3">
          <h3 className="text-xs font-mono font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-orange-600" />
            <span>樂樂家特選 • 旅遊實用避坑貼士</span>
          </h3>
          <ul className="space-y-2 text-sm font-medium text-amber-950/90 font-sans">
            {trip.blogPost.tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-orange-600 font-black">💡</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Interactive Guestbook & Reader Comments */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-amber-900/10 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-amber-900/10 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-600" />
            <h3 className="text-base md:text-lg font-black text-amber-950">
              讀者留言板與旅行迴響 ({comments.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-amber-900/60">
            留下你的旅遊心得吧！
          </span>
        </div>

        {/* Comment Input Form */}
        <form onSubmit={handleAddComment} className="space-y-3 bg-[#faf7f2] p-4 rounded-2xl border border-amber-900/10">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="你的稱呼 (例如：花蓮露營客)"
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              className="px-3.5 py-2.5 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 w-full sm:w-1/3"
            />
            <input
              type="text"
              placeholder="留下你對這篇旅遊日記的感想、建議或回憶..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="px-3.5 py-2.5 text-xs rounded-xl bg-white border border-amber-900/15 focus:outline-none focus:border-orange-500 flex-1"
            />
            <button
              type="submit"
              className="py-2.5 px-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-2xs transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>送出留言</span>
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-3">
          {comments.map((c) => (
            <div
              key={c.id}
              className="p-3.5 rounded-2xl bg-stone-50/80 border border-amber-900/5 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2.5">
                <span className="text-2xl p-1 bg-white rounded-xl shadow-3xs">
                  {c.avatar}
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-amber-950">
                      {c.author}
                    </span>
                    <span className="text-xs font-mono text-amber-900/50">
                      {c.date}
                    </span>
                  </div>
                  <p className="text-sm text-amber-950/85 font-sans">
                    {c.text}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleLikeComment(c.id)}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1 border transition-all cursor-pointer ${
                  likedComments[c.id]
                    ? "bg-rose-100 text-rose-700 border-rose-200"
                    : "bg-white text-stone-500 border-stone-200 hover:bg-stone-100"
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    likedComments[c.id] ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
                <span>{c.likes}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
