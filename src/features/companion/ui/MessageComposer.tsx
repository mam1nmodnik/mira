import type { FormEvent, KeyboardEvent } from "react";

type MessageComposerProps = {
  draft: string;
  isDisabled: boolean;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
};

export function MessageComposer({ draft, isDisabled, onDraftChange, onSubmit }: MessageComposerProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea value={draft} onChange={(event) => onDraftChange(event.target.value)} onKeyDown={handleKeyDown} placeholder="Напиши Мире что-нибудь…" aria-label="Сообщение для Миры" rows={1} />
      <div className="composer-footer"><span>Enter — отправить · Shift + Enter — новая строка</span><button type="submit" disabled={!draft.trim() || isDisabled} aria-label="Отправить сообщение">↑</button></div>
    </form>
  );
}
