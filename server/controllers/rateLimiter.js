const redisClient = require('../redis')

module.exports.rateLimiter = 
  (secondsInterval, intervalCount) => async (req, res, next) => {
    const ip = req.connection.remoteAddress;
    const [responce] = await redisClient.multi().incr(ip).expire(ip, secondsInterval).exec();
    console.log(responce[1])
    if (responce[1] > intervalCount) {
      res.json({loggedIn: false, status: "Too many requests. Try again in a minute."})
    } else {
      next();
    }
  }