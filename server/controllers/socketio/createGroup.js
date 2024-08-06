const redisClient = require('../../config/redis');
const { v4: uuidv4 } = require("uuid");

const createGroup = async (socket, groupMembers, cb) => {
  const groupHash = uuidv4();

  for (const member of groupMembers.split(", ")) {
    const friend = await redisClient.hgetall(`userid:${member}`);
    if (Object.keys(friend).length === 0) {
      cb({ done: false, errorMsg: "User doesn't exist." });
      return;
    }
    await redisClient.lpush(`groups:${member}`, groupHash);
  }
  await redisClient.hset(`gc:${groupHash}`, "members", groupMembers.split(", ").join("\u0007"));
/*

  const currentFriendList = await redisClient.lrange(
    `friends:${socket.user.username}`,
    0,
    -1
  );
  if (currentFriendList && currentFriendList.indexOf([friendName, friend.userid].join(".")) !== -1) {
    cb({ done: false, errorMsg: "Friend already added." });
    return;
  }
  await redisClient.lpush(
    `friends:${socket.user.username}`,
    [friendName, friend.userid].join(".")
  );

  
  /*
  await redisClient.lpush(`chat:${message.to}`, messageString);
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
*/
// await redisClient.lpush(
//     `gc:${hash}`,
//     [groupMembers, friend.userid].join(".")
//   );

/*
1. push new uuidv4() hash to groups:socket.user.username
also to every member in groupMembers
2. create gc:hash with groupMembers inside
*/
 const newGroupChat = {
  test: groupHash
 }
  cb({ done: true, newGroupChat });
}

module.exports = createGroup;