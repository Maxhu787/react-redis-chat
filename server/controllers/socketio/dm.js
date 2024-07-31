const redisClient = require("../../config/redis");

const dm = async (socket, message) => {
  if (message.content == null || message.content.trim() === ''){  
    // console.log("bad")
  } else {
    message.from = socket.user.userid;
    const messageString = [
      message.to, 
      message.from, 
      message.content.trim()
    ].join(".");

    await redisClient.lpush(`chat:${message.to}`, messageString);
    await redisClient.lpush(`chat:${message.from}`, messageString);

    socket.to(message.to).emit("dm", message);
  }
}

module.exports = dm;