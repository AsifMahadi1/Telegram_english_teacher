import TelegramBot from "node-telegram-bot-api";
import processLLMRes from "./helpers/processLLMRes.js";
import AI, {chats} from "./helpers/AI.js";
import fs from "fs/promises";
import {config} from "dotenv";
config();



const main = async () => {
    const token = process.env.BOT_TOKEN;
    if (!token) {
        console.error("TELEGRAM_BOT_TOKEN is not set in the environment variables.");
        return;
    }
    const bot = new TelegramBot(token, {polling: true});
    
    console.log("Telegram Bot is running...");

    bot.on("message", async (msg) => {
        try {
            const replyToMessage = msg.reply_to_message;

            const chatId = msg.chat.id;
            const username = chatId === 7444852293 && "hasib" || chatId === 6168584735 && "asif";

            if (!username) {
                bot.sendMessage(chatId, "You are not authorized to use this bot.");
                return;
            }
            bot.sendChatAction(chatId, "typing");

            const reply = await AI(username,replyToMessage ? `${replyToMessage?.text}\n`+ msg.text : msg.text);

            const res = await processLLMRes(reply);
            if (res.file_name) {
                await bot.sendMessage(chatId, res.message, {
                    parse_mode: "HTML"
                });
                await bot.sendChatAction(chatId, "upload_voice");
                await bot.sendVoice(chatId, res.file_name);
                await fs.unlink(res.file_name);
            } else {
                bot.sendMessage(chatId, res.message, {
                    parse_mode: "HTML"
                });
            }
        } catch (error) {
            console.error( error);
            bot.sendMessage("Your English Teacher is confused!");
        }
    });
}
main()
