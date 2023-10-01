const redisClient = require('../redis');

module.exports.authorizeUser = (socket, next) => {
  if(!socket.request.session || !socket.request.session.user) {
    console.log("bad")
    next(new Error("Not authorized"));
  }
  else {
    next();
  }
}

module.exports.initializeUser = async socket => {
  socket.user = { ...socket.request.session.user }
  redisClient.hset(
    `userid:${socket.user.username}`,
    "userid", socket.user.userid
  );
  const friendList = await redisClient.lrange(`friends:${socket.user.username}`, 0, -1);
  socket.emit("friends", friendList);
  console.log(
    "userid", socket.user.userid,
    "/ username:", socket.user.username
  );
}

module.exports.addFriend = async (socket, friendName, cb) => {
  if (friendName === socket.user.username) {
    cb({ done: false, errorMsg: "Cannot add yourself." });
    return;
  }
  const friendUserID = await redisClient.hget(
    `userid:${friendName}`, 
    "userid"
  );
  const currentFriendList = await redisClient.lrange(
    `friends:${socket.user.username}`,
    0, 
    -1
  );
  if(!friendUserID) {
    cb({ done: false, errorMsg: "User doesn't exist." });
    return;
  }
  if (currentFriendList && currentFriendList.indexOf(friendName) !== -1) {
    cb({ done: false, errorMsg: "Friend already added." });
    return;
  }
  await redisClient.lpush(`friends:${socket.user.username}`, friendName);
  cb({ done: true });
}