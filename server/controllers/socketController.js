const redisClient = require('../redis');

module.exports.authorizeUser = (socket, next) => {
  if(!socket.request.session || !socket.request.session.user) {
    console.log("bad")
    next(new Error("Not authorized"));
  }
  else {
    socket.user = { ...socket.request.session.user }
    redisClient.hset(
      `user_id:${socket.user.username}`, 
      "user_id", socket.user.user_id
    );
    next();
  }
}