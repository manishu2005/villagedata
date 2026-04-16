import { Redis } from '@upstash/redis'
import 'dotenv/config'
export const redis = new Redis({
  url: "https://dear-buffalo-38108.upstash.io",
  token: "AZTcAAIncDE5ODg2ZDcwNzc4ZDM0ZDZlYjJjOWYxZTI4YmE1YWI0NHAxMzgxMDg",
})
