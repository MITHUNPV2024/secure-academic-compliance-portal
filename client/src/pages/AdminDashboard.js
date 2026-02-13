import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student', 
    rollNumber: '', department: '', semester: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchSubmissions();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get('/submissions/stats/dashboard');
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/users');
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const { data } = await API.get('/submissions');
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await API.post('/users', formData);
      alert('User created successfully');
      setShowModal(false);
      fetchUsers();
      setFormData({ name: '', email: '', password: '', role: 'student', rollNumber: '', department: '', semester: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create user');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await API.delete(`/users/${id}`);
        alert('User deleted successfully');
        fetchUsers();
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const handleReview = async (id, status) => {
    const remarks = prompt('Enter remarks:');
    if (remarks !== null) {
      try {
        await API.put(`/submissions/${id}/review`, { status, remarks });
        alert('Submission reviewed successfully');
        fetchSubmissions();
        fetchStats();
      } catch (err) {
        alert('Failed to review submission');
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>Admin Dashboard</h1>

        <div className="tabs">
          <button 
            className={activeTab === 'overview' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={activeTab === 'users' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('users')}
          >
            Manage Users
          </button>
          <button 
            className={activeTab === 'submissions' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('submissions')}
          >
            Submissions
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-number">{stats.totalStudents || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Total Faculty</h3>
              <p className="stat-number">{stats.totalFaculty || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Total Submissions</h3>
              <p className="stat-number">{stats.totalSubmissions || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Pending</h3>
              <p className="stat-number">{stats.pendingSubmissions || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Approved</h3>
              <p className="stat-number">{stats.approvedSubmissions || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Rejected</h3>
              <p className="stat-number">{stats.rejectedSubmissions || 0}</p>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              Create User
            </button>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{user.department || 'N/A'}</td>
                    <td>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'submissions' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Category</th>
                <th>Title</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map(sub => (
                <tr key={sub._id}>
                  <td>{sub.student?.name}</td>
                  <td>{sub.category}</td>
                  <td>{sub.title}</td>
                  <td>
                    <span className={`badge badge-${sub.status}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td>
                    {sub.status === 'pending' && (
                      <>
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => handleReview(sub._id, 'approved')}
                        >
                          Approve
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleReview(sub._id, 'rejected')}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {showModal && (
          <div className="modal">
            <div className="modal-content">
              <h2>Create User</h2>
              <form onSubmit={handleCreateUser}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                  </select>
                </div>
                {formData.role === 'student' && (
                  <>
                    <div className="form-group">
                      <label>Roll Number</label>
                      <input
                        type="text"
                        value={formData.rollNumber}
                        onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Semester</label>
                      <input
                        type="number"
                        value={formData.semester}
                        onChange={(e) => setFormData({...formData, semester: e.target.value})}
                      />
                    </div>
                  </>
                )}
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                  />
                </div>
                <div className="modal-actions">
                  <button type="submit" className="btn btn-primary">Create</button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
