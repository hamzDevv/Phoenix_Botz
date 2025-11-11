import { global } from "../settings.js";

export function getMenu(msg) {
    const g = global;
    return {
        text: `
╭➣ *⚚  ${g.botName} — ${g.version}  ⚚*
│ *User:* *@${msg.pushName}*
│ *Botname:* *${g.botName}*
│ *Version:* *${g.version}*
│ *Developer:* *@${g.developer}*
╰━━━━━━━━━━━━━━━━━╯

╭➣ *『 Owner Menu 』*
│ • .self
│ • .public
╰━━━━━━━━━━━━━━━━━╯ 

╭➣ *『 Main Menu 』*
│ • .ai
╰━━━━━━━━━━━━━━━━━╯

╭➣ *『 Search Menu 』*
│ • .lirik
╰━━━━━━━━━━━━━━━━━╯

╭➣ *『 Random Menu 』*
│ • .quotes
╰━━━━━━━━━━━━━━━━━╯

╭➣ *『 Gabut Menu 』*
│ • .ping
│ • .runtime
╰━━━━━━━━━━━━━━━━━╯

> *_${g.footer}_*`,
        contextInfo: {
            externalAdReply: {
                title: `${g.botName} ${g.version}`,
                body: `${g.desc}`,
                thumbnailUrl: `${g.thumb}`,
                sourceUrl: `${g.url}`,
                mediaType: 1,
                renderLargerThumbnail: true
            }
        }
    };
}
