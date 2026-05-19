const redis = require("redis");

let client;

const connectRedis = async () => {
  client = redis.createClient({
    url: process.env.REDIS_URL,
  });

  client.on("error", (err) => {
    console.log("Redis Error", err);
  });

  await client.connect();

  console.log("Redis Connected");
};

module.exports = connectRedis;
module.exports.client = () => client;