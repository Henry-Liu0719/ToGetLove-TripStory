export interface TravelStop {
  id: string;
  day: number;
  title: string;
  subtitle: string;
  timeLabel: string;
  location: string;
  emoji: string;
  description: string;
  gameTitle: string;
  gameInstruction: string;
}

export interface StampInfo {
  title: string;
  desc: string;
  emoji: string;
  color: string;
  day: number;
}

export interface FamilyReflection {
  author: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface GalleryPhoto {
  url: string;
  caption: string;
  tag: string;
}

export interface TripDay {
  day: number;
  dateLabel: string;
  title: string;
  summary?: string;
}

export interface Trip {
  id: string;
  title: string;
  subtitle: string;
  dateRange: string;
  location: string;
  coverEmoji: string;
  coverBg: string;
  region: string;
  season: string;
  tags: string[];
  author: string;
  weather: string;
  mood: string;
  summary: string;
  days: TripDay[];
  stops: TravelStop[];
  stampsConfig: Record<string, StampInfo>;
  blogPost: {
    intro: string;
    highlights: string[];
    reflections: FamilyReflection[];
    gallery: GalleryPhoto[];
    tips: string[];
  };
}

export interface BlogComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  date: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface VideoPromptPreset {
  id: string;
  label: string;
  emoji: string;
  prompt: string;
}

export interface SavedVideo {
  id: string;
  prompt: string;
  aspectRatio: "16:9" | "9:16";
  url: string;
  createdAt: string;
}

