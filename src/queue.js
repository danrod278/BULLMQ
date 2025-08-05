import {Queue as bullQueue} from "bullmq"
import "dotenv/config"

console.log(process.env.REDIS_HOST)
export const emailQueue = new bullQueue("emails", {
    connection: { // Conectando bullmq com o servidor Redis
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,
        password: process.env.REDIS_PASSWORD
    }
})
