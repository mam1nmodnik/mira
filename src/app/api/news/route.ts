export const runtime = "nodejs";

const NEWS_FEED_URL = "https://news.google.com/rss/search?q="
  + encodeURIComponent("Тольятти when:7d")
  + "&hl=ru&gl=RU&ceid=RU:ru";

export async function GET() {
  try {
    const response = await fetch(NEWS_FEED_URL, {
      headers: { accept: "application/rss+xml, application/xml, text/xml" },
      cache: "no-store",
      signal: AbortSignal.timeout(9_000),
    });
    if (!response.ok) {
      return Response.json({ error: "Не удалось загрузить RSS-ленту" }, { status: 502 });
    }

    const xml = await response.text();
    if (!xml.includes("<rss") && !xml.includes("<feed")) {
      return Response.json({ error: "Источник вернул некорректную RSS-ленту" }, { status: 502 });
    }

    return new Response(xml, {
      headers: {
        "content-type": "application/rss+xml; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  } catch {
    return Response.json({ error: "Новостная лента временно недоступна" }, { status: 502 });
  }
}
