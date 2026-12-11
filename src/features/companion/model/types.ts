export type Role = "mira" | "you";
export type View = "chat" | "stories" | "memory";
export type AiMode = "local" | "gigachat";
export type Mood = "bright" | "calm" | "tender" | "curious" | "tired";

export type Message = {
  id: string;
  role: Role;
  text: string;
  time: string;
  newsTitle?: string;
  newsSource?: string;
  newsDate?: string;
  newsSummary?: string;
  newsUrl?: string;
};

export type Memory = { id: string; text: string; source: string; time: string };
export type Story = { id: string; title: string; text: string; date: string; mood: string };
export type Preferences = { warmth: number; initiative: number; concise: boolean };
export type PreferenceFeedback = "warmer" | "shorter" | "less-initiative";
export type CompanionState = {
  messages: Message[];
  memories: Memory[];
  stories: Story[];
  mood: Mood;
  moodReason: string;
  preferences: Preferences;
  adaptationLog: string[];
  lastVisitAt?: number;
  friendStoryProgress?: number;
};

export type NewsItem = { title: string; source: string; date: string; url: string; summary: string };
export type LocalReply = { text: string; mood: Mood; reason: string; memory?: string; story?: Story };
export type CharacterFriend = { name: string; relationship: string; work: string; details: string };
export type CharacterProfile = {
  name: string;
  age: number;
  city: string;
  country: string;
  biography: string;
  work: string;
  personality: string[];
  habits: string[];
  interests: string[];
  friends: CharacterFriend[];
};
