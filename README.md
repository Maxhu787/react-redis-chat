# react-chat-redis

## Things to add

1. https://github.com/ealush/emoji-picker-react
   maybe switch to https://github.com/missive/emoji-mart

   graphql profile page
   open profile as modal
   set title on window not focus
   add api endpoint fetch only friends from user

store new lines in redis and render properly
new landing page

### Bugs

- make chatbox position absolute expand backgrund image to chatbox
- init user fetches two times
- fix auto focus input after slecting emoji
- add mention matching with image matching
- fix image matching by fetching url first
- fix login to be reponsive and theme
- add name for gc
- cant add friend which is not in redis but is in psql
- fix only can add friends to group

### Features

- gc group messages together if send by same user and display username on top
- add unread messages on tab title, message preview in tabs
- add timestamp
- add edit bio in settings add tabs to the left
- add status message online status
- add last online timestamp if not found then show offline
- add idle status https://idletimer.dev/docs/features/activity-detection
- add options to disable animations
- add scroll to bottom btn
- add a main general chat
- add typing status
- add message editing
- more animations
- add background image
- look at chat designs and redesign chat page
- add temp lock screen https://v2.chakra-ui.com/docs/components/pin-input/usage
- add credits
- add reactions to messages

### Done

- ~~fix sidebar overflow~~
- ~~add gc name, pfp, username maybe store all the member data in a state~~
- ~~add gc owner as index 1~~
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

```js
unread: g4o2 {
  friend_id msg count
  friend_id msg count
  friend_id msg count
  group_hash last msg unread_count
}
await redisClient.lpush(`chat:${message.from}`, messageString);
await redisClient.lpush(
  `unread:${socket.user.username}`,
  [message.from, msg, count].join("\u0007")
);
dm.js
if msg.to user.status !== "online"
redisClient.lpush(unread:friend, msg.from, msg, count+=1)

in frontend on tab click clear unread:sessonid:id_of_friend

use state to store too and fetch on init too
```
