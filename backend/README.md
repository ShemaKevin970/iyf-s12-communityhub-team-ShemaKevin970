# CommunityHub Backend

A RESTful API for the CommunityHub application, built with Node.js, Express.js and MongoDB.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Tokens (JWT)
- dotenv

## Installation

1. Clone the repository.
2. Navigate to the backend folder.
3. Install dependencies:

   npm install

4. Create a `.env` file in the backend folder.
5. Configure the environment variables.

## Environment Variables

Create a `.env` file with the following variables:

PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
JWT_EXPIRES_IN=1d

Never commit your actual `.env` file or expose your credentials.

## Running the Server

Start the development server:

npm start

The API runs at:

http://localhost:3000

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get a user |
| GET | /api/users/me | Get authenticated profile |
| PUT | /api/users/me | Update authenticated profile |
| GET | /api/users/:id/posts | Get a user's posts |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/posts | Get all posts |
| GET | /api/posts/:id | Get a post |
| POST | /api/posts | Create a post |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |
| PATCH | /api/posts/:id/like | Like a post |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/posts/:id/comments | Get post comments |
| POST | /api/posts/:id/comments | Create a comment |

## Authentication

Protected routes require a JWT access token.

Include the token in the Authorization header:

Authorization: Bearer YOUR_JWT_TOKEN

Passwords are hashed using bcrypt before being stored.

## Database

MongoDB Atlas is used for persistent data storage.

Mongoose models include:

- User
- Post
- Comment

## SQL vs NoSQL Reflection

I would choose SQL when working with structured data that has clear relationships, such as users and their posts. SQL provides constraints like `NOT NULL` and `UNIQUE` to protect data integrity, while `JOIN` makes it easy to retrieve related information from different tables. I would consider NoSQL when I need more flexibility in how my data is structured.