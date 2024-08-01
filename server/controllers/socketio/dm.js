const redisClient = require("../../config/redis");
const Message = require("../../models/messages")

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

    let temp =  { 
      to: message.to,
      from: message.from,
      message: message.content.trim(),
      uid: [message.to, message.from].join(".") 
    }
    const messageMongo = new Message(temp);
    await messageMongo.save();

    console.log(messageMongo)
    await redisClient.lpush(`chat:${message.to}`, messageString);
    await redisClient.lpush(`chat:${message.from}`, messageString);

    socket.to(message.to).emit("dm", message);
  }
}

module.exports = dm;