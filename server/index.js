const express = require("express");
const app = express();
const cors = require("cors");
const http = require('http').Server(app);
const PORT = 4000;
const socketIO = require('socket.io')(http, {
  cors: {
    origin: "http://localhost:3000",
    credentials: "true",
  }
});
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const path = require('path');
const helmet = require("helmet");
const authRouter = require("./routers/authRouter");
const session = require("express-session");
require("dotenv").config();

const Redis = require("ioredis");
const RedisStore = require("connect-redis").default
const redisClient = new Redis();

app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
app.use(
  session({
    // secret: process.env.COOKIE_SECRET,
    secret: "awidubawodisuhdjkhjahfwkjh",
    credentials: true,
    name: "sid",
    store: new RedisStore({ client: redisClient }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.ENVIRONMENT === "production" ? "true" : "auto",
      httpOnly: true,
      expires: 1000 * 60 * 60 * 24 * 7,
      sameSite: process.env.ENVIRONMENT === "production" ? "none" : "lax",
    },
}));
app.use("/auth", authRouter);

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
      // console.log('hi')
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

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minute window
  max: 20, // limit each IP to 20 requests per windowMs (10 minutes),
  expire: 1000 * 60 * 60, // 60 miuntes
  message: 'Rate limit exceeded (20 images per 10 minutes)'
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './server/image-upload');
  },
  filename: (req, file, cb) => {
    // const fileName = file.fieldname + '-' + Date.now() + path.extname(file.originalname);
    const fileName = Date.now() + path.extname(file.originalname);
    cb(null, fileName);
    return fileName;
  }
});

const upload = multer({
  storage: storage,
  // limits: { fileSize: 1024 * 1024 * 5 }
});

app.get('/image/:filename', (req, res) => {
  const filename = req.params.filename;
  res.sendFile(filename, { root: './server/image-upload' }, (err) => {
    if (err) {
      console.error(err);
      res.status(404).send('File not found');
      // res.redirect("https://http.cat/404");
    }
  });
});

app.post('/image', limiter, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No image uploaded');
  }
  let filename = req.file.filename;
  const url = "http://localhost:4000/image/"
  filename = url.concat(filename)

  data = {
    filename
  }
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
});

app.get("/", (req, res) => {
  res.json("hi");
})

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

app.get("/api/online", (req, res) => {
  data = users;
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 3));
})

http.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});