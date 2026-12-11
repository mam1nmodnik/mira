import type { CompanionState, Preferences } from "../model/types";

type MemorySettingsViewProps = {
  state: CompanionState;
  onChangePreference: (key: keyof Preferences, value: number | boolean, label: string) => void;
  onResetAdaptation: () => void;
  onDeleteMemory: (id: string) => void;
};

export function MemorySettingsView({ state, onChangePreference, onResetAdaptation, onDeleteMemory }: MemorySettingsViewProps) {
  const { preferences } = state;
  return (
    <section className="page-view">
      <div className="page-intro"><span className="eyebrow">НАСТРОЙКИ И ПАМЯТЬ</span><h1>Что Мира запоминает</h1><p>Факты, которые ты сообщил в переписке, хранятся локально. Можно удалить каждый отдельно.</p></div>
      <div className="memory-layout">
        <section className="settings-card">
          <div className="settings-heading"><div><h2>Стиль общения</h2><p>Настраивай подачу вручную или кнопками под ответами. Характер Миры не меняется.</p></div><button className="text-button" onClick={onResetAdaptation}>Сбросить адаптацию</button></div>
          <div className="setting-row"><div><b>Теплота</b><small>Мира отвечает мягче и добавляет больше контекста</small></div><div className="stepper"><button onClick={() => onChangePreference("warmth", Math.max(0, preferences.warmth - 1), "Теплота уменьшена на один шаг.")}>−</button><span>{preferences.warmth}/3</span><button onClick={() => onChangePreference("warmth", Math.min(3, preferences.warmth + 1), "Теплота увеличена на один шаг.")}>+</button></div></div>
          <div className="setting-row"><div><b>Инициативность</b><small>Как часто Мира сама задаёт вопрос</small></div><div className="stepper"><button onClick={() => onChangePreference("initiative", Math.max(0, preferences.initiative - 1), "Инициативность уменьшена на один шаг.")}>−</button><span>{preferences.initiative}/3</span><button onClick={() => onChangePreference("initiative", Math.min(3, preferences.initiative + 1), "Инициативность увеличена на один шаг.")}>+</button></div></div>
          <div className="setting-row"><div><b>Короткие ответы</b><small>Переключи длину реплик</small></div><button className={preferences.concise ? "toggle on" : "toggle"} aria-pressed={preferences.concise} onClick={() => onChangePreference("concise", !preferences.concise, preferences.concise ? "Возвращены развёрнутые ответы." : "Включены короткие ответы.")}><i /></button></div>
          <div className="adapt-log"><b>Что изменило поведение</b>{state.adaptationLog.slice(0, 4).map((item, index) => <p key={`${item}-${index}`}><i />{item}</p>)}</div>
        </section>
        <section className="settings-card memory-card">
          <div className="settings-heading"><div><h2>Запомненные факты</h2><p>Напиши «Запомни, что …», «Я работаю …» или «У меня есть …», чтобы сохранить важный факт.</p></div><span className="count-badge">{state.memories.length}</span></div>
          {state.memories.length === 0 ? <div className="empty-memory">Пока пусто. Скажи Мире, что тебе нравится или что стоит помнить.</div> : state.memories.map((memory) => <article className="memory-item" key={memory.id}><span>✳</span><div><b>{memory.text}</b><small>{memory.source} · {memory.time}</small></div><button title="Удалить факт" onClick={() => onDeleteMemory(memory.id)}>×</button></article>)}
          <div className="local-storage-note"><span>⌑</span> Эти данные находятся только в localStorage этого браузера.</div>
        </section>
      </div>
    </section>
  );
}
