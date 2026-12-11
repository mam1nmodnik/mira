import type { Story } from "../model/types";
import { characterProfile } from "../model/character";

type StoryViewProps = { stories: Story[] };

export function StoryView({ stories }: StoryViewProps) {
  return (
    <section className="page-view">
      <div className="page-intro"><span className="eyebrow">ЖИЗНЬ ПРОДОЛЖАЕТСЯ</span><h1>Жизнь Миры</h1><p>Здесь собраны устойчивые черты персонажа, её близкие и вымышленные события, которые продолжаются между разговорами.</p></div>
      <section className="character-profile" aria-labelledby="character-profile-heading">
        <div className="character-profile-intro">
          <div className="avatar avatar-medium"><span>м</span><i /></div>
          <div><span className="eyebrow">ПОСТОЯННЫЕ ЧЕРТЫ</span><h2 id="character-profile-heading">{characterProfile.name}</h2><p>{characterProfile.age} лет · {characterProfile.city}, {characterProfile.country}</p></div>
        </div>
        <p className="character-biography">{characterProfile.biography}</p>
        <div className="character-profile-columns">
          <section><h3>Характер и повседневность</h3><p>{characterProfile.work}</p><ul>{characterProfile.personality.map((trait) => <li key={trait}>{trait}</li>)}{characterProfile.habits.map((habit) => <li key={habit}>{habit}</li>)}</ul></section>
          <section><h3>Интересы</h3><ul>{characterProfile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul></section>
        </div>
        <div className="character-friends"><h3>Люди рядом</h3><div>{characterProfile.friends.map((friend) => <article key={friend.name}><b>{friend.name}</b><small>{friend.relationship}</small><p>{friend.work}. {friend.details}</p></article>)}</div></div>
      </section>
      <h2 className="story-section-heading">Истории и события</h2>
      <div className="story-grid">{stories.map((story) => <article className="story-card" key={story.id}><div className="story-card-top"><span>✳</span><time>{story.date}</time></div><h2>{story.title}</h2><p>{story.text}</p><small>Настроение истории · {story.mood}</small></article>)}</div>
      <div className="fiction-label"><span>✎</span><p><b>Мира, её биография, друзья и личные истории — вымышленные.</b> Истории развиваются по внутренним сценариям; реальные новости показаны отдельно со ссылками на источники.</p></div>
    </section>
  );
}
