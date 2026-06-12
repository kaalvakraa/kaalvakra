import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// ---------------------------------------------------------------------------
// Upstash Redis-backed rate limiter
// Works correctly across all Vercel serverless instances (unlike in-memory Map)
//
// Setup:
//   1. Create a free Redis database at https://console.upstash.com
//   2. Add to .env.local:
//        UPSTASH_REDIS_REST_URL=https://your-db.upstash.io
//        UPSTASH_REDIS_REST_TOKEN=your-token
//   3. npm install @upstash/ratelimit @upstash/redis
// ---------------------------------------------------------------------------

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// Cache limiter instances so we don't recreate them on every request
const limiters = new Map<string, Ratelimit>()

function getLimiter(limit: number, windowMs: number): Ratelimit {
  const cacheKey = `${limit}:${windowMs}`
  if (!limiters.has(cacheKey)) {
    limiters.set(
      cacheKey,
      new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limit, `${Math.round(windowMs / 1000)} s`),
        prefix: 'kv_rl', // namespace all keys under kv_rl: in Redis
      }),
    )
  }
  return limiters.get(cacheKey)!
}

/**
 * Returns true if the request is allowed, false if rate-limited.
 * @param key      unique identifier (e.g. `bookings:${ip}`)
 * @param limit    max requests per window
 * @param windowMs window duration in milliseconds
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const limiter = getLimiter(limit, windowMs)
  const { success } = await limiter.limit(key)
  return success
}