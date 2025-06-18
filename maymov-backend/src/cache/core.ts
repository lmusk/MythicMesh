import redis from './index';
import { RedisDataType, CacheKey } from './types';
import logger from '../utils/logger';

export async function exists(...keys: CacheKey[]): Promise<boolean> {
  try {
    return (await redis.exists(...keys)) > 0;
  } catch (error) {
    logger.error('Cache exists check failed', { keys, error });
    return false;
  }
}

export async function setValue(key: CacheKey, value: string | number, expireAt?: Date): Promise<void> {
  try {
    const val = value.toString();
    if (expireAt) {
      const ttlSeconds = Math.floor((expireAt.getTime() - Date.now()) / 1000);
      if (ttlSeconds > 0) {
        await redis.set(key, val, 'EX', ttlSeconds);
      } else {
        logger.warn('TTL is not positive. Skipping expiration.', { key });
        await redis.set(key, val);
      }
    } else {
      await redis.set(key, val);
    }
  } catch (error) {
    logger.error('Cache setValue failed', { key, error });
    throw error;
  }
}

export async function getValue(key: CacheKey): Promise<string | null> {
  try {
    return await redis.get(key);
  } catch (error) {
    logger.error('Cache getValue failed', { key, error });
    return null;
  }
}

export async function deleteKey(key: CacheKey): Promise<void> {
  try {
    await redis.del(key);
  } catch (error) {
    logger.error('Cache deleteKey failed', { key, error });
    throw error;
  }
}

export async function deleteKeys(...keys: CacheKey[]): Promise<void> {
  try {
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch (error) {
    logger.error('Cache deleteKeys failed', { keys, error });
    throw error;
  }
}

export async function setJson<T extends object>(key: CacheKey, value: T, expireAt?: Date): Promise<void> {
  try {
    const str = JSON.stringify(value);
    await setValue(key, str, expireAt);
  } catch (error) {
    logger.error('Cache setJson failed', { key, error });
    throw error;
  }
}

export async function getJson<T>(key: CacheKey): Promise<T | null> {
  try {
    const raw = await getValue(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    logger.error('Cache getJson failed', { key, error });
    return null;
  }
}

export async function setList<T>(key: CacheKey, list: T[], expireAt?: Date): Promise<void> {
  try {
    const pipeline = redis.pipeline().del(key);
    list.forEach(item => pipeline.rpush(key, JSON.stringify(item)));
    if (expireAt) {
      pipeline.pexpireat(key, expireAt.getTime());
    }
    await pipeline.exec();
  } catch (error) {
    logger.error('Cache setList failed', { key, error });
    throw error;
  }
}

export async function getList<T>(key: CacheKey, start = 0, end = -1): Promise<T[] | null> {
  try {
    const type = await redis.type(key);
    if (type !== RedisDataType.LIST) return null;

    const items = await redis.lrange(key, start, end);
    return items.map(i => JSON.parse(i));
  } catch (error) {
    logger.error('Cache getList failed', { key, error });
    return null;
  }
}

export async function increment(key: CacheKey, amount = 1): Promise<number> {
  try {
    return await redis.incrby(key, amount);
  } catch (error) {
    logger.error('Cache increment failed', { key, amount, error });
    throw error;
  }
}

export async function setExpiration(key: CacheKey, expireAt: Date): Promise<void> {
  try {
    await redis.pexpireat(key, expireAt.getTime());
  } catch (error) {
    logger.error('Cache setExpiration failed', { key, expireAt, error });
    throw error;
  }
}

export async function getTTL(key: CacheKey): Promise<number> {
  try {
    return await redis.pttl(key);
  } catch (error) {
    logger.error('Cache getTTL failed', { key, error });
    return -1;
  }
}

export async function clearPattern(pattern: string): Promise<void> {
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
      logger.info('Cache pattern cleared', { pattern, count: keys.length });
    }
  } catch (error) {
    logger.error('Cache clearPattern failed', { pattern, error });
    throw error;
  }
}

export async function getStats(): Promise<{ keys: number; memory: string }> {
  try {
    const info = await redis.info('memory');
    const keys = await redis.dbsize();

    // Parse memory info
    const memoryMatch = info.match(/used_memory_human:(\S+)/);
    const memory = memoryMatch ? memoryMatch[1] : 'unknown';

    return { keys, memory };
  } catch (error) {
    logger.error('Cache getStats failed', { error });
    return { keys: 0, memory: 'unknown' };
  }
}