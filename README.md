# Secure Academic Compliance Portal

A full-stack MERN application for managing academic compliance submissions with role-based access control.

## Features

### Admin
- Create, edit, and delete students and faculty
- Manage compliance categories (Attendance, Assignment, Exam, Discipline)
- View all compliance submissions
- Approve or reject submissions with remarks
- View dashboard statistics

### Faculty
- View assigned students
- Review student compliance submissions
- Approve or reject submissions with remarks
- View dashboard statistics

### Student
- Secure login with JWT authentication
- View dashboard with compliance status
- Submit compliance documents (PDF/Image upload)
- Track approval status
- View faculty remarks
- Update profile and change password

## Tech Stack

- **Frontend**: React.js (Functional Components with Hooks)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcrypt password hashing
- **File Upload**: Multer
- **HTTP Client**: Axios
- **Routing**: React Router v6

## Project Structure

```
secure-academic-compliance-portal/
├── server/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── models/
│   │   ├── User.js               # User schema (Admin, Faculty, Student)
│   │   ├── ComplianceCategory.js # Compliance category schema
│   │   └── Submission.js         # Submission schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   ├── userRoutes.js         # User management routes
│   │   ├── submissionRoutes.js   # Submission routes
│   │   └── categoryRoutes.js     # Category routes
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── userController.js     # User CRUD logic
│   │   ├── submissionController.js # Submission logic
│   │   └── categoryController.js # Category logic
│   ├── middleware/
│   │   ├── auth.js               # JWT verification & role authorization
│   │   └── upload.js             # Multer file upload config
│   ├── uploads/                  # Uploaded files directory
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Entry point
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation component
│   │   │   └── PrivateRoute.js   # Protected route component
│   │   ├── pages/
│   │   │   ├── Login.js          # Login page
│   │   │   ├── AdminDashboard.js # Admin dashboard
│   │   │   ├── FacultyDashboard.js # Faculty dashboard
│   │   │   ├── StudentDashboard.js # Student dashboard
│   │   │   ├── SubmitCompliance.js # Submission form
│   │   │   └── Profile.js        # Profile & password change
│   │   ├── services/
│   │   │   └── api.js            # Axios configuration
│   │   ├── utils/
│   │   │   └── auth.js           # Auth utility functions
│   │   ├── App.js                # Main app with routing
│   │   ├── App.css               # Styles
│   │   └── index.js              # Entry point
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/compliance_portal
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Client will run on http://localhost:3000

## Default Admin Account

To create an admin account, you need to manually insert it into MongoDB:

```javascript
// Connect to MongoDB and run this in MongoDB shell or Compass
use compliance_portal

db.users.insertOne({
  name: "Admin User",
  email: "admin@college.edu",
  password: "$2a$10$YourHashedPasswordHere", // Use bcrypt to hash "admin123"
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or use this Node.js script to create admin:

```javascript
// createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

const User = require('./models/User');

async function createAdmin() {
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@college.edu',
    password: 'admin123',
    role: 'admin'
  });
  console.log('Admin created:', admin);
  process.exit();
}

createAdmin();
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Users (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Submissions
- `GET /api/submissions` - Get submissions (filtered by role)
- `POST /api/submissions` - Create submission (Student only)
- `GET /api/submissions/:id` - Get single submission
- `PUT /api/submissions/:id/review` - Review submission (Admin/Faculty)
- `GET /api/submissions/stats/dashboard` - Get dashboard statistics

### Categories (Admin only)
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category

## Authentication Flow

1. User logs in with email and password
2. Server validates credentials and returns JWT token
3. Token is stored in localStorage
4. Token is sent with every API request in Authorization header
5. Server verifies token and checks user role for protected routes

## Role-Based Access Control

- **Admin**: Full access to all features
- **Faculty**: Can view students and review submissions
- **Student**: Can submit documents and view own submissions

## File Upload

- Supported formats: PDF, JPG, JPEG, PNG
- Maximum file size: 5MB
- Files are stored in `server/uploads/` directory
- File paths are saved in database

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT-based authentication
- Protected API routes with middleware
- Role-based authorization
- Input validation
- Secure file upload with type and size restrictions

## Usage

### Admin Workflow
1. Login with admin credentials
2. Create faculty and student accounts
3. View dashboard statistics
4. Review and approve/reject submissions
5. Manage users

### Faculty Workflow
1. Login with faculty credentials
2. View assigned students
3. Review pending submissions
4. Approve or reject with remarks

### Student Workflow
1. Login with student credentials
2. View compliance status on dashboard
3. Submit new compliance documents
4. Track submission status
5. View faculty remarks
6. Update profile and change password

## Development Notes

- Backend runs on port 5000
- Frontend runs on port 3000
- Proxy configured in client package.json for API calls
- CORS enabled for cross-origin requests
- MongoDB connection with Mongoose ODM
- React Router for client-side routing
- Functional components with React Hooks

## Future Enhancements

- Email notifications for submission status
- Bulk upload for attendance
- Report generation (PDF)
- Advanced analytics dashboard
- File preview functionality
- Search and filter options
- Pagination for large datasets

## License

This project is created for educational purposes.
