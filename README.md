# react-chat-redis

## Things to add

### Bugs

- fix when going back to home from settings messages not automaticly loading
- logout (kinda not working)
- fix add friend/group btn light mode
- theme color to login page
- add gc owner as index 1
- add gc name, pfp, username maybe store all the member data in a state
- add logout in the settings and add a tab view to the side

### Features

- add message preview in tabs
- add status message online status
- add edit bio in settings add tabs to the left
- add options to disable animations
- add idle status https://idletimer.dev/docs/features/activity-detection
- add last online timestamp if not found then show offline
- add scroll to bottom btn
- add typing status
- add unread messages on tab title
- hide nav button
- add a main general chat
- add message editing
- image storage do yourself
- more animations
- add background image
- look at chat designs and redesign chat page
- fetch url see if returns image and then display it

### Done

- ~~add something for the user to creat gc~~
- ~~add group chats~~
- ~~use .join("\u0007") across the app~~
- ~~profile page~~
- ~~settings page theme preview~~
- ~~fix scrollling to bottom!!! try get switch tab event fixed by setting tab islazy to true~~
- ~~fix periods in message~~
- ~~add logout~~
- ~~send images~~
- ~~add message animations~~
- ~~add custom colors fix color in code~~
- ~~add back arrow settings page~~

## Requests

```
@Hu Kaixiang things I'm begging for:
http api (like example.com/api/send/username/password/message)
profile pics
images (URL or upload to external site like ibb.co)
custom colours

These are just suggestions and you don't have to do anything

@Hu Kaixiang i have sugestion, can you add @ing people in g4o2 chat and also show unread messages in webpage title like discord does
--pys
```

```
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

## Group Chat

```js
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
gc:hash => returns members
search for message.from or message.to equals gruop hash in chat:g4o2
```
