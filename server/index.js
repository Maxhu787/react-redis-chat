const express = require("express")
const app = express()
const cors = require("cors")
const http = require('http').Server(app);
const PORT = 4000;
const socketIO = require('socket.io')(http, {
  cors: {
    origin: "http://localhost:3000"
  }
});

app.use(cors())
let users = []
let chatlog = []

socketIO.on('connection', (socket) => {
  console.log(`${socket.id} user just connected`)

  socket.on("message", data => {
    socketIO.emit("messageResponse", data)
    console.log(data)
    chatlog.push(data)
  })

  socket.on("typing", data => (
    socket.broadcast.emit("typingResponse", data)
  ))

  socket.on("newUser", data => {
    const usernameExists =  users.some(user => user.username === data.username)
    if(!usernameExists) {  
      users.push(data)
      socketIO.emit("newUserResponse", users)
      console.log(users)
    } else {
      socketIO.emit("newUserResponse", users)
    }
  })

  socket.on('disconnect', () => {
    console.log('A user disconnected');
    users = users.filter(user => user.socketID !== socket.id)
    socketIO.emit("newUserResponse", users)
    socket.disconnect()
  });

});

app.get("/api", (req, res) => {
  data = { message: "/chatlog" };
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
});

app.get("/api/chatlog", (req, res) => {
  data = chatlog;
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
})

http.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});