import { global } from "./settings.js";
import { replys, reacts, delay, owner } from "./lib/helper.js";
import { getMenu } from "./lib/menu.js";

export async function handleMessage(ham, msg, text) {
    const g = global;
    const prefix = g.prefix;
    if (!text.startsWith(prefix)) return;
    const reply = replys(ham, msg);
    const react = reacts(ham, msg);
    const isOwner = owner(msg, g);
    const cmd = text.slice(prefix.length).trim().split(" ")[0].toLowerCase();
    const query = text.replace(prefix + cmd, "").trim();

    if (g.self && !isOwner) {
        return;
    }

    switch (cmd) {
        case "menu": {
            const menuJirLah = getMenu(msg);
            return reply(menuJirLah);
            break;
        }
        case "self": {
            if (!isOwner) {
                return reply("Lu bukan owner cik!");
            }
            if (g.self) {
                return reply("Ini udah self jir_-");
            }
            g.self = true;
            await react("🔒");
            return reply("*Succes*");
            break;
        }
        case "public": {
            if (!isOwner) {
                return reply("Lu bukan owner cik!");
            }
            if (!g.self) {
                return reply("Ini dah public jir_-");
            }
            g.self = false;
            await react("🌎");
            return reply("*Succes*");
            break;
        }
        case "ai": {
            if (!query) {
                return reply("Contoh: .ai apa arti hidup?");
            }

            try {
                const aiUrl = `https://lax-orpin.vercel.app/api/ai/lax?q=${encodeURIComponent(
                    query
                )}`;
                const res = await fetch(aiUrl);
                const data = await res.json();
                const r = data.result;

                return reply(`Ai: ${r}`);
                console.log(r);
            } catch (e) {
                console.log(e);
                return reply(`Error Jir ${e}`);
            }

            break;
        }
        case "quotes": {
            const quoteUrl =
                "https://lax-orpin.vercel.app/api/random/random-quote";

            try {
                const res = await fetch(quoteUrl);
                const data = await res.json();
                const r = data.result;

                const randomIndex = Math.floor(Math.random() * r.length);
                const q = r[randomIndex];

                const caption = `"${q.quote}" \n\n ~${q.by}.`;

                if (!q.img) {
                    return reply(`${caption}`);
                }

                return reply({
                    image: { url: q.img },
                    caption: caption
                });
            } catch (err) {
                console.log(err);
                return reply(`Error jir ${err}`);
            }
            break;
        }
        case "lirik": {
            if (!query) {
                return reply("Contoh: .lirik bergema sampai selamanya");
            }
            try {
                const lyricUrl = `https://lax-orpin.vercel.app/api/search/search-lyric?q=${encodeURIComponent(
                    query
                )}`;
                const res = await fetch(lyricUrl);
                const data = await res.json();
                const r = data.result[0];

                const caption = `🎶 ${r.title} — ${r.artist} \n\n${r.lyrics}`;
                return reply(`${caption}`);
            } catch (e) {
                return reply("Error Jir", e);
                console.log(e);
            }
            break;
        }
        case "runtime": {
            const uptime = process.uptime();
            const h = Math.floor(uptime / 3600);
            const m = Math.floor((uptime % 3600) / 60);
            const s = Math.floor(uptime % 60);
            const runtimeText = `Bot Online Selama ${h} Jam, ${m} Menit, ${s} Detik!`;
            return reply(runtimeText);
            break;
        }
        case "ping": {
            const start = Date.now();
            await react("⌛");
            const end = Date.now();
            const res = end - start;
            const pingText = `Pong! ${res} ms`;
            await react("")
            return reply(pingText);
            break;
        }
        default: {
            await react("❓");
            return reply("Apaan Jir?");
        }
    }
}
