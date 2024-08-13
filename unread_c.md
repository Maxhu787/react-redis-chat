Given your current setup where you store messages using `redisClient.lpush`, you can extend this to track unread messages and display the last unread message for each user.

### 1. **Storing Unread Messages Count and Last Unread Message**

You can use additional keys in Redis to track the unread message count and the last unread message for each user in a chat.

#### **Key Structure**:

- **`chat:{chatId}:unread_count:{userId}`**: Stores the count of unread messages for a specific user in a specific chat.
- **`chat:{chatId}:last_unread:{userId}`**: Stores the last unread message for a specific user in a specific chat.

### 2. **Updating Unread Messages on New Message**

When a new message is added, if the recipient(s) haven't read it yet, you need to update the unread count and the last unread message.

#### **Example Logic**:

```js
const messageString = JSON.stringify({
  messageId: "msg_123",
  from: "user1",
  to: "user2",
  text: "Hello!",
  timestamp: new Date().toISOString(),
});

// Push the message to the chat
redisClient.lpush(`chat:${message.from}`, messageString);

// Update unread count and last unread message for the recipient
redisClient.incr(`chat:${message.from}:unread_count:${message.to}`);
redisClient.set(
  `chat:${message.from}:last_unread:${message.to}`,
  messageString,
);
```

For group chats, you would loop through each user in the group and update their respective unread counts and last unread messages.

### 3. **Fetching Unread Data**

When the user opens the chat list, you can fetch the unread message count and last unread message to display in the frontend.

#### **Fetch Unread Count**:

```js
const unreadCount = await redisClient.get(
  `chat:${chatId}:unread_count:${userId}`,
);
```

#### **Fetch Last Unread Message**:

```js
const lastUnreadMessageString = await redisClient.get(
  `chat:${chatId}:last_unread:${userId}`,
);
const lastUnreadMessage = JSON.parse(lastUnreadMessageString);
```

### 4. **Marking Messages as Read**

When the user opens the chat, you should mark all messages as read by clearing the unread count and last unread message.

#### **Mark as Read**:

```js
redisClient.del(`chat:${chatId}:unread_count:${userId}`);
redisClient.del(`chat:${chatId}:last_unread:${userId}`);
```

### 5. **Frontend Display**

On the frontend, you can now display:

- **Unread Count**: Show a badge or indicator with the number of unread messages.
- **Last Unread Message**: Show a preview of the last unread message.

### Summary

By using the `unread_count` and `last_unread` keys in Redis, you can efficiently track and display unread messages for each user. This approach integrates smoothly with your current message storage strategy, and provides the necessary data to improve the user experience on the frontend.
