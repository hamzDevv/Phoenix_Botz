import makeWASocket, {
    useMultiFileAuthState,
    DisconnectReason
} from "@whiskeysockets/baileys";
import pino from "pino";
import { handleMessage } from "./case.js";
import { global } from "./settings.js";

const PHONE_NUMBER = global.botNumber;

const logger = pino({ level: "silent" });

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState("./session");

    const ham = makeWASocket({
        auth: state,
        logger: logger,
        printQRInTerminal: false,
        browser: ["Ubuntu", "Chrome", "110.0.5585.95"]
    });

    ham.ev.on("creds.update", saveCreds);

    ham.ev.on("connection.update", async update => {
        const { connection, lastDisconnect } = update;

        if (connection === "open") {
            console.log("✅ Connected to WhatsApp!");
        }

        if (connection === "close") {
            const reason = lastDisconnect?.error?.output?.statusCode;
            console.log("❌ Disconnected:", reason);
            if (reason !== DisconnectReason.loggedOut) {
                console.log("🔄 Reconnecting...");
                start();
            }
        }

        if (update.pairingCodeRequest === true || update.qr) {
            try {
                console.log("Requesting pairing code...", PHONE_NUMBER);
                const code = await ham.requestPairingCode(PHONE_NUMBER);
                console.log("=== PAIRING CODE ===");
                console.log(`Kode Kamu: ${code}`);
                console.log("====================");
            } catch (err) {
                console.error("Gagal request pairing code:", err);
            }
        }
    });

    ham.ev.on("messages.upsert", async ({ messages }) => {
        const msg = messages[0];

        const usr = msg.pushName || "anonymous";
        let sender;
        const reaction = msg.message?.reactionMessage?.text;
        const text =
            msg.message?.conversation ||
            msg.message?.extendedTextMessage?.text ||
            msg.message?.imageMessage?.caption ||
            msg.message?.videoMessage?.caption ||
            "";

        if (msg.key.fromMe) {
            sender = "Bot";
            console.log(`
====== PESAN KELUAR ======
Dari : ${sender}
Pesan : ${text}
=========================
        `);
        } else {
            sender = usr;
            console.log(`
====== PESAN MASUK ======
Dari : ${sender}
Pesan : ${text}
=========================
        `);
        }
        await handleMessage(ham, msg, text);
    });
}

start();
