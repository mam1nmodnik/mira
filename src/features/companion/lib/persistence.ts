import { initialState, STORAGE_KEY } from "../model/initialState";
import { makeId, timeNow } from "./identity";
import type { CompanionState } from "../model/types";
import { friendStoryMilestones, getFriendStoryProgress } from "../model/friendStories";

export function loadSavedState(): CompanionState {
  const now = Date.now();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...initialState, lastVisitAt: now, friendStoryProgress: 0 };
    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed === "object" && parsed !== null && "messages" in parsed && "preferences" in parsed) {
      const state = { ...initialState, ...(parsed as Partial<CompanionState>) };
      const lastVisitAt = typeof state.lastVisitAt === "number" ? state.lastVisitAt : now;
      const savedProgress = typeof state.friendStoryProgress === "number" ? state.friendStoryProgress : 0;
      const friendStoryProgress = getFriendStoryProgress(state.stories, savedProgress);
      const returnedAfterBreak = now - lastVisitAt >= 12 * 60 * 60 * 1000;
      const update = returnedAfterBreak ? friendStoryMilestones[friendStoryProgress] : undefined;
      const nextState: CompanionState = {
        ...state,
        lastVisitAt: now,
        friendStoryProgress: update ? friendStoryProgress + 1 : friendStoryProgress,
      };
      if (!update) return nextState;

      const story = { id: makeId(), title: update.title, text: update.text, date: "С возвращением", mood: update.mood };
      return {
        ...nextState,
        stories: [story, ...state.stories],
        messages: [...state.messages, {
          id: makeId(),
          role: "mira",
          text: `Кстати, пока мы не переписывались, у меня новости про Лёшу. ${update.text}`,
          time: timeNow(),
        }],
        mood: "bright",
        moodReason: `После паузы Мира поделилась новой вымышленной историей: «${update.title}».`,
      };
    }
  } catch {
    // A corrupted browser cache should never prevent the demo from opening.
  }
  return { ...initialState, lastVisitAt: now, friendStoryProgress: 0 };
}
