import { moodLabels } from "../model/initialState";
import { CHAT_CLIENT_TIMEOUT_MS } from "../model/constants";
import type { CompanionState } from "../model/types";

export async function requestModelReply(text: string, state: CompanionState): Promise<string | null> {
  try {
    const lastMessage = state.messages.at(-1);
    const history = lastMessage?.role === "you" && lastMessage.text === text
      ? state.messages.slice(0, -1).slice(-14)
      : state.messages.slice(-14);
    const newsMessage = [...history].reverse().find((item) => item.newsTitle && item.newsUrl);
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        messages: history.map(({ role, text: messageText }) => ({ role, text: messageText })),
        message: text,
        memories: state.memories.map((memory) => memory.text),
        stories: state.stories.slice(0, 5).map((story) => story.title + ": " + story.text),
        mood: moodLabels[state.mood],
        moodReason: state.moodReason,
        preferences: state.preferences,
        newsContext: newsMessage ? {
          title: newsMessage.newsTitle,
          source: newsMessage.newsSource,
          date: newsMessage.newsDate,
          url: newsMessage.newsUrl,
          summary: newsMessage.newsSummary,
        } : undefined,
      }),
      signal: AbortSignal.timeout(CHAT_CLIENT_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (typeof data === "object" && data !== null && "text" in data && typeof data.text === "string") {
      return data.text.trim() || null;
    }
  } catch {
    return null;
  }
  return null;
}
