// The shop works in Phnom Penh time (UTC+7, no summer time). The server saves UTC.
export const SHOP_TIME_ZONE = 'Asia/Phnom_Penh';
export const SHOP_UTC_OFFSET = '+0700'; // for Angular's formatDate / the localDate pipe

// An ISO time from the server -> the text a datetime-local input needs, in Phnom Penh time.
// Example: "2026-12-20T02:00:00+00:00" -> "2026-12-20T09:00". It does not depend on the
// time zone of the computer, so staff abroad see the same times.
export function toShopInput(iso: string | null): string {
  if (!iso) {
    return '';
  }
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: SHOP_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

  return `${part('year')}-${part('month')}-${part('day')}T${part('hour')}:${part('minute')}`;
}
