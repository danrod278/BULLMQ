import express from "express"  
import {emailQueue} from "./queue.js"


const app = express()
const port = 3000

app.get("/send-email/:to/:subject", async (req, res)=>{
    const {to, subject} = req.params
    try {
        await emailQueue.add('sendEmail', {to, subject}) // Adiciona item a lista emails
    } catch (error) {
        console.error("Error to save email on list")
    }
    res.send("Succes to send email to list emails!")
    console.log("Succes to send email to list emails!")
})

app.listen(port, ()=>{
    console.log("Server listening on localhost:"+port)
})
