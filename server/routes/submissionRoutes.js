const express = require('express');
const router = express.Router();
const { 
  createSubmission, 
  getSubmissions, 
  getSubmission, 
  reviewSubmission,
  getDashboardStats 
} = require('../controllers/submissionController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

router.get('/stats/dashboard', getDashboardStats);

router.route('/')
  .get(getSubmissions)
  .post(authorize('student'), upload.single('document'), createSubmission);

router.route('/:id')
  .get(getSubmission);

router.put('/:id/review', authorize('admin', 'faculty'), reviewSubmission);

module.exports = router;
