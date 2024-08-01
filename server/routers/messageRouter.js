const express = require("express");
const router = express.Router();
// const rateLimiter = require('../controllers/express/rateLimiter');
const messageController = require("../controllers/messageController");

router
  .route("/test")
  .get(messageController.createMessage);

module.exports = router;