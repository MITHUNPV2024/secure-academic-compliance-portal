import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import StudentDashboard from './pages/StudentDashboard';
import SubmitCompliance from './pages/SubmitCompliance';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route 
          path="/admin/dashboard" 
          element={
            <PrivateRoute roles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/faculty/dashboard" 
          element={
            <PrivateRoute roles={['faculty']}>
              <FacultyDashboard />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/student/dashboard" 
          element={
            <PrivateRoute roles={['student']}>
              <StudentDashboard />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/student/submit" 
          element={
            <PrivateRoute roles={['student']}>
              <SubmitCompliance />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/student/profile" 
          element={
            <PrivateRoute roles={['student']}>
              <Profile />
            </PrivateRoute>
          } 
        />
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
