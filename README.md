# PulseChat

Real-time chat app built with React, Node.js, Socket.IO, and SQLite.

## Features

- User authentication (register/login)
- Real-time messaging with Socket.IO
- Online presence indicators
- Persistent user data with SQLite
- Dark mode support
- Responsive design

## Tech Stack

**Frontend:**
- React 19
- React Router
- Socket.IO Client
- Vite

**Backend:**
- Node.js + Express
- Socket.IO
- SQLite (better-sqlite3)
- JWT authentication
- bcrypt for password hashing

## Local Development

### Prerequisites
- Node.js (v20 or higher)
- npm

### Setup

**1. Clone the repository**
```bash
git clone https://github.com/Charvi210/Real-time-chat-app.git
cd Real-time-chat-app
```

**2. Backend Setup**
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs on `http://localhost:3000`

**3. Frontend Setup**

Open a new terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### Environment Variables

**Backend (.env)**
```
PORT=3000
JWT_SECRET=your-secret-key-here
CLIENT_ORIGIN=http://localhost:5173
LOG_LEVEL=info
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3000
```

## Usage

1. Open `http://localhost:5173` in your browser
2. Click "Get started" to create an account
3. After registration, log in with your credentials
4. Start chatting in the #general room
5. Open multiple browser tabs to test real-time messaging

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── auth/          # JWT token handling
│   │   ├── db/            # SQLite database setup
│   │   ├── routes/        # Express routes
│   │   ├── socket/        # Socket.IO chat logic
│   │   ├── users/         # User store
│   │   ├── config.js      # Environment config
│   │   ├── logger.js      # Logging setup
│   │   └── index.js       # Server entry point
│   └── data/              # SQLite database file
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── context/       # Auth context
    │   ├── hooks/         # Custom hooks
    │   ├── pages/         # Page components
    │   ├── services/      # API services
    │   └── main.jsx       # App entry point
    └── public/            # Static assets
```

## License

MIT
