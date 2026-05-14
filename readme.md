This a real time chat application built with Node.js, Express, MongoDB, Redis, and Socket.io. It allows users to create chat rooms, send messages, and mark messages as read. The application also includes a basic authentication system.

Start the server using npm run dev in the root directory.

  "@socket.io/redis-adapter": "^8.3.0", for socket.io redis adapter
    "bcryptjs": "^3.0.3", for password hashing
    "cors": "^2.8.6", for cross origin resource sharing
    "dotenv": "^17.4.2", for environment variables
    "express": "^5.2.1", for web framework
    "jsonwebtoken": "^9.0.3", for authentication
    "mongoose": "^9.4.1", for mongodb object data modeling
    "morgan": "^1.10.1", for request logging
    "nodemon": "^3.1.14", for auto reload
    "redis": "^5.12.1", for pub/sub and caching frequently asked data later
    "socket.io": "^4.8.3", for real time communication

- Real-time chat with multiple users
- User authentication
- Message sending and marking as read
- Chat room creation and management
- Basic authentication system
- Real-time updates for chat room participants


To create a new user, send a POST request to the /api/auth/register endpoint with the following JSON body:

{
  "username": "demo",
  "email": "demo@gmail.com",
  "password": "password123"
}


To log in, send a POST request to the /api/auth/login endpoint with the following JSON body:

{
  "email": "demo@gmail.com",
  "password": "password123"
}

