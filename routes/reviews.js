const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const { protect } = require('../middleware/authMiddleware');

// const prisma = new PrismaClient();

// @route   POST /api/reviews
// @desc    Add a review to a submission
router.post('/', protect, async (req, res) => {
  const { submissionId, feedback, rating } = req.body;

  try {
    // Check if submission exists
    const submission = await prisma.submission.findUnique({
      where: { id: submissionId }
    });

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    // Prevent reviewing own submission
    if (submission.studentId === req.user.id) {
      return res.status(400).json({ message: 'Cannot review your own submission' });
    }

    const review = await prisma.review.create({
      data: {
        submissionId,
        reviewerId: req.user.id,
        feedback,
        rating: Number(rating)
      }
    });

    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/reviews/:submissionId
// @desc    Get all reviews for a specific submission
router.get('/:submissionId', protect, async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { submissionId: req.params.submissionId },
      include: {
        reviewer: { select: { id: true, name: true } }
      }
    });

    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
