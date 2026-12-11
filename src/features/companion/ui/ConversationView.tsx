import type { Message, PreferenceFeedback, Preferences } from "../model/types";
import { characterProfile } from "../model/character";
import { MessageComposer } from "./MessageComposer";
import { MessageList } from "./MessageList";

type ConversationViewProps = {
  messages: Message[];
  draft: string;
  isTyping: boolean;
  preferences: Preferences;
  onFeedback: (feedback: PreferenceFeedback) => void;
  onDraftChange: (value: string) => void;
  onSend: () => void;
  onPreset: (text: string) => void;
  onShowStories: () => void;
};

const quickPrompts = ["Как прошёл твой день?", "Расскажи что-нибудь про Лёшу", "Какие новости в Тольятти?"];

export function ConversationView({ messages, draft, isTyping, preferences, onFeedback, onDraftChange, onSend, onPreset, onShowStories }: ConversationViewProps) {
  return (
    <div className="conversation">
      <div className="conversation-heading">
        <div className="avatar avatar-medium"><span>м</span><i /></div>
        <div><h1>Привет, я Мира</h1><p>{characterProfile.age} лет · {characterProfile.city}, книжный магазин и прогулки у Волги.</p></div>
        <button className="quiet-button" onClick={onShowStories}>О её жизни <span>↗</span></button>
      </div>
      <MessageList messages={messages} isTyping={isTyping} preferences={preferences} onFeedback={onFeedback} />
      <div className="quick-prompts">
        {quickPrompts.map((prompt, index) => (
          <button key={prompt} onClick={() => onPreset(index === 1 ? "Расскажи что-нибудь про Лёшу" : prompt)}>
            {index === 1 ? "Что там у Лёши?" : index === 2 ? "Новости города" : prompt}
          </button>
        ))}
      </div>
      <MessageComposer draft={draft} isDisabled={isTyping} onDraftChange={onDraftChange} onSubmit={onSend} />
    </div>
  );
}
