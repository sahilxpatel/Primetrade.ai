import { createClient, type RedisClientType } from "redis";
import { env } from "./env";

let redisClient: RedisClientType | null = null;
let redisEnabled = false;

if (env.REDIS_URL) {
  redisClient = createClient({ url: env.REDIS_URL });

  redisClient.on("error", (error) => {
    redisEnabled = false;
    console.error("Redis error:", error);
  });

  redisClient.on("ready", () => {
    redisEnabled = true;
  });

  redisClient.connect().catch((error) => {
    redisEnabled = false;
    console.error("Redis connection failed:", error);
  });
}

export const disconnectRedis = async () => {
  if (redisClient?.isOpen) {
    await redisClient.quit();
  }
};

export const getCache = async <T>(key: string): Promise<T | null> => {
  if (!redisClient || !redisEnabled) {
    return null;
  }

  const value = await redisClient.get(key);
  return value ? (JSON.parse(value) as T) : null;
};

export const setCache = async (key: string, value: unknown, ttlSeconds: number) => {
  if (!redisClient || !redisEnabled) {
    return;
  }

  await redisClient.set(key, JSON.stringify(value), {
    EX: ttlSeconds
  });
};

export const deleteCacheByPattern = async (pattern: string) => {
  if (!redisClient || !redisEnabled) {
    return;
  }

  const keys = await redisClient.keys(pattern);

  if (keys.length > 0) {
    await Promise.all(keys.map((key) => redisClient.del(key)));
  }
};
