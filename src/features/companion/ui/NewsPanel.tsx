import type { NewsItem } from "../model/types";

type NewsPanelProps = {
  news: NewsItem[];
  isLoading: boolean;
  hasError: boolean;
  status: string;
  onRefresh: () => void;
  onDiscuss: (item: NewsItem) => void;
};

export function NewsPanel({ news, isLoading, hasError, status, onRefresh, onDiscuss }: NewsPanelProps) {
  return (
    <section className="rail-section news-section">
      <div className="section-title"><div><h2>Город рядом</h2><small>Новости Тольятти</small></div><button className="refresh-btn" onClick={onRefresh} disabled={isLoading} aria-label="Обновить новости">{isLoading ? "…" : "↻"}</button></div>
      <p className={hasError ? "news-status error" : "news-status"}>{status}</p>
      {news.slice(0, 2).map((item) => <article className="news-card" key={item.title}><small>{item.source} · {item.date}</small><b>{item.title}</b>{!item.source.startsWith("Демо") && <p className="news-summary">{item.summary}</p>}<div><button onClick={() => onDiscuss(item)}>Обсудить</button><a href={item.url} target="_blank" rel="noreferrer">Источник ↗</a></div></article>)}
      <p className="news-disclaimer">Новости и личные истории Миры показаны отдельно.</p>
    </section>
  );
}
