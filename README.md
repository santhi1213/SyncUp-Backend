Realtime Feed Application - Backend

Tech Stack Used

Node.js
Express.js
MongoDB with Mongoose
Redis
Socket.IO
CORS
dotenv

Project Structure

backend/
├── config/
│   ├── db.js - MongoDB connection
│   └── redis.js - Redis connection
├── controllers/
│   └── feedController.js - Business logic for feeds
├── models/
│   └── Feed.js - Feed schema model
├── routes/
│   └── feedRoutes.js - API routes
├── .env - Environment variables
└── server.js - Main entry point

API Endpoints

Method: GET
Endpoint: /feed
Description: Get all feeds sorted by newest first
Caching: Redis cache with 5 second TTL

Method: POST
Endpoint: /feed
Description: Create a new feed
Request Body: { "title": "string", "message": "string" }
Real-time: Emits "newFeed" event via Socket.IO

How It Works

1. Get Feeds (GET /feed)
   - Checks Redis cache first
   - If cached data exists, returns immediately
   - If not, fetches from MongoDB
   - Stores result in Redis cache
   - Returns JSON response

2. Create Feed (POST /feed)
   - Creates new feed in MongoDB
   - Deletes Redis cache to refresh data
   - Emits "newFeed" event to all connected clients via Socket.IO
   - Returns created feed

Database Schema

Feed Model:
{
  title: String,
  message: String,
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}

Environment Variables (.env)

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/realtimefeed
REDIS_URL=redis://127.0.0.1:6379

How to Run

Install dependencies:
npm install

Create .env file with the variables listed above

Start MongoDB locally:
mongod

Start Redis locally:
redis-server

Run the server:
npm start

For development with auto-restart:
npm run dev

Real-time Functionality

Socket.IO event: "newFeed"
Triggered when: New feed is created via POST /feed
Payload: The newly created feed object
Clients: All connected clients receive this event instantly

Caching Strategy

Cache key: "feeds"
Cache invalidation: Deleted when new feed is created
Purpose: Reduce database load and improve response time

Dependencies Required

npm install express http socket.io cors dotenv mongoose redis

Backend-Frontend Integration

Frontend API calls go to: http://localhost:5000
Frontend Socket.IO connects to: http://localhost:5000
Make sure CORS is configured to allow frontend origin

Default Ports

Express Server: 5000
MongoDB: 27017
Redis: 6379