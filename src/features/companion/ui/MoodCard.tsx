import { getMoodCopy } from "../model/replies";
import { moodColors, moodLabels } from "../model/initialState";
import type { Mood } from "../model/types";
import { moodSymbol } from "./moodSymbol";

type MoodCardProps = { mood: Mood; reason: string };

export function MoodCard({ mood, reason }: MoodCardProps) {
  return (
    <section className={`mood-card ${moodColors[mood]}`}>
      <div className="card-overline"><span>ЕЁ СОСТОЯНИЕ</span><span className="live-dot" /></div>
      <div className="mood-large"><div>{moodSymbol(mood)}</div><b>{moodLabels[mood]}</b></div>
      <p>{getMoodCopy(mood)}</p>
      <div className="mood-cause"><span>↗</span>{reason}</div>
    </section>
  );
}
