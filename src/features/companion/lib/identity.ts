export function timeNow() {
  return new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

export function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `mira-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
