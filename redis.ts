import Redis from "ioredis";
import dotenv from 'dotenv'
dotenv.config()


const isUsingUrl = !!process.env.REDIS_BASE_URL;
const isUsingOptions = !!process.env.REDIS_BASE;

console.log(process.env.REDIS_BASE_URL)
console.log(process.env.REDIS_BASE)

console.log(isUsingOptions)
console.log(isUsingUrl)


export const redis = isUsingUrl && !isUsingOptions
    ? new Redis(
        process.env.REDIS_BASE_URL!,
        {
        tls: process.env.REDIS_BASE_URL?.startsWith("rediss://") ? {} : undefined,
        }
    )
    : new Redis({
        host: process.env.REDIS_HOST || "127.0.0.1",
        port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
        maxRetriesPerRequest: null,
    });

redis.on("connect", () => {
    console.log("Connected to Redis");
});

redis.on("error", (err) => {
    console.error("[Redis error]:", err);
});
