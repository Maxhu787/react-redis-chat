# react-chat-redis




redis-server
npm run start
cd server
npm run start

login
maxmax, hukaixiang
password





## Things to add

get location on a button press
users set nicknames and profile pictures of others therselves custom
add this to the location app too

make font and emoji bigger

on get location button click if the other user turned off the get location feature then display where they were last seen
something like <h1>Oops...</h1>username was last seen 1hr ago at ""

- https://reactnative.dev/docs/environment-setup
- https://www.npmjs.com/package/react-native-get-location
- https://stackoverflow.com/questions/74022402/how-to-use-multiple-latitude-and-longitude-in-markerreact-native-mapview
- https://medium.com/@darlingtonkimbi/integrating-google-map-and-direction-in-react-native-576e9722e449
- https://github.com/react-native-maps/react-native-maps/tree/master

exam countdown app

1. https://github.com/ealush/emoji-picker-react
   maybe switch to https://github.com/missive/emoji-mart

   graphql profile page
   open profile as modal
   set title on window not focus
   add api endpoint fetch only friends from user

store new lines in redis and render properly
new landing page

add read indicator that maybe uses the last read message index
change favicon with indicator at bottom
clear unread on the active tab too
change userid:g4o2 to userid:id instead

### Bugs

- fix message preview length
- add name for gc:gc_hash
- make chatbox position absolute expand backgrund image to chatbox
- init user is fetches two times
- fix auto focus input after slecting emoji
- add mention matching with image matching
- fix image matching by fetching url first
- fix login to be reponsive and theme
- cant add friend which is not in redis but is in psql
- fix only can add friends to group

### Features

- add color select
- add timestamp msgs
- add edit bio in settings add tabs to the left
- add last online timestamp if not found then show offline
- add idle status https://idletimer.dev/docs/features/activity-detection
- add options to disable animations
- add scroll to bottom btn
- add a main general chat
- add typing status
- add message editing
- add background image
- look at chat designs and redesign chat page
- add temp lock screen https://v2.chakra-ui.com/docs/components/pin-input/usage
- gc chat bubble style independent by user
- add credits
- add reactions

### Done

- ~~add unread messages on tab title~~
- ~~fix sidebar overflow~~
- ~~add gc name, pfp, username maybe store all the member data in a state~~
- ~~add gc owner as index 1~~
- ~~add something for the user to creat gc~~
- ~~add group chats~~
- ~~use .join("\u0007") across the app~~
- ~~profile page~~
- ~~settings page theme preview~~
- ~~fix scrollling to bottom!!!~~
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
