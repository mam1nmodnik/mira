import type { Story } from "../model/types";

type StoryPreviewProps = { story?: Story; onShowStories: () => void };

export function StoryPreview({ story, onShowStories }: StoryPreviewProps) {
  return (
    <section className="rail-section">
      <div className="section-title"><h2>Последняя история</h2><button onClick={onShowStories}>Все ↗</button></div>
      <div className="story-peek"><div className="story-emoji">☕</div><small>{story?.date ?? "сегодня"}</small><b>{story?.title ?? "Новый день Миры"}</b><p>{story?.text ?? "Пока без новых событий."}</p></div>
    </section>
  );
}
