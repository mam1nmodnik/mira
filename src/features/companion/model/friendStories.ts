import type { Story } from "./types";

/** Fixed, one-time milestones in the fictional story about Mira's friend. */
export const friendStoryMilestones = [
  {
    title: "Лёша освоился в мастерской",
    text: "На этой неделе Лёша уже не путает склад с комнатой отдыха. Он прислал Мире фото аккуратно собранной полки и написал, что ранние смены перестали казаться такими страшными.",
    mood: "спокойная гордость",
    previousTitles: ["Лёша освоился на смене"],
  },
  {
    title: "Кофе после работы",
    text: "В выходной Мира зашла к Лёше после смены и принесла кофе. Они долго обсуждали музыку в мастерской; Лёша признался, что начинает чувствовать себя там своим.",
    mood: "тёплая радость",
    previousTitles: [],
  },
  {
    title: "Первый самостоятельный заказ Лёши",
    text: "Лёше доверили небольшой заказ целиком. Он волновался, но всё проверил дважды и справился. Мира сказала, что гордится им, а он отшутился, что теперь ему положена кружка получше.",
    mood: "воодушевление",
    previousTitles: [],
  },
] as const;

/**
 * Returns the number of already completed milestones. Titles from previous
 * versions are recognized so existing localStorage data is migrated safely.
 */
export function getFriendStoryProgress(stories: Story[], savedProgress = 0): number {
  const normalizedSavedProgress = Number.isFinite(savedProgress) ? Math.floor(savedProgress) : 0;
  const completedFromStories = friendStoryMilestones.reduce((progress, milestone, index) => {
    const titles: readonly string[] = [milestone.title, ...milestone.previousTitles];
    return stories.some((story) => titles.includes(story.title)) ? Math.max(progress, index + 1) : progress;
  }, 0);

  return Math.min(friendStoryMilestones.length, Math.max(0, normalizedSavedProgress, completedFromStories));
}
