const express = require("express");
const router = express.Router();
const rateLimiter = require('../controllers/express/rateLimiter');
const { users, chatlog } = require('../data');

router.get("/", rateLimiter(60, 100, "fuck off"), (req, res) => {
  data = { 
    routes: ["/chatlog", "/online"] 
  };
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
});

router.get("/chatlog", rateLimiter(60, 100, "fuck off"), (req, res) => {
  data = chatlog;
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
})

router.get("/online", rateLimiter(60, 100, "fuck off"), (req, res) => {
  data = users;
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
})

module.exports = router;