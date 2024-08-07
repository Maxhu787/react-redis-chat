# react-chat-redis

## Things to add

### Bugs

- fix image sending !!!
- fix login to be reponsive
- fix when going back to home from settings messages not automaticly loading
- logout (kinda not working)
- theme color to login page
- add logout in the settings and add a tab view to the side
- fix sidebar overflow
- add name for gc
- cant and friend which is not in redis but is in psql
- fix only can add friends to group

### Features

- gc group messages together if send by same user and display username on top
- add unread messages on tab title
- add message preview in tabs
- add timestamp
- add edit bio in settings add tabs to the left
- add status message online status
- add last online timestamp if not found then show offline
- add idle status https://idletimer.dev/docs/features/activity-detection
- add options to disable animations
- add scroll to bottom btn
- add a main general chat
- add typing status
- hide nav button
- add message editing
- image storage do yourself
- more animations
- add background image
- look at chat designs and redesign chat page
- fetch url see if returns image and then display it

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

```js
data use state
set data to {
  userid: {
    username,
    userid,
    pfp
  }
}
fetch data from custom api endpoint

and when u need the spefic data in the frontend
just use data[userid][pfp] for example
if its no there then fetch it and put it in the state too [...s, s]
```
