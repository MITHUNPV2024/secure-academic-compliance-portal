import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

const FacultyDashboard = () => {
  const [stats, setStats] = useState({});
  const [submissions, setSubmissions] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchStats();
    fetchSubmissions();
    fetchStudents();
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

  const fetchStudents = async () => {
    try {
      const { data } = await API.get('/users?role=student');
      setStudents(data);
    } catch (err) {
      console.error(err);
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
        <h1>Faculty Dashboard</h1>

        <div className="tabs">
          <button 
            className={activeTab === 'overview' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={activeTab === 'submissions' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('submissions')}
          >
            Review Submissions
          </button>
          <button 
            className={activeTab === 'students' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('students')}
          >
            Students
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Submissions</h3>
              <p className="stat-number">{stats.totalSubmissions || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Pending Review</h3>
              <p className="stat-number">{stats.pendingSubmissions || 0}</p>
            </div>
            <div className="stat-card">
              <h3>Reviewed by Me</h3>
              <p className="stat-number">{stats.reviewedByMe || 0}</p>
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll No</th>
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
                  <td>{sub.student?.rollNumber}</td>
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
                    {sub.status !== 'pending' && (
                      <span className="text-muted">Reviewed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'students' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Email</th>
                <th>Department</th>
                <th>Semester</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.rollNumber}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
