export const sendEmail = async (to, subject)=>{
    try{
        console.log("## Sending email to",to, " | Subject:",subject)
        // Simulação de envio de emails
    }catch(err){
        console.log("Error to send email to",to, err)
    }
}
