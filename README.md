# CollabNest - Internship & Project Collaboration Platform

A full-stack MERN application for colleges to facilitate internship and project collaboration between students, faculty, and administrators.

## 🚀 Features

### Authentication System
- JWT-based authentication
- Role-based access control (Student, Faculty, Admin)
- Protected routes
- Password hashing with bcrypt

### Student Features
- Create and manage project profiles
- Browse and apply to projects
- Real-time team chat using Socket.io
- Manage project milestones
- Track project progress
- Skill matching algorithm

### Faculty Features
- Approve/reject project proposals
- Add feedback comments
- Monitor milestone progress
- View analytics dashboard

### Admin Features
- User management (CRUD operations)
- Department-wise statistics
- Project analytics
- Tech stack usage analytics
- Completion rate tracking

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router
- Socket.io Client
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Socket.io
- Bcryptjs
- Express Validator

## 📁 Project Structure

```
CollabNest/
├── backend/          # Node.js/Express backend
├── frontend/         # React frontend
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `env.example.txt`):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `env.example.txt`):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (Student only)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/my-projects` - Get user's projects
- `GET /api/projects/stats` - Get project statistics

### Milestones
- `GET /api/milestones/projects/:projectId/milestones` - Get milestones
- `POST /api/milestones/projects/:projectId/milestones` - Create milestone
- `PUT /api/milestones/:id` - Update milestone
- `DELETE /api/milestones/:id` - Delete milestone

### Join Requests
- `GET /api/join-requests/my-requests` - Get user's requests
- `GET /api/join-requests/projects/:projectId/join-requests` - Get project requests
- `POST /api/join-requests/projects/:projectId/join-requests` - Create join request
- `PUT /api/join-requests/:id` - Accept/reject request
- `DELETE /api/join-requests/:id` - Delete request

### Chat
- `GET /api/chat/projects/:projectId/chat` - Get chat messages
- Socket.io events: `join-project`, `send-message`, `typing`

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/:id` - Update user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/users/stats` - Get user statistics (Admin only)

## 🔐 User Roles

### Student
- Create and manage projects
- Apply to join projects
- Chat with team members
- Manage milestones
- Update profile

### Faculty
- Approve/reject projects
- Add feedback
- View all projects
- Monitor progress
- View analytics

### Admin
- Manage users
- View all projects
- View statistics
- Full system access

## 🎨 Features Highlights

- **Real-time Chat**: Socket.io powered team chat with typing indicators
- **Skill Matching**: Automatic calculation of skill match percentage
- **Progress Tracking**: Visual progress bars and milestone management
- **Dark Mode**: Full dark mode support
- **Responsive Design**: Mobile-friendly UI
- **Toast Notifications**: User-friendly notifications
- **Protected Routes**: Role-based route protection

## 📦 Deployment

### Backend Deployment (e.g., Heroku, Railway)
1. Set environment variables
2. Deploy MongoDB Atlas connection
3. Update CORS settings

### Frontend Deployment (e.g., Vercel, Netlify)
1. Set `VITE_API_URL` to production API URL
2. Build: `npm run build`
3. Deploy the `dist` folder

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

CollabNest Development Team

---

**Note**: Make sure to update the MongoDB connection string and JWT secret in production!

