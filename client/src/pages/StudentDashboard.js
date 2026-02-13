import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../services/api';

const StudentDashboard = () => {
  const [stats, setStats] = useState({});
  const [submissions, setSubmissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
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

  const fetchSubmissions = async () => {
    try {
      const { data } = await API.get('/submissions');
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>Student Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>My Submissions</h3>
            <p className="stat-number">{stats.mySubmissions || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-number">{stats.pending || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Approved</h3>
            <p className="stat-number">{stats.approved || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Rejected</h3>
            <p className="stat-number">{stats.rejected || 0}</p>
          </div>
        </div>

        <div className="actions">
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/student/submit')}
          >
            New Submission
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/student/profile')}
          >
            Update Profile
          </button>
        </div>

        <h2>My Submissions</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Title</th>
              <th>Status</th>
              <th>Submitted On</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {submissions.length === 0 ? (
              <tr>
                <td colSpan="5" style={{textAlign: 'center'}}>No submissions yet</td>
              </tr>
            ) : (
              submissions.map(sub => (
                <tr key={sub._id}>
                  <td>{sub.category}</td>
                  <td>{sub.title}</td>
                  <td>
                    <span className={`badge badge-${sub.status}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
                  <td>{sub.remarks || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;
