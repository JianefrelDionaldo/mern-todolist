# Todo List Application

A full-stack todo list application built with MongoDB, Express, React, and Node.JS.

## Tech Stack

### Frontend

- **React 19** - UI library
- **Vite (Rolldown)** - Fast build tool with Rust-based bundler
- **Tailwind CSS v4** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend

- **Express 5** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Project Structure

```
todolist/
├── BE/                     # Backend (Express)
│   ├── app.js              # Main application file
│   ├── config/
│   │   └── db.js           # Database connection
│   ├── controllers/
│   │   └── todo.controller.js
│   ├── models/
│   │   └── todo.schema.js
│   └── routes/
│       └── todo.route.js
│
├── FE/                     # Frontend (React)
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── vite.config.js      # Vite configuration
│   └── package.json
│
└── package.json            # Root package file
```

## Prerequisites

- **Node.js** (v18 or higher)
- **pnpm** (v8 or higher)
- **MongoDB** (local or MongoDB Atlas)

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd todolist
   ```

2. **Install dependencies**

   ```bash
   # Install backend dependencies
   pnpm install

   # Install frontend dependencies
   pnpm install --prefix FE
   ```

3. **Environment Configuration**

   Create a `.env` file in the root directory:

   ```env
   # Backend Configuration
   APP_PORT=5000
   MONGO_URI=mongodb://localhost:27017/todolist
   NODE_ENV=development

   # Frontend Configuration
   CLIENT_URL=http://localhost:3000
   ```

   Create a `.env` file in the `FE/` directory:

   ```env
   CLIENT_PORT=3000
   ```

## Development

### Run Backend Only

```bash
pnpm dev
```

### Run Frontend Only

```bash
pnpm dev:fe
```

### Run Both (Development Mode)

Open two terminal windows:

```bash
# Terminal 1 - Backend
pnpm dev

# Terminal 2 - Frontend
pnpm dev:fe
```

The application will be available at:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Production

### Build for Production

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

### Preview Production Build

```bash
pnpm preview
```

The production server serves both frontend and backend from a single port (5000).

## API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/todos`     | Get all todos     |
| POST   | `/api/todos`     | Create a new todo |
| PATCH  | `/api/todos/:id` | Update a todo     |
| DELETE | `/api/todos/:id` | Delete a todo     |

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as completed
- ✅ Edit todo text inline
- ✅ Responsive design with Tailwind CSS
- ✅ Production-ready build configuration
- ✅ Environment variable support
- ✅ CORS configured for frontend-backend communication

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start backend in development mode    |
| `pnpm dev:fe`  | Start frontend in development mode   |
| `pnpm build`   | Build frontend for production        |
| `pnpm start`   | Start production server              |
| `pnpm preview` | Build and preview production locally |

## Database Schema

### Todo Model

```javascript
{
  text: String (required),
  completed: Boolean (default: false),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Configuration Notes

### Vite Proxy

The frontend development server proxies API requests to the backend:

```javascript
proxy: {
  "/api": {
    target: "http://localhost:5000",
    changeOrigin: true,
  },
}
```

### CORS Setup

Backend accepts requests from the frontend URL specified in `.env`:

```javascript
cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
});
```

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Verify the `MONGO_URI` in your `.env` file

### Port Already in Use

- Change `APP_PORT` or `CLIENT_PORT` in `.env` files
- Kill existing processes using the ports

### Build Errors

- Clear Vite cache: `rm -rf FE/node_modules/.vite`
- Reinstall dependencies: `pnpm install`

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Author

**Jianefrel Dionaldo** - See my [GitHub Profile](https://github.com/JianefrelDionaldo).

### **Star 🌟 this repository if you found it helpful!**
