require('dotenv').config();
const {AttachmentBuilder} = require("discord.js");
const OpenAI = require("openai");
require('dotenv').config();

module.exports = class MessageReceive {
    constructor (client) {
        this.client = client;
    };

    async run(message) {
        if (message.content === '/resetcontext' && this.client.config.ownerIds.includes(message.author.id)) {
            const context = require('../../context');
            let allDocs = await this.client.db.find({ });

            let msg = await message.reply('Alterando todos os contextos...');
            for (let doc of allDocs) {
                doc.openai.splice(0, 1, { role: 'system', content: context });
                doc.save();
            }

            return msg.edit('Banco de dados salvo com sucesso.');
         }
        if (message.author.bot || message.channel.id !== process.env.CHANNEL_ID) return;
        let msg = await message.reply('Estou pensando...').catch(() => {});
        try {
            let user = await this.client.db.findOne({ id: message.author.id });
            if (!user) user = await this.client.db({ id: message.author.id }).save();

            if (message.content.length > 2000) return msg.edit(`Insira uma mensagem abaixo de 2000 caracteres.`).catch(() => {});

            let openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
                baseURL: this.client.config.baseURL
            });
            user.openai.push({ role: 'user', content: message.author.displayName + ': ' + message.content });

            const res = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: user.openai
            });
            user.openai.push(res.choices[0].message);
            user.save();

            let reply = res.choices[0].message?.content;

            if (reply?.length > 2000) {
                const buffer = Buffer.from(reply, 'utf8');
                const txtFile = new AttachmentBuilder(buffer, { name: `${message.author.tag}_response.txt` });

                return msg.edit({ files: [txtFile] }).catch(() => {});
            } else return msg.edit(reply).catch(() => {});
        } catch (e) {
            msg.edit(`Não consegui responder sua pergunta, tente novamente.`).then((msg) => {
                setTimeout(async () => {
                    await msg.delete().catch(() => {});
                }, 5000);
            });

            console.log(e);
        }
    };
};