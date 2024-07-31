const authorizeUser = (socket, next) => {
  if (!socket.request.session || !socket.request.session.user) {
    // console.log("bad")
    next(new Error("Not authorized"));
  }
  else {
    next();
  }
}

module.exports = authorizeUser;