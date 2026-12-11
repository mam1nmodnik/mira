import type { Message, PreferenceFeedback, Preferences } from "../model/types";

type MessageListProps = {
  messages: Message[];
  isTyping: boolean;
  preferences: Preferences;
  onFeedback: (feedback: PreferenceFeedback) => void;
};

export function MessageList({ messages, isTyping, preferences, onFeedback }: MessageListProps) {
  return (
    <>
      <div className="day-divider"><span>СЕГОДНЯ</span></div>
      <div className="messages" role="log" aria-live="polite" aria-label="Переписка">
        {messages.map((message) => (
          <article className={`message-row ${message.role === "you" ? "from-you" : ""}`} key={message.id}>
            {message.role === "mira" && <div className="avatar avatar-small"><span>м</span><i /></div>}
            <div className="message-content">
              {message.role === "mira" && <span className="sender-name">Мира</span>}
              <div className="bubble">{message.text}</div>
              {message.role === "mira" && <div className="message-feedback" aria-label="Настроить стиль ответа">
                <button type="button" onClick={() => onFeedback("warmer")} disabled={preferences.warmth >= 3} aria-label="Отвечай мягче">Мягче</button>
                <button type="button" onClick={() => onFeedback("shorter")} disabled={preferences.concise} aria-label="Отвечай короче">Короче</button>
                <button type="button" onClick={() => onFeedback("less-initiative")} disabled={preferences.initiative <= 0} aria-label="Задавай меньше вопросов">Меньше вопросов</button>
              </div>}
              {message.newsTitle && message.newsUrl && <a className="source-link" href={message.newsUrl} target="_blank" rel="noreferrer">Источник новости ↗</a>}
              <time>{message.time}</time>
            </div>
          </article>
        ))}
        {isTyping && <div className="message-row typing"><div className="avatar avatar-small"><span>м</span></div><div className="typing-bubble"><i /><i /><i /></div><span>Мира печатает</span></div>}
      </div>
    </>
  );
}
