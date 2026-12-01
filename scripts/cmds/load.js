module.exports.config = {
    role: 2,
    countDown: 30,
    category: "Admin",
    shortDescription: "reload config file data",
    longDescription: "reload config file data",
    guide: "{pn} []",
    author: "Enyo Saan x ┃ Enyo Saan",
  
	name: "load",
	version: "1.0.0",
	hasPermssion: 2,
	credits: "Enyo Saan x ┃ Enyo Saan",
	description: "reload config file data",
	commandCategory: "Admin",
	usages: "[]",
	cooldowns: 30
};
module.exports.onStart = async function({ api, event, args,Threads, Users }) {
delete require.cache[require.resolve(global.client.configPath)];
global.config = require(global.client.configPath);
return api.sendMessage({ body: "[OK] Reloading config..." }, event.threadID, event.messageID);    
} 