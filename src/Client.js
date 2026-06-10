const { Client } = require('discord.js');
const { readdir } = require('fs');
const EventManager = require('./structures/EventManager');
require('dotenv').config();

module.exports = class extends Client {
    constructor (options = {}) {
        super(options);

        this.db = require('./structures/MongooseConnection');
        this.events = new EventManager(this);
        this.config = require('../config.js');
    };
    login(token) {
        return super.login(token);
    };
    loadEvents(path) {
		readdir(path, (err, files) => {
			if (err) console.error(err);

			files.forEach(em => {
				const event = new (require(`../${path}/${em}`))(this);
				this.events.add(em.split(".")[0], event);
			});
		});

		return this;
	};
};