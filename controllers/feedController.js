const Feed = require("../models/Feed");
const redisClient = require("../config/redis").client;

exports.getFeeds = async (req, res) => {
  try {
    const client = redisClient();

    const cachedFeeds = await client.get("feeds");

    if (cachedFeeds) {
      return res.json(JSON.parse(cachedFeeds));
    }

    const feeds = await Feed.find().sort({ createdAt: -1 });

    await client.set("feeds", JSON.stringify(feeds));

    res.json(feeds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createFeed = async (req, res) => {
  try {
    const { title, message } = req.body;

    const feed = await Feed.create({
      title,
      message,
    });

    const client = redisClient();

    await client.del("feeds");

    req.io.emit("newFeed", feed);

    res.status(201).json(feed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};