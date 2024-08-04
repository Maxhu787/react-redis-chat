# react-chat-redis

## Things to add

- add status message online status
- add idle status
  https://idletimer.dev/docs/features/activity-detection
- add typing status
- hide nav button
- add groups
- add a main general chat
- add message editing
- profile page
- image storage do yourself
- icons
- more animations
- add background image
- fix scrollling to bottom!!! try get switch tab event --done
- fix periods in message --fixed
- add logout --done
- add message animations done
- add custom colors fix color in code --done

look into logout (kinda not working)

look at chat designs and redesign chat page

```
@Hu Kaixiang things I'm begging for:
http api (like example.com/api/send/username/password/message)
profile pics
images (URL or upload to external site like ibb.co)
custom colours

These are just suggestions and you don't have to do anything
--python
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

<FriendContext.Provider value={{ friendList, setFriendList }}>
  <Grid templateColumns="repeat(10, 1fr)" h="100vh" as={Tabs}>
    <GridItem colSpan="3" borderRight="1px solid gray">
      <Sidebar />
    </GridItem>
    <GridItem colSpan="7">
      <Chat />
    </GridItem>
  </Grid>
</FriendContext.Provider>;
```

HTTP request from 114.27.128.126 to https://d9cbbe982ade57254845419a6a72d3d2.serveo.net/
HTTP request from 35.196.132.85 to https://d9cbbe982ade57254845419a6a72d3d2.serveo.net/
HTTP request from 145.224.66.141 to https://d9cbbe982ade57254845419a6a72d3d2.serveo.net/
