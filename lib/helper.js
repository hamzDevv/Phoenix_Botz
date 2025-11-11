export function replys(ham, msg) {
    const to = msg.key.remoteJid;
    return async data => {
        if (typeof data === "string") {
            await ham.sendMessage(to, { text: data }, { quoted: msg });
        } else if (typeof data === "object") {
            await ham.sendMessage(to, data, { quoted: msg });
        }
    };
}

export function reacts(ham, msg) {
    const to = msg.key.remoteJid;
    return async emoji => {
        await ham.sendMessage(to, {
            react: {
                text: emoji,
                key: msg.key
            }
        });
    };
}

export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/*Configuration*/

export function owner(msg, g) {
    const sender = msg.key.participantAlt || msg.key.remoteJid
    return g.owner.includes(sender)
}
