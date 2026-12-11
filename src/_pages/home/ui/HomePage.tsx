"use client";

import { useEffect, useRef, useState } from "react";
import {
  ContextRail,
  ConversationView,
  demoNews,
  fetchTolyattiNews,
  initialState,
  loadSavedState,
  makeId,
  makeMiraReply,
  MemorySettingsView,
  moodLabels,
  requestModelReply,
  Sidebar,
  StoryView,
  timeNow,
  STORAGE_KEY,
} from "@/features/companion";
import type { AiMode, CompanionState, Message, NewsItem, PreferenceFeedback, Preferences, View } from "@/features/companion";

export function HomePage() {
  const [state, setState] = useState<CompanionState>(initialState);
  const [stateReady, setStateReady] = useState(false);
  const stateRef = useRef(state);
  const [view, setView] = useState<View>("chat");
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [aiMode, setAiMode] = useState<AiMode>("local");
  const [aiIssue, setAiIssue] = useState<string | null>(null);
  const [news, setNews] = useState<NewsItem[]>(demoNews);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsMessage, setNewsMessage] = useState("Показаны примеры. Нажми обновить, чтобы запросить свежую ленту.");
  const [newsFailure, setNewsFailure] = useState(false);

  useEffect(() => {
    const savedState = loadSavedState();
    stateRef.current = savedState;
    setState(savedState);
    setStateReady(true);
  }, []);

  useEffect(() => {
    if (!stateReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The app remains usable when browser storage is disabled or full.
    }
  }, [state, stateReady]);

  useEffect(() => {
    void fetch("/api/status")
      .then((response) => response.ok ? response.json() as Promise<{ mode?: string }> : null)
      .then((data) => { if (data?.mode === "gigachat") setAiMode("gigachat"); })
      .catch(() => setAiMode("local"));
  }, []);

  function updateState(updater: (previous: CompanionState) => CompanionState) {
    const next = updater(stateRef.current);
    stateRef.current = next;
    setState(next);
  }

  function sendMessage(textValue = draft) {
    const text = textValue.trim();
    if (!text || isTyping) return;
    const userMessage: Message = { id: makeId(), role: "you", text, time: timeNow() };
    updateState((previous) => ({ ...previous, messages: [...previous.messages, userMessage] }));
    setDraft("");
    setIsTyping(true);
    setAiIssue(null);
    window.setTimeout(async () => {
      const current = stateRef.current;
      const localResponse = makeMiraReply(text, current);
      const modelText = aiMode === "gigachat" ? await requestModelReply(text, current) : null;
      if (aiMode === "gigachat" && !modelText) {
        setAiMode("local");
        setAiIssue("GigaChat временно недоступен. Ответила локальная версия; переписка сохранена.");
      }
      const response = modelText ? { ...localResponse, text: modelText } : localResponse;
      const miraMessage: Message = { id: makeId(), role: "mira", text: response.text, time: timeNow() };
      updateState((previous) => {
        let memories = previous.memories;
        if (response.memory && !memories.some((item) => item.text.toLocaleLowerCase("ru-RU") === response.memory?.toLocaleLowerCase("ru-RU"))) {
          memories = [{ id: makeId(), text: response.memory, source: "сохранено из сообщения", time: "только что" }, ...memories];
        }
        const stories = response.story ? [response.story, ...previous.stories] : previous.stories;
        return {
          ...previous,
          messages: [...previous.messages, miraMessage],
          memories,
          stories,
          friendStoryProgress: response.story
            ? Math.max(previous.friendStoryProgress ?? 0, 1)
            : previous.friendStoryProgress,
          mood: response.mood,
          moodReason: response.reason,
        };
      });
      setIsTyping(false);
    }, 650);
  }

  function changePreference(key: keyof Preferences, value: number | boolean, label: string) {
    updateState((previous) => ({
      ...previous,
      preferences: { ...previous.preferences, [key]: value },
      adaptationLog: [label, ...previous.adaptationLog].slice(0, 6),
    }));
  }

  function applyPreferenceFeedback(feedback: PreferenceFeedback) {
    updateState((previous) => {
      if (feedback === "warmer") {
        const warmth = Math.min(3, previous.preferences.warmth + 1);
        return {
          ...previous,
          preferences: { ...previous.preferences, warmth },
          adaptationLog: [`По обратной связи: теплота повышена до ${warmth}/3.`, ...previous.adaptationLog].slice(0, 6),
        };
      }

      if (feedback === "shorter") {
        return {
          ...previous,
          preferences: { ...previous.preferences, concise: true },
          adaptationLog: ["По обратной связи: включены короткие ответы.", ...previous.adaptationLog].slice(0, 6),
        };
      }

      const initiative = Math.max(0, previous.preferences.initiative - 1);
      return {
        ...previous,
        preferences: { ...previous.preferences, initiative },
        adaptationLog: [`По обратной связи: инициативность снижена до ${initiative}/3.`, ...previous.adaptationLog].slice(0, 6),
      };
    });
  }

  function resetAdaptation() {
    updateState((previous) => ({
      ...previous,
      preferences: initialState.preferences,
      adaptationLog: ["Настройки общения сброшены к начальным значениям.", ...previous.adaptationLog].slice(0, 6),
    }));
  }

  function deleteMemory(id: string) {
    updateState((previous) => ({ ...previous, memories: previous.memories.filter((memory) => memory.id !== id) }));
  }

  function resetDemo() {
    updateState(() => initialState);
    setAiIssue(null);
    setNews(demoNews);
    setNewsFailure(false);
    setNewsMessage("Показаны примеры. Нажми обновить, чтобы запросить свежую ленту.");
  }

  async function refreshNews() {
    setNewsLoading(true);
    setNewsFailure(false);
    setNewsMessage("Запрашиваю RSS-ленту новостей о Тольятти…");
    try {
      setNews(await fetchTolyattiNews());
      setNewsMessage("Свежая лента загружена из Google News RSS.");
    } catch {
      setNews(demoNews);
      setNewsFailure(true);
      setNewsMessage("Не удалось получить RSS. Оставила демонстрационные примеры — переписка и память работают локально.");
    } finally {
      setNewsLoading(false);
    }
  }

  function discussNews(item: NewsItem) {
    const message: Message = {
      id: makeId(),
      role: "mira",
      text: `Нашла публикацию «${item.title}» (${item.source}, ${item.date}). ${item.summary} Это краткие данные RSS, а не полный текст статьи. Что ты об этом думаешь?`,
      time: timeNow(),
      newsTitle: item.title,
      newsSource: item.source,
      newsDate: item.date,
      newsSummary: item.summary,
      newsUrl: item.url,
    };
    updateState((previous) => ({ ...previous, messages: [...previous.messages, message], mood: "curious", moodReason: "Ты открыл новостной материал; Мира переключилась на обсуждение города." }));
    setView("chat");
  }

  const viewLabel = view === "chat" ? "Диалог" : view === "stories" ? "Истории" : "Память";

  return (
    <div className="app-shell">
      <Sidebar view={view} mood={state.mood} storyCount={state.stories.length} memoryCount={state.memories.length} onChangeView={setView} onReset={resetDemo} />
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Мира</span><i>/</i><b>{viewLabel}</b></div>
          <div className="top-actions"><span className={aiMode === "gigachat" ? "ai-mode connected" : "ai-mode"}>{aiMode === "gigachat" ? "GigaChat подключён" : "Локальный режим"}</span><span className="online-pill"><i /> рядом</span><button className="icon-btn" title="О проекте" onClick={() => setView("memory")}>•••</button></div>
        </header>
        {aiIssue && <p className="ai-issue" role="status">{aiIssue}</p>}

        {view === "chat" && <section className="workspace">
          <ConversationView messages={state.messages} draft={draft} isTyping={isTyping} preferences={state.preferences} onFeedback={applyPreferenceFeedback} onDraftChange={setDraft} onSend={() => sendMessage()} onPreset={(text) => sendMessage(text)} onShowStories={() => setView("stories")} />
          <ContextRail mood={state.mood} moodReason={state.moodReason} latestStory={state.stories[0]} news={news} newsLoading={newsLoading} newsFailure={newsFailure} newsMessage={newsMessage} onShowStories={() => setView("stories")} onRefreshNews={() => void refreshNews()} onDiscussNews={discussNews} />
        </section>}
        {view === "stories" && <StoryView stories={state.stories} />}
        {view === "memory" && <MemorySettingsView state={state} onChangePreference={changePreference} onResetAdaptation={resetAdaptation} onDeleteMemory={deleteMemory} />}

        <footer className="app-footer"><span>Демо-прототип · Мира, 26 · Тольятти</span><button onClick={() => setView("memory")}>О приватности и адаптации ↗</button></footer>
      </main>
    </div>
  );
}
