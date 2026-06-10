module.exports = class {
    constructor (client) {
        this.client = client;
    };

    async run() {
        console.log("[Bot] Conectado no discord com sucesso.");
    };
};