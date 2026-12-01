import { createClient } from 'redis';
import * as dotenv from 'dotenv';

dotenv.config();

// High-speed queue and caching layer for OmniLead Nexus
const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// Reconnect failures emit 'error' forever while Redis is down. Unthrottled
// this floods server-err.log (~600KB of stack traces per 20 min observed
// when Redis is absent). Log the first error in full, then at most one
// summary line per 5 minutes with a suppressed-error count.
let lastErrorLogAt = 0;
let suppressedErrors = 0;
redisClient.on('error', (err) => {
  const now = Date.now();
  if (now - lastErrorLogAt > 5 * 60_000) {
    const suffix = suppressedErrors > 0
      ? ` (+${suppressedErrors} similar reconnect errors suppressed)`
      : '';
    console.error('Redis Client Error', (err as Error)?.message || err, suffix);
    lastErrorLogAt = now;
    suppressedErrors = 0;
  } else {
    suppressedErrors++;
  }
});

// Self-executing connection for instant availability
(async () => {
    try {
        await redisClient.connect();

    } catch (e) {
        console.error("Failed to connect to Redis initially:", e);
    }
})();


export default redisClient;