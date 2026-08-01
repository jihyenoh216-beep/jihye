// Local-time date helpers. (Runtime code — Date is fine here.)

const DAY_MS = 24 * 60 * 60 * 1000;

export const pad2 = (n: number): string => (n < 10 ? `0${n}` : `${n}`);

/** Local YYYY-MM-DD key for a timestamp. */
export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function todayKey(): string {
  return dayKey(Date.now());
}

export function yesterdayKey(): string {
  return dayKey(Date.now() - DAY_MS);
}

export function hourOf(ts: number): number {
  return new Date(ts).getHours();
}

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

export function weekdayLabel(ts: number): string {
  return WEEKDAYS_KO[new Date(ts).getDay()];
}

/** Array of the last `n` day-keys, oldest first, including today. */
export function lastNDayKeys(n: number): string[] {
  const now = Date.now();
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(dayKey(now - i * DAY_MS));
  return out;
}

/** Short label like "8/1" for a day-key. */
export function shortDayLabel(key: string): string {
  const [, m, d] = key.split('-');
  return `${Number(m)}/${Number(d)}`;
}

export function formatTime(ts: number): string {
  const d = new Date(ts);
  const h = d.getHours();
  const ampm = h < 12 ? '오전' : '오후';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${ampm} ${h12}:${pad2(d.getMinutes())}`;
}

/** Next top-of-hour timestamp within the active window, else the window start tomorrow. */
export function nextReminderLabel(startHour: number, endHour: number): string {
  const now = new Date();
  const h = now.getHours();
  if (now.getMinutes() > 0 && h >= startHour && h < endHour) {
    const nh = h + 1;
    return `${nh <= endHour ? nh : startHour}시`;
  }
  if (h < startHour) return `${startHour}시`;
  if (h >= endHour) return `내일 ${startHour}시`;
  return `${h + 1}시`;
}
