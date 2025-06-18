export enum RedisDataType {
  STRING = 'string',
  LIST = 'list',
  HASH = 'hash',
  ZSET = 'zset',
  SET = 'set',
}

export type CacheKey = string;