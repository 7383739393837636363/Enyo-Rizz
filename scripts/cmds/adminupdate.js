module.exports.config = {
    role: 2,
    countDown: 0,
    category: "Admin",
    shortDescription: "\Toggle group information update messages",
    longDescription: "\Toggle group information update messages",
    guide: "{pn} ",
    author: "Enyo Saan x ┃ Enyo Saan",
  
 name: "adminupdate",
 version: "1.0.0",
 credits: "Enyo Saan x ┃ Enyo Saan",
 hasPermssion: 2,
 description: "\Toggle group information update messages",
 usages: "",
 commandCategory: "Admin",
 cooldowns: 0
};

module.exports.languages = {
  "vi": {"on": "Bật","off": "Tắt","successText": "thành công gửi tin nhắn cập nhật thông tin nhóm!",},
  "en": {"on": "on","off": "off","successText": "successfully sent group information update message!",}
}

module.exports.onStart = async({ api, event, Threads, getText }) => {
   let data = (await Threads.getData(event.threadID)).data || {};
   if (typeof data["adminUpdate"] == "undefined" || data["adminUpdate"] == false) data["adminUpdate"] = true;
   else data["adminUpdate"] = false;
   await Threads.setData(event.threadID, { data });
   global.data.threadData.set(parseInt(event.threadID), data);
   return api.sendMessage({ body: `${(data["adminUpdate"] == false) ? getText("off") : getText("on")} ${getText("successText")}` }, event.threadID);
   }
