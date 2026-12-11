import type { CompanionState, Mood, NewsItem } from "./types";

export const STORAGE_KEY = "mira-companion-v1";

export const demoNews: NewsItem[] = [
  {
    title: "В Тольятти готовят городские площадки к зимнему сезону",
    source: "Демо-новость · сохранённый пример",
    date: "пример данных",
    url: "https://tgl.ru/",
    summary: "Пример новости нужен, чтобы показать карточку, обсуждение и ссылку на источник, когда RSS временно недоступен.",
  },
  {
    title: "В Самарской области обновили расписание культурных событий",
    source: "Демо-новость · сохранённый пример",
    date: "пример данных",
    url: "https://www.samregion.ru/",
    summary: "Это демонстрационные данные, а не актуальная новостная публикация.",
  },
];

export const initialState: CompanionState = {
  messages: [
    { id: "m1", role: "mira", text: "Привет! Я как раз вернулась с набережной — там сегодня такой ветер, что шарф пытался начать самостоятельную жизнь. Как у тебя день?", time: "20:14" },
    { id: "m2", role: "you", text: "Устал немного, но день в целом нормальный.", time: "20:15" },
    { id: "m3", role: "mira", text: "Похоже, сил под конец дня осталось не так много. Не буду делать вид, что точно знаю, как ты себя чувствуешь. Хочешь выговориться или лучше отвлечься?", time: "20:15" },
  ],
  memories: [],
  stories: [
    { id: "story1", title: "Лёша и новая работа", text: "Лёша начал работать в небольшой мастерской. Пока привыкает к ранним сменам и присылает Мире фотографии нелепых кружек из комнаты отдыха.", date: "Вчера", mood: "спокойная гордость" },
    { id: "story2", title: "Набережная после дождя", text: "Мира прошлась вдоль Волги после дождя. Вода была почти стальной, зато на обратном пути она нашла маленькую кофейню, которую давно хотела проверить.", date: "Позавчера", mood: "любопытство" },
  ],
  mood: "tender",
  moodReason: "Ты написал, что устал; Мира переключилась на бережный тон.",
  preferences: { warmth: 2, initiative: 2, concise: false },
  adaptationLog: ["Начальные настройки: тёплый тон, средняя инициативность, развёрнутые ответы."],
};

export const moodLabels: Record<Mood, string> = {
  bright: "Воодушевлённая",
  calm: "Спокойная",
  tender: "Бережная",
  curious: "Любопытная",
  tired: "Уставшая",
};

export const moodColors: Record<Mood, string> = {
  bright: "mood-bright",
  calm: "mood-calm",
  tender: "mood-tender",
  curious: "mood-curious",
  tired: "mood-tired",
};
