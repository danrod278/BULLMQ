import {Worker as bullWorker} from "bullmq"
import {sendEmail} from "./email-service.js"
import "dotenv/config"

const worker = new bullWorker("emails", async job => { // Cria instância que ira ler a lista emails 
    await sendEmail(job.data.to, job.data.subject) // Função responsavel por processar a instância 
},{
    connection: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,
        password: process.env.REDIS_PASSWORD
    }
})

worker.on('completed', job => { // Inicia a instancia 
    console.log(`Email ${job.id} enviado com sucesso!`)
})
