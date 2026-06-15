import Redis from 'ioredis';

function createRedisConn() { 
    return new Redis({
        host: 'localhost',
        port: '6379',
    });
}

export const redis = createRedisConn();

export const publisher = createRedisConn();

export const subscriber = createRedisConn();
