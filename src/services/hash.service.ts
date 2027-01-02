import redis from "../config/redis.js";

const KEY_PREFIX = "redis-lab:hash:";

function createKey(key: string): string {
  return `${KEY_PREFIX}${key}`;
}

// Create or update hash fields
export async function setHashFields(
  key: string,
  fields: Record<string, string>,
) {
  const redisKey = createKey(key);
  await redis.hset(redisKey, fields);
}

// Retrieve one field
export async function getHashField(key: string, field: string) {
  const redisKey = createKey(key);
  const value = await redis.hget(redisKey, field);
  return value;
}

// Retrieve all fields
export async function getAllHashFields(key: string) {
  const redisKey = createKey(key);
  const fields = await redis.hgetall(redisKey);
  return fields;
}

// Delete a field
export async function deleteHashField(key: string, field: string) {
  const redisKey = createKey(key);
  const value = await redis.hdel(redisKey, field);
  return value;
}

// Check field existance
export async function existHashField(key: string, field: string) {
  const redisKey = createKey(key);
  const value = await redis.hexists(redisKey, field);
  return value;
}

// Increment numeric field
export async function incrementHashField(
  key: string,
  field: string,
  amount: number,
) {
  const redisKey = createKey(key);
  const value = await redis.hincrby(redisKey, field, amount);
  return value;
}

// Count fields

export async function countHashField(key: string) {
  const redisKey = createKey(key);
  const value = await redis.hlen(redisKey);
  return value;
}
