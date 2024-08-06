const redisClient = require("../../config/redis");
const { v4: uuidv4 } = require("uuid");

const createGroup = async (socket, groupMembers, cb) => {
  const groupHash = uuidv4();

  for (const member of groupMembers.split(", ")) {
    const friend = await redisClient.hgetall(`userid:${member}`);
    if (Object.keys(friend).length === 0) {
      cb({ done: false, errorMsg: "User doesn't exist." });
      return;
    }
    await redisClient.lpush(`groups:${member}`, groupHash);
  }
  await redisClient.hset(
    `gc:${groupHash}`,
    "members",
    groupMembers.split(", ").join("\u0007"),
  );

  const newGroupChat = {
    group_hash: groupHash,
    members: groupMembers.split(", "),
  };
  // return memebers too
  cb({ done: true, newGroupChat });
};

module.exports = createGroup;
