const Submission = require('../models/Submission');
const User = require('../models/User');

// @desc    Create submission
// @route   POST /api/submissions
// @access  Private/Student
exports.createSubmission = async (req, res) => {
  try {
    const { category, title, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a document' });
    }

    const submission = await Submission.create({
      student: req.user.id,
      category,
      title,
      description,
      document: req.file.path
    });

    res.status(201).json({ message: 'Submission created successfully', submission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all submissions
// @route   GET /api/submissions
// @access  Private
exports.getSubmissions = async (req, res) => {
  try {
    let query = {};

    // Students see only their submissions
    if (req.user.role === 'student') {
      query.student = req.user.id;
    }

    const submissions = await Submission.find(query)
      .populate('student', 'name email rollNumber department')
      .populate('reviewedBy', 'name email')
      .sort('-createdAt');

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single submission
// @route   GET /api/submissions/:id
// @access  Private
exports.getSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate('student', 'name email rollNumber department')
      .populate('reviewedBy', 'name email');

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    // Students can only view their own submissions
    if (req.user.role === 'student' && submission.student._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Review submission (approve/reject)
// @route   PUT /api/submissions/:id/review
// @access  Private/Admin/Faculty
exports.reviewSubmission = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.status = status;
    submission.remarks = remarks;
    submission.reviewedBy = req.user.id;
    submission.reviewedAt = Date.now();

    await submission.save();

    res.json({ message: 'Submission reviewed successfully', submission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/submissions/stats/dashboard
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    let stats = {};

    if (req.user.role === 'admin') {
      const totalStudents = await User.countDocuments({ role: 'student' });
      const totalFaculty = await User.countDocuments({ role: 'faculty' });
      const totalSubmissions = await Submission.countDocuments();
      const pendingSubmissions = await Submission.countDocuments({ status: 'pending' });
      const approvedSubmissions = await Submission.countDocuments({ status: 'approved' });
      const rejectedSubmissions = await Submission.countDocuments({ status: 'rejected' });

      stats = {
        totalStudents,
        totalFaculty,
        totalSubmissions,
        pendingSubmissions,
        approvedSubmissions,
        rejectedSubmissions
      };
    } else if (req.user.role === 'faculty') {
      const totalSubmissions = await Submission.countDocuments();
      const pendingSubmissions = await Submission.countDocuments({ status: 'pending' });
      const reviewedByMe = await Submission.countDocuments({ reviewedBy: req.user.id });

      stats = {
        totalSubmissions,
        pendingSubmissions,
        reviewedByMe
      };
    } else if (req.user.role === 'student') {
      const mySubmissions = await Submission.countDocuments({ student: req.user.id });
      const pending = await Submission.countDocuments({ student: req.user.id, status: 'pending' });
      const approved = await Submission.countDocuments({ student: req.user.id, status: 'approved' });
      const rejected = await Submission.countDocuments({ student: req.user.id, status: 'rejected' });

      stats = {
        mySubmissions,
        pending,
        approved,
        rejected
      };
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
