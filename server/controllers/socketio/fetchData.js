const redisClient = require("../../config/redis");
const parseFriendList = require('./parseFriendList');

const fetchData = async (socket) => {
  // get friends
  const friendList = await redisClient.lrange(
    `friends:${socket.user.username}`,
    0,
    -1
  );
  const friends = await parseFriendList(friendList);
  const friendRooms = friends.map(friend => friend.userid);

  if (friendRooms.length > 0) {
    socket.to(friendRooms).emit("connected", true, socket.user.username);
  }
  // console.log(`${socket.user.username} friends:`, parsedFriendList);
  socket.emit("friends", friends);

  // get chats
  const msgQuery = await redisClient.lrange(
    `chat:${socket.user.userid}`,
    0,
    -1
  )
  const messages = msgQuery.map(msgStr => {
    const parsedStr = msgStr.split("\u0007");
    return {
      to: parsedStr[0],
      from: parsedStr[1],
      content: parsedStr[3]
      // content: parsedStr[3] ? parsedStr[2].concat(".", parsedStr[3]) : parsedStr[2]
    }
  })
  if (messages && messages.length > 0) {
    socket.emit("messages", messages);
  }
}

module.exports = fetchData;