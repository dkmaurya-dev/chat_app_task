import redis from "redis";
import { createAdapter } from '@socket.io/redis-adapter';

let pubClient = null;
let subClient = null;
export const connectRedis = async (io) => {
  try {
    const client = redis.createClient({
      url: process.env.REDIS_URL,
    });
    pubClient = client.duplicate();
    subClient = client.duplicate();
    await Promise.all([pubClient.connect(), subClient.connect()]);

    io.adapter(createAdapter(pubClient, subClient));
    console.log("Redis connected successfully");
    return client;
  } catch (error) {
    
    console.log("error msg:redis connect error", error);
    process.exit(1);
  }
};
export { pubClient, subClient };