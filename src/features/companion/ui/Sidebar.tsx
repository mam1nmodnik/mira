import { moodColors, moodLabels } from "../model/initialState";
import { characterProfile } from "../model/character";
import type { Mood, View } from "../model/types";
import { moodSymbol } from "./moodSymbol";

type SidebarProps = {
  view: View;
  mood: Mood;
  storyCount: number;
  memoryCount: number;
  onChangeView: (view: View) => void;
  onReset: () => void;
};

export function Sidebar({ view, mood, storyCount, memoryCount, onChangeView, onReset }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onChangeView("chat"); }}>
        <span className="brand-mark">m</span>
        <span className="brand-copy"><b>mira</b><small>living companion</small></span>
      </a>
      <div className="profile-mini">
        <div className="avatar avatar-large"><span>м</span><i /></div>
        <div><b>{characterProfile.name}</b><small>{characterProfile.city} · {characterProfile.country}</small></div>
      </div>
      <nav className="main-nav" aria-label="Основная навигация">
        <button className={view === "chat" ? "nav-item active" : "nav-item"} onClick={() => onChangeView("chat")}><span>◉</span> Диалог <kbd>1</kbd></button>
        <button className={view === "stories" ? "nav-item active" : "nav-item"} onClick={() => onChangeView("stories")}><span>▤</span> Истории <kbd>{storyCount}</kbd></button>
        <button className={view === "memory" ? "nav-item active" : "nav-item"} onClick={() => onChangeView("memory")}><span>✳</span> Память <kbd>{memoryCount}</kbd></button>
      </nav>
      <div className="sidebar-bottom">
        <div className={`mood-mini ${moodColors[mood]}`}>
          <div className="mood-icon">{moodSymbol(mood)}</div>
          <div><small>СЕЙЧАС МИРА</small><b>{moodLabels[mood]}</b></div>
          <span className="pulse-dot" />
        </div>
        <p className="privacy-note"><span>⌑</span> История хранится в этом браузере</p>
        <button className="reset-link" onClick={onReset}>Сбросить демо</button>
      </div>
    </aside>
  );
}
