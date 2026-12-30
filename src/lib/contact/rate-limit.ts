export const CONTACT_RATE_LIMIT_MAX_REQUESTS = 5;
export const CONTACT_RATE_LIMIT_WINDOW_SECONDS = 60 * 60;

const windowMs = CONTACT_RATE_LIMIT_WINDOW_SECONDS * 1000;
const requestTimesByIp = new Map<string, number[]>();

const removeExpiredEntries = (now: number) => {
  requestTimesByIp.forEach((times, ip) => {
    const activeTimes = times.filter((time) => time > now - windowMs);
    if (activeTimes.length > 0) {
      requestTimesByIp.set(ip, activeTimes);
    } else {
      requestTimesByIp.delete(ip);
    }
  });
};

export const getClientIp = (headers: Headers) =>
  headers.get('x-real-ip') ?? headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';

export const isContactRateLimited = (ip: string, now = Date.now()) => {
  removeExpiredEntries(now);

  const times = requestTimesByIp.get(ip) ?? [];
  if (times.length >= CONTACT_RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  requestTimesByIp.set(ip, [...times, now]);
  return false;
};
