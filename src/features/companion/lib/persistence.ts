import { initialState, STORAGE_KEY } from "../model/initialState";
import { makeId, timeNow } from "./identity";
import type { CompanionState } from "../model/types";

export function loadSavedState(): CompanionState {
  const now = Date.now();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...initialState, lastVisitAt: now, friendStoryProgress: 0 };
    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed === "object" && parsed !== null && "messages" in parsed && "preferences" in parsed) {
      const state = { ...initialState, ...(parsed as Partial<CompanionState>) };
      const lastVisitAt = typeof state.lastVisitAt === "number" ? state.lastVisitAt : now;
      const friendStoryProgress = typeof state.friendStoryProgress === "number" ? state.friendStoryProgress : 0;
      const returnedAfterBreak = now - lastVisitAt >= 12 * 60 * 60 * 1000;
      const friendUpdates = [
        {
          title: "Лёша освоился на смене",
          text: "На этой неделе Лёша уже не путает склад с комнатой отдыха. Он прислал Мире фото аккуратно собранной полки и написал, что ранние смены перестали казаться такими страшными.",
          mood: "спокойная гордость",
        },
        {
          title: "Кофе после работы",
          text: "В выходной Мира зашла к Лёше после смены и принесла кофе. Они долго обсуждали музыку в мастерской; Лёша признался, что начинает чувствовать себя там своим.",
          mood: "тёплая радость",
        },
        {
          title: "Первый самостоятельный заказ Лёши",
          text: "Лёше доверили небольшой заказ целиком. Он волновался, но всё проверил дважды и справился. Мира сказала, что гордится им, а он отшутился, что теперь ему положена кружка получше.",
          mood: "воодушевление",
        },
      ];
      const nextProgress = Math.min(friendUpdates.length, Math.max(0, friendStoryProgress));
      const update = returnedAfterBreak ? friendUpdates[nextProgress] : undefined;
      const nextState: CompanionState = {
        ...state,
        lastVisitAt: now,
        friendStoryProgress: update ? nextProgress + 1 : nextProgress,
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
