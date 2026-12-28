// FAIZ X HACKER MD — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "923266233350" // owner ka number, country code ke saath
global.OWNER_NAME = "ꜰᴀɪᴢ ᥫ᭡ ʀᴀsᴏᴏʟ"
global.BOT_NAME = "FAIZ X HACKER MD"
global.botName = "FAIZ X HACKER MD"
global.botname = "FAIZ X HACKER MD"
global.creatorName = "𝐅𝐚𝐢𝐳 𝐑𝐚𝐬𝐨𝐨𝐥"
global.author = "𝐅𝐚𝐢𝐳 𝐑𝐚𝐬𝐨𝐨𝐥"
global.footer = "ꜰᴀɪᴢ ᥫ᭡ ʀᴀsᴏᴏʟ"
global.version = "V1"
global.location = "Pakistan Punjb"

global.logo = "https://i.postimg.cc/MK2cpcKg/file-0000000036b891f4a43196e51909ed0c.png"
global.banner = "https://i.postimg.cc/MK2cpcKg/file-0000000036b891f4a43196e51909ed0c.png"
global.menuImages = ["https://i.postimg.cc/MK2cpcKg/file-0000000036b891f4a43196e51909ed0c.png"]
global.channelJid = "120363434931703831@newsletter"
global.channelName = "FAIZ X HACKER MD"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbF126t7IUYPsnMWDG0D"
global.wagc = "https://whatsapp.com/channel/0029VbF126t7IUYPsnMWDG0D"
global.thumbnail = "https://i.postimg.cc/MK2cpcKg/file-0000000036b891f4a43196e51909ed0c.png"
global.packname = "FAIZ X HACKER MD"
global.themeemoji = "😎"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ FAIZ X HACKER MD soch raha hai...",
  success: "✔️ Done — FAIZ X HACKER MD",
  on: "✔️ FAIZ X HACKER MD ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf FAIZ X HACKER MD ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
