const axios = require("axios");

const baseApiUrl = async () => require("./baseApiUrl.json").mahmud;

module.exports = {
        config: {
                name: "imgur",
                aliases: ["i-base"],
                version: "1.8",
                author: "Enyo Saan x ┃ Enyo Saan",
                countDown: 10,
                role: 0,
                description: {
                        bn: "যেকোনো ছবি বা ভিডিওকে Imgur লিঙ্কে রূপান্তর করুন",
                        en: "Convert any image or video into an Imgur link",
                        vi: "Chuyển đổi bất kỳ hình ảnh hoặc video nào thành liên kết Imgur"
                },
                category: "tools",
                guide: {
                        bn: '   {pn}: মিডিয়া ফাইলে রিপ্লাই দিয়ে ব্যবহার করুন',
                        en: '   {pn}: Reply to a media file to get the link',
                        vi: '   {pn}: Phản hồi tệp phương tiện để lấy liên kết'
                }
        },

        langs: {
                bn: {
                        noMedia: "× বেবি, একটি ছবি বা ভিডিওতে রিপ্লাই দাও!",
                        error: "× সমস্যা হয়েছে: %1। প্রয়োজনে Contact Enyo Saan x ┃ Enyo Saan|\n•WhatsApp: 01836298139"
                },
                en: {
                        noMedia: "× Baby, please reply to a media file!",
                        error: "× API error: %1. Contact Enyo Saan x ┃ Enyo Saan for help.\n•WhatsApp: 01836298139"
                },
                vi: {
                        noMedia: "× Cưng ơi, hãy phản hồi một tệp phương tiện!",
                        error: "× Lỗi: %1. Liên hệ Enyo Saan x ┃ Enyo Saan để hỗ trợ.\n•WhatsApp: 01836298139"
                }
        },

        onStart: async function ({ api, event, message, getLang }) {
                const authorName = "Enyo Saan x ┃ Enyo Saan";
                if (this.config.author !== authorName) {
                        return api.sendMessage({ body: "You are not authorized to change the author name." }, event.threadID, event.messageID);
                }

                if (event.type !== "message_reply" || !event.messageReply.attachments.length) {
                        return message.reply(getLang("noMedia"));
                }

                try {
                        api.setMessageReaction("⏳", event.messageID, () => {}, true);

                        const attachmentUrl = event.messageReply.attachments[0].url;
                        const baseUrl = await baseApiUrl();
                        
                        const response = await axios.get(`${baseUrl}/api/imgur`, {
                                params: {
                                        url: attachmentUrl
                                }
                        });

                        const replyLink = response.data.link || "No link received.";
                        api.setMessageReaction("✅", event.messageID, () => {}, true);

                        return message.reply(replyLink);

                } catch (err) {
                        console.error("Imgur Error:", err);
                        api.setMessageReaction("❌", event.messageID, () => {}, true);
                        const errorMsg = err.response?.data?.error || err.message;
                        return message.reply(getLang("error", errorMsg));
                }
        }
};
