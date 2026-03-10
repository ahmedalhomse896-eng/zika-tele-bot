const TelegramBot = require('node-telegram-bot-api');
const token = process.env.TELEGRAM_TOKEN;
const bot = new TelegramBot(token, {polling: true});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "أهلاً بك يا " + msg.from.first_name + "! أنا بوت زيكا المراضي، كيف يمكنني مساعدتك؟");
});

bot.on('message', (msg) => {
  if (msg.text.toString().toLowerCase().includes("هلا")) {
    bot.sendMessage(msg.chat.id, "هلا بيك يا حب!");
  }
});
