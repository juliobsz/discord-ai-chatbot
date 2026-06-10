const Client = require('./src/Client');
const { GatewayIntentBits } = require('discord.js');
const client = new Client({ allowedMentions: { parse: ['users', 'roles'], repliedUser: true }, intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessageReactions, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers ] });
require('dotenv').config();

client.loadEvents('./src/events');
client.login(process.env.TOKEN);