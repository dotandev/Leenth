import { redis } from './redis';
import {
  RateLimitRequest,
  RateLimitResponse,
} from './types';

const DEFAULT_LIMIT = 10;
const DEFAULT_WINDOW_SECONDS = 60;

export async function checkRateLimit(
  { identifier, resource }: RateLimitRequest,
): Promise<RateLimitResponse> {
  const window = DEFAULT_WINDOW_SECONDS;
  const limit = DEFAULT_LIMIT;

  const key = `rl:${identifier}:${resource}`;

  const tx = redis.multi();

  tx.incr(key);
  tx.ttl(key);

  const [count, ttl] = await tx.exec().then((results) =>
    results?.map((r) => r[1]),
  ) as [number, number];

  if (ttl === -1) {
    await redis.expire(key, window);
  }

  if (count > limit) {
    return {
      allowed: false,
      retryAfterSeconds: ttl > 0 ? ttl : window,
    };
  }

  return {
    allowed: true,
    remaining: limit - count,
    limit,
    windowSeconds: window,
  };
}
