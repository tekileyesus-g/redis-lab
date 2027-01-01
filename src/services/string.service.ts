import redis from "../config/redis.js";

const KEY_PREFIX = "redis-lab:string:";

function createKey(key: string): string {
  return `${KEY_PREFIX}${key}`;
}

// Store a string
export async function setString(
  key: string,
  value: string,
  ttlSeconds?: number,
) {
  const redisKey = createKey(key);
  if (ttlSeconds) {
    return redis.set(redisKey, value, "EX", ttlSeconds);
  }
  return redis.set(redisKey, value);
}

// Retrieve a string
export async function getString(key: string) {
  return redis.get(createKey(key));
}

// Increment a number
export async function incrementString(key: string) {
  return redis.incr(createKey(key));
}

// Decrement a number
export async function decrementString(key: string) {
  return redis.decr(createKey(key));
}

// Get remaining expiration time
export async function getTTL(key: string) {
  return redis.ttl(createKey(key));
}

// Delete a key
export async function deleteString(key: string) {
  return redis.del(createKey(key));
}

