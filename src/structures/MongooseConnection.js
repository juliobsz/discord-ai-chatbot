const config = require("../../config.js");
const mongoose = require("mongoose");
const context = require('../../context');

mongoose.connect(config.mongoose)
    .then(() => console.log("[MongoDB] Conectado com sucesso."))
    .catch(err => console.log(`[MongoDB] Não conseguiu se conectar.\n` + err));

let UserSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    openai: { type: Array, default: [{ role: 'system', content: context }] }
});

module.exports = mongoose.model("User", UserSchema);