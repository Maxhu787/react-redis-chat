const redisClient = require('./redis');
let friendName = "g4o23";
// const friend = redisClient.hgetall(
  // `userid:${friendName}`);

// const test = redisClient.hgetall(
  // `userid:g4o2`);

redisClient.hgetall(`userid:${friendName}`, function (err, results) {
  if (err) {
    console.warn(err)
  } else {
    console.log(results)
  }
});