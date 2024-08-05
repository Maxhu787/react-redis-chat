# react-chat-redis

## Things to add

- add group chats
- add status message online status
- add idle status
  https://idletimer.dev/docs/features/activity-detection
- add typing status
- hide nav button
- add a main general chat
- add message editing
- profile page
- image storage do yourself
- icons
- more animations
- add background image
- logout (kinda not working)
- look at chat designs and redesign chat page
- add scroll to bottom btn
- add last online timestamp if not found then show offline
- fix when going back to home from settings messages not automaticly loading
- fetch url see if returns image and then display it
- add options to disable animations
- add edit bio in settings add tabs to the left
- ~~settings page theme preview~~
- ~~fix scrollling to bottom!!! try get switch tab event fixed by setting tab islazy to true~~
- ~~fix periods in message~~
- ~~add logout~~
- ~~add message animations~~
- ~~add custom colors fix color in code~~
- ~~add back arrow settings page~~

```
@Hu Kaixiang things I'm begging for:
http api (like example.com/api/send/username/password/message)
profile pics
images (URL or upload to external site like ibb.co)
custom colours

These are just suggestions and you don't have to do anything
--pys
@Hu Kaixiang i have sugestion, can you add @ing people in g4o2 chat and also show unread messages in webpage title like discord does
--pys
send messages annimations 😒
making it slide up and appear isnt that hard
pleaseeee
🥺
it makes every chat app better
--1mp
```

## Colors

```js
rgb(55, 151, 240);
#258AEA
const borderColor = useColorModeValue("rgb(214, 214, 214)", "rgb(34, 34, 34)");
```

```js
const urlRegex =
  /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]\*)/gi;

async function checkIfImage(url) {
  try {
    const response = await fetch(url, { method: "HEAD" });
    const contentType = response.headers.get("Content-Type");
    return contentType && contentType.startsWith("image/");
  } catch (error) {
    return false;
  }
}
//index.js;
if (process.env.NODE_ENV !== "development") console.log = () => {};
```

```
groupchat
friends:user_name
gc:hash returns list of users
lpush group:g4o2 user.da044ff7-d891-4e3a-881e-1b3321c5392d g4o3.4103ac61-f597-4f4e-bdf6-ecb78cea80b1

from user1 to user2,3
in handle message send:
const memeberList = await redisClient.lrange(
`gc:$groupchat-hash`,
0,
-1
);

    const messageString = [
      message.to,==gc_hash //gc:hash returns list of users
      message.from, socket.user.userid
      message.content.trim()
    ].join("\u0007");

    await redisClient.lpush(`chat:${memeberlist[0]}`, messageString);
    await redisClient.lpush(`chat:${memeberlist[1]}`, messageString);
    await redisClient.lpush(`chat:${message.from}`, messageString);

    stored this way so when user deletes account or something its easier to delete the messages they sent

frontend:
grouplist.map [grouphash1,grouphash2,grouphash3]


{
  [
    to: gc:hash
    from: user1
    msg: msg
  ],
  [
    to: gc:hash
    from: user3
    msg: msg
  ],
  [
    to: gc:hash
    from: user2
    msg: msg
  ]
}
msgs.map(msg) =>
msg.from === session.user ? bg == primary : sec

groups:g4o2 => returns array with group hashes inside
group:hash => returns members
search for message.from or message.to equals gruop hash in chat:g4o2
```
