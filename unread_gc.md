You're right; the approach I described needs adjustment to properly handle group chats, where multiple users can have unread messages, and each user might have a different unread count and last unread message. Here's how to adapt the solution for group chats:

### 1. **Storing Unread Messages Count and Last Unread Message for Group Chats**

For group chats, you need to track unread counts and the last unread message separately for each user within the group chat.

#### **Key Structure**:

- **`chat:{groupChatId}:unread_count:{userId}`**: Stores the count of unread messages for a specific user in a group chat.
- **`chat:{groupChatId}:last_unread:{userId}`**: Stores the last unread message for a specific user in a group chat.

### 2. **Updating Unread Messages on New Message in Group Chats**

When a new message is sent to a group chat, you need to update the unread count and the last unread message for each member of the group, except for the sender.

#### **Example Logic**:

```js
const messageString = JSON.stringify({
  messageId: "msg_123",
  from: "user1",
  groupChatId: "group_456",
  text: "Hello, everyone!",
  timestamp: new Date().toISOString(),
});

// Push the message to the group chat
redisClient.lpush(`chat:${groupChatId}`, messageString);

// Get the list of users in the group chat (assume this is stored somewhere)
const groupMembers = ["user1", "user2", "user3"]; // Example members

groupMembers.forEach((member) => {
  if (member !== message.from) {
    redisClient.incr(`chat:${groupChatId}:unread_count:${member}`);
    redisClient.set(`chat:${groupChatId}:last_unread:${member}`, messageString);
  }
});
```

### 3. **Fetching Unread Data for Group Chats**

When a user views the list of group chats, you can fetch the unread count and the last unread message for that user in the specific group chat.

#### **Fetch Unread Count for Group Chat**:

```js
const unreadCount = await redisClient.get(
  `chat:${groupChatId}:unread_count:${userId}`,
);
```

#### **Fetch Last Unread Message for Group Chat**:

```js
const lastUnreadMessageString = await redisClient.get(
  `chat:${groupChatId}:last_unread:${userId}`,
);
const lastUnreadMessage = JSON.parse(lastUnreadMessageString);
```

### 4. **Marking Messages as Read in Group Chats**

When a user opens a group chat, you should mark all messages as read for that user by clearing their unread count and last unread message.

#### **Mark Group Chat as Read**:

```js
redisClient.del(`chat:${groupChatId}:unread_count:${userId}`);
redisClient.del(`chat:${groupChatId}:last_unread:${userId}`);
```

### 5. **Frontend Display for Group Chats**

On the frontend, you can now display:

- **Unread Count**: A badge or indicator showing how many unread messages the user has in the group chat.
- **Last Unread Message**: A preview of the last unread message for the user in the group chat.

### Summary for Group Chats

By managing the unread count and last unread message separately for each user in a group chat, you ensure that every user's unread status is accurately tracked and displayed, even in a group context. This approach ensures the solution scales well to group chats with multiple participants.
