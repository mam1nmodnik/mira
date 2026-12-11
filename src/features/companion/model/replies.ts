import { makeId } from "../lib/identity";
import { moodLabels } from "./initialState";
import { friendStoryMilestones, getFriendStoryProgress } from "./friendStories";
import type { CompanionState, LocalReply, Mood, Story } from "./types";

export function makeMiraReply(text: string, state: CompanionState): LocalReply {
  const lower = text.toLocaleLowerCase("ru-RU");
  const isExhausted = /устал[а-я]*|вымотал[а-я]*|нет сил|сил совсем нет|не выспал[а-я]*|выгорел[а-я]*|перегруз[а-я]*/.test(lower);
  const isDistressed = /тяжело|груст[а-я]*|нехорошо|плох[а-я]*|тревож[а-я]*|одинок[а-я]*|страшно|страшит|пережива[а-я]*|опустош[а-я]*|подавлен[а-я]*|больно|не справляюсь/.test(lower);
  const isFrustrated = /бесит|злит|раздраж[а-я]*|достал[а-я]*|надоел[а-я]*|сорвал[а-я]*|несправедлив[а-я]*/.test(lower);
  const isHappy = /рад(?:а|ы|ость|уюсь|ует)|классно|получилось|смешно|хорошо|счастлив[а-я]*|доволен|довольна|горжусь|вдохновл[а-я]*|приятно|повезло|сдал экзамен|получил работу/.test(lower);
  const isConfused = /не понимаю|запутал[а-я]*|сомнева[а-я]*|не знаю,? что делать|не могу решить|непонятно/.test(lower);
  const isNews = /новост|что происходит|что нового|город|тольятти|самар/.test(lower);
  const isFriend = /лёш|леш|друг|мастерск/.test(lower);
  const asksOpinion = /ты согласн|согласна ли|как думаешь|по-твоему|по твоему|ты считаешь|прав ли я|что думаешь/.test(lower);
  const asksCurrentFact = /какой сейчас (?:курс|погода|расписан)|кто сейчас|есть ли сейчас|правда ли|точно ли|подтверди/.test(lower);
  const explicitMemory = text.match(/запомни(?:\s*,?\s*что)?\s*[:—-]?\s*(.{3,100})/i)?.[1];
  const personalFact = text.match(/(?:я люблю|мне нравится|я предпочитаю|я живу|я работаю|у меня есть)\s+.{3,100}/i)?.[0];
  const memory = (explicitMemory ?? personalFact)?.trim().replace(/^[,;:\s]+/, "").replace(/[.!?]+$/, "");
  const asksAboutMemory = /что я люблю|что мне нравится|что ты помнишь обо мне|что ты обо мне помнишь|что запомнила обо мне/i.test(lower);
  const userMemories = state.memories.filter((item) => item.source === "сохранено из сообщения");

  if (asksAboutMemory) {
    return {
      text: userMemories.length
        ? `Ты просил меня запомнить: ${userMemories.slice(0, 4).map((item) => `«${item.text}»`).join(", ")}. Если что-то изменилось, поправь меня.`
        : "Пока я ничего не сохранила о тебе. Можешь написать, например: «Запомни: я люблю…».",
      mood: "curious",
      reason: userMemories.length ? "Мира использовала сохранённые факты о тебе." : "В памяти пока нет фактов о пользователе.",
    };
  }

  if (isExhausted) {
    return {
      text: state.preferences.concise
        ? "Похоже, ты вымотался. Хочешь рассказать или лучше отвлечься?"
        : "Похоже, накопилась усталость — если я правильно поняла. Не обязательно сейчас всё разбирать: хочешь выговориться или поговорить о чём-нибудь лёгком?",
      mood: "tired",
      reason: "Ты написал про усталость или нехватку сил; Мира стала отвечать тише и бережнее.",
      memory,
    };
  }
  if (isDistressed) {
    return {
      text: state.preferences.concise
        ? "Похоже, сегодня тяжеловато. Не буду угадывать за тебя — хочешь рассказать, что больше всего вымотало?"
        : "Похоже, день забрал много сил. Я не могу точно знать, что у тебя внутри, но могу послушать. Что сейчас сильнее всего вымотало — сама работа или всё накопилось?",
      mood: "tender",
      reason: "Ты поделился тяжёлым переживанием; Мира стала отвечать бережнее, не делая выводов за тебя.",
      memory,
    };
  }
  if (isFrustrated) {
    return {
      text: state.preferences.concise
        ? "Похоже, это тебя разозлило. Хочешь рассказать, что случилось?"
        : "Похоже, ситуация тебя задела или разозлила — могу ошибаться. Хочешь просто выговориться или вместе понять, что делать дальше?",
      mood: "tender",
      reason: "Ты описал раздражение или несправедливость; Мира сменила тон на более бережный.",
      memory,
    };
  }
  if (isHappy) {
    return { text: "О, вот это уже звучит как хороший поворот! Расскажешь, что получилось? Я теперь тоже немного радуюсь за тебя.", mood: "bright", reason: "Ты поделился хорошей новостью, и настроение Миры стало бодрее.", memory };
  }
  if (isNews) {
    return {
      text: "Могу обсудить новости Тольятти. Сейчас у меня есть демонстрационные карточки, а свежую ленту можно попробовать загрузить справа. Если источник откроется, я отделю публикацию от своих вымышленных историй.",
      mood: "curious",
      reason: "Разговор о городе переключил Миру в любопытное настроение.",
      memory,
    };
  }
  if (asksOpinion) {
    return {
      text: "Не уверена, что согласна с этим полностью. Мне кажется, тут может быть и другая сторона — но я могу ошибаться. Что для тебя главный аргумент?",
      mood: "curious",
      reason: "Мира обозначила собственную точку зрения и оставила место для другого мнения.",
      memory,
    };
  }
  if (asksCurrentFact) {
    return {
      text: "Не могу надёжно проверить это в локальном режиме, поэтому не хочу выдавать догадку за факт. Если пришлёшь источник или уточнишь контекст, разберём вместе.",
      mood: "curious",
      reason: "Мира не стала утверждать непроверенный актуальный факт.",
      memory,
    };
  }
  if (isConfused) {
    return {
      text: state.preferences.concise
        ? "Давай разберём по одному. Что сейчас запутало сильнее всего?"
        : "Когда всё смешалось, не обязательно решать сразу. Давай разложим по частям: в чём именно ты сейчас сомневаешься?",
      mood: "curious",
      reason: "Ты написал, что запутался или сомневаешься; Мира переключилась на спокойное совместное разбирательство.",
      memory,
    };
  }
  if (isFriend) {
    const friendProgress = getFriendStoryProgress(state.stories, state.friendStoryProgress);
    if (friendProgress > 0) {
      const latestMilestone = friendStoryMilestones[friendProgress - 1];
      return {
        text: `У Лёши сейчас так: ${latestMilestone.text} Это уже случившееся событие, а не новая история. Посмотрим, как у него пойдёт дальше.`,
        mood: "bright",
        reason: "Мира продолжила уже сохранённую историю о Лёше, не повторяя событие как новое.",
        memory,
      };
    }
    const firstMilestone = friendStoryMilestones[0];
    const friendStory: Story = {
      id: makeId(),
      title: firstMilestone.title,
      text: firstMilestone.text,
      date: "Только что",
      mood: firstMilestone.mood,
    };
    return {
      text: "Кстати, у Лёши хорошие новости: он прислал фото первой полки, которую собрал сам. Говорит, уже почти перестал путать склад с комнатой отдыха. Я обещала занести ему кофе на выходных.",
      mood: "bright",
      reason: "У Миры появились новости о друге Лёше.",
      memory,
      story: friendStory,
    };
  }
  if (memory) {
    return { text: `Запомнила: «${memory}». Сохраню это в памяти на этом устройстве. Если передумаешь, факт можно удалить в разделе «Память».`, mood: "calm", reason: "Ты попросил сохранить факт, Мира отметила это и обновила память.", memory };
  }

  const warmth = state.preferences.warmth;
  const prompt = text.trim().replace(/[?!.]+$/, "");
  const replies = [
    "Поняла. Спасибо, что рассказал.",
    `Интересно. А что для тебя самое важное в «${prompt.slice(0, 55)}»?`,
    `Я задумалась про «${prompt.slice(0, 55)}». А ты сам к этому как пришёл?`,
    "Слушаю внимательно. Хочешь, я сначала просто побуду рядом или вместе подумаем, что делать?",
  ];
  const initiative = state.preferences.initiative;
  let reply = state.preferences.concise
    ? initiative === 0
      ? "Поняла."
      : initiative === 3
        ? "Поняла. Хочешь, я предложу тему?"
        : "Поняла. А ты сам как к этому относишься?"
    : initiative === 0
      ? "Поняла. Спасибо, что рассказал."
      : initiative === 1
        ? `Я услышала тебя про «${prompt.slice(0, 55)}».`
        : initiative === 3
          ? `${replies[Math.min(3, Math.max(0, warmth))]} И ещё: хочешь, я предложу тему?`
          : replies[Math.min(3, Math.max(1, warmth))];
  const moodText: Record<Mood, string> = {
    bright: "У меня сейчас бодрый настрой, так что я с интересом слушаю.",
    calm: "Я слушаю спокойно, без спешки.",
    tender: "Отвечу бережно — рассказывай в своём темпе.",
    curious: "Теперь мне самой стало любопытно.",
    tired: "Я сегодня немного устала, поэтому отвечу тише обычного.",
  };
  if (!state.preferences.concise && !isNews && !isFriend) reply = `${moodText[state.mood]} ${reply}`;
  const nextMood = /\?/.test(text) ? "curious" : state.mood;
  return {
    text: reply,
    mood: nextMood,
    reason: /\?/.test(text)
      ? "В твоём сообщении был вопрос — Мира стала любопытнее."
      : `Сохранилось настроение «${moodLabels[state.mood].toLocaleLowerCase("ru-RU")}»: ${moodText[state.mood]}`,
    memory,
  };
}

export function getMoodCopy(mood: Mood) {
  switch (mood) {
    case "bright": return "Утром успела прогуляться у Волги";
    case "calm": return "День проходит размеренно";
    case "tender": return "Сейчас отвечает особенно бережно";
    case "curious": return "Ей хочется узнать побольше";
    case "tired": return "Сегодня у Миры мало энергии";
  }
}
