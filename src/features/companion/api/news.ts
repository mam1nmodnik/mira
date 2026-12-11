import type { NewsItem } from "../model/types";

export async function fetchTolyattiNews(): Promise<NewsItem[]> {
  const response = await fetch("/api/news", { signal: AbortSignal.timeout(11_000) });
  if (!response.ok) throw new Error("Сервис новостей ответил с ошибкой");

  const xmlText = await response.text();
  const xml = new DOMParser().parseFromString(xmlText, "text/xml");
  if (xml.querySelector("parsererror")) throw new Error("Новостная лента содержит некорректный XML");
  const items = Array.from(xml.querySelectorAll("item")).slice(0, 4).map((item) => {
    const title = item.querySelector("title")?.textContent?.trim() ?? "Новость";
    const url = item.querySelector("link")?.textContent?.trim() ?? "https://news.google.com/";
    const pubDate = item.querySelector("pubDate")?.textContent;
    const source = item.querySelector("source")?.textContent?.trim() ?? "Google News RSS";
    const timestamp = pubDate ? Date.parse(pubDate) : Number.NaN;
    const date = Number.isFinite(timestamp)
      ? new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date(timestamp))
      : "Дата неизвестна";
    const rawSummary = item.querySelector("description")?.textContent?.trim() ?? "";
    const summary = rawSummary
      ? new DOMParser().parseFromString(rawSummary, "text/html").body.textContent?.replace(/\s+/g, " ").trim() || ""
      : "";
    return { title, source, date, url, summary: summary || "В RSS нет краткого описания. Открой публикацию для подробностей." };
  }).filter((item) => item.title.length > 0);

  if (items.length === 0) throw new Error("В ответе нет новостных материалов");
  return items;
}
