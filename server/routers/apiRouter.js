const express = require("express");
const router = express.Router();
const rateLimiter = require('../controllers/express/rateLimiter');
const redisClient = require('../redis');

router.get("/", rateLimiter(60, 100, "fuck off"), (req, res) => {
  data = { 
    routes: ["/chatlog", "/online"] 
  };
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
});

router.get("/chatlog", rateLimiter(60, 100, "fuck off"), (req, res) => {

  const messages = async () => {
    let cursor = '0';
    let allMessages = "";

    do {
      const [newCursor, keys] = await redisClient.scan(cursor, 'MATCH', 'chat:*');
      cursor = newCursor;

      for (const key of keys) {
        const msgQuery = await redisClient.lrange(key, 0, -1);
        const keyMessages = msgQuery.map(msgStr => {
          const parsedStr = msgStr.split(".");
          return {
            to: parsedStr[0],
            from: parsedStr[1],
            content: parsedStr[3] ? parsedStr[2].concat(".", parsedStr[3]) : parsedStr[2]
          };
        });
        keyMessages.forEach(msg => {
          allMessages += `{To: ${msg.to}, From: ${msg.from}, Content: ${msg.content}},`;
        });
      }
    } while (cursor !== '0');
    return allMessages;
  }; 

  messages().then(chatlog => {
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(chatlog, null, 3));
  });
})

router.get("/online", rateLimiter(60, 100, "fuck off"), (req, res) => {
  data = ["test"];
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
})

module.exports = router;