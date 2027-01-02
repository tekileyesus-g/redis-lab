import redis from "../config/redis.js";

const KEY_PREFIX = "redis-lab:list:";

function createKey(key: string): string {
  return `${KEY_PREFIX}${key}`;
}

export async function pushToList(key: string, value: string) {
  return redis.rpush(createKey(key), value);
}

export async function pushToListLeft(key: string, value: string) {
  return redis.lpush(createKey(key), value);
}

export async function getList(key: string) {
  return redis.lrange(createKey(key), 0, -1);
}

export async function popFromList(key: string) {
  return redis.lpop(createKey(key));
}

export async function popFromListRignt(key: string) {
  return redis.rpop(createKey(key));
}

export async function getListLength(key: string) {
  return redis.llen(createKey(key));
}
