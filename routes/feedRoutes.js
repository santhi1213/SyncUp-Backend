const express = require("express");

const {
  getFeeds,
  createFeed,
} = require("../controllers/feedController");

const router = express.Router();

module.exports = (io) => {
  router.use((req, res, next) => {
    req.io = io;
    next();
  });

  router.get("/", getFeeds);

  router.post("/", createFeed);

  return router;
};