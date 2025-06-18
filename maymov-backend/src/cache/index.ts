import Redis from 'ioredis';
import config from '../config/config';
import logger from '../utils/logger';

const redisConfig = {
  host: config.redis.host,
  port: config.redis.port,
  retryDelayOnFailover: 100,
  enableReadyCheck: false,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
  keepAlive: 30000,
  connectTimeout: 10000,
  commandTimeout: 5000,
  family: 4, // IPv4
  db: 0,
};

const client = new Redis(redisConfig);

client.on('connect', () => {
  logger.info('Redis connected successfully', {
    host: config.redis.host,
    port: config.redis.port
  });
});

client.on('ready', () => {
  logger.info('Redis client ready');
});

client.on('error', (err) => {
  logger.error('Redis connection error', {
    error: err.message,
    code: (err as any).code,
    host: config.redis.host,
    port: config.redis.port
  });
});

client.on('close', () => {
  logger.warn('Redis connection closed');
});

client.on('reconnecting', (delay: number) => {
  logger.info('Redis reconnecting', { delay });
});

client.on('end', () => {
  logger.info('Redis connection ended');
});

const gracefulShutdown = async () => {
  logger.info('Shutting down Redis client...');
  try {
    await client.quit();
    logger.info('Redis client closed gracefully');
  } catch (error) {
    logger.error('Error during Redis shutdown', { error });
  }
  process.exit(0);
};

process.once('SIGINT', gracefulShutdown);
process.once('SIGTERM', gracefulShutdown);

export const checkRedisHealth = async (): Promise<boolean> => {
  try {
    await client.ping();
    return true;
  } catch (error) {
    logger.error('Redis health check failed', { error });
    return false;
  }
};

export default client;