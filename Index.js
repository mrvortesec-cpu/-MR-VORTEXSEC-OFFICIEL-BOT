import connectToWhatsapp from './𒋲MR VORTEXSEC OFFICIEL𒋲BOT/crew.js'
import handleIncomingMessage from './events/messageHandler.js'

(async() => {
    await connectToWhatsapp(handleIncomingMessage)
        console.log('established !')
})()