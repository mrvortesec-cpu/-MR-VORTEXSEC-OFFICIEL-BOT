import fs from "fs"
import stylizedChar from "./fancy.js"

export default function stylizedCardMessage(text) {
  return {
    text: stylizedChar(text),
    contextInfo: {
      externalAdReply: {
        title: "𒋲MR VORTEXSEC OFFICIEL𒋲BOT",
        body: "𒋲MR VORTEXSEC OFFICIEL𒋲BOT",
        thumbnail: fs.readFileSync("./database/𒋲MR VORTEXSEC OFFICIEL𒋲.jpg"),
        sourceUrl: "https://whatsapp.com",
        mediaType: 1,
        renderLargerThumbnail: false
      }
    }
  }
}