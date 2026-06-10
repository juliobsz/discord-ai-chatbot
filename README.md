# AI Chat Bot

Funciona dentro de um canal específico, respondendo qualquer mensagem no canal.
Salva o histórico de conversas de cada usuário usando MongoDB.

### Self Hosting

### context.js File
Change the context for whatever your bot needs.

### config.js File
```js
module.exports = {
    ownerIds: ['UserID1', 'UserID2'], // Owner IDs
    mongoose: "MongoDB URI", // Your MongoDB Cluster URI
    baseURL: 'https://chatgpt-indol-pi.vercel.app/v1', // Open AI API Base URL
    // I used a open source free API in this project (probably not available anymore)
}
```

#### .env File
```
TOKEN=Your bot token
OPENAI_API_KEY=Your OpenAI API key
CHANNEL_ID=Channel ID where the bot will respond
```
>Rename `.env.example` to `.env`

#### Run the bot
```
npm start
```