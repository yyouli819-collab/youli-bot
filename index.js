const { Telegraf } = require('telegraf');
const express = require('express');

const bot = new Telegraf('9166360434:AAGr27nCZFJTJ7UYwQftzs6iQJEr0uXD934');

bot.start((ctx) => ctx.reply('Salam! Ana Youli Bot 🤖✨\nSift liya ay message w njawebk!'));
bot.help((ctx) => ctx.reply('Sift liya ay haja w njawebk!'));

bot.on('text', (ctx) => {
  const msg = ctx.message.text.toLowerCase();
  if (msg.includes('salam') || msg.includes('salut')) {
    ctx.reply('Salam! Labas 3lik? 😊');
  } else if (msg.includes('labas')) {
    ctx.reply('Labas lhamdolillah, w nta?');
  } else if (msg.includes('youli')) {
    ctx.reply('Ah Youli howa molay! 👑');
  } else {
    ctx.reply('Wakha fhemtek! 😄 Sift liya "salam" w tchouf');
  }
});

bot.launch();
console.log('Bot khdam!');

const app = express();
app.get('/', (req, res) => res.send('Youli Bot khdam!'));
app.listen(3000, () => console.log('Server khdam'));
