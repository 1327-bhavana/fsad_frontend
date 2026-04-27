const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const { protect } = require('../middleware/authMiddleware');

// const prisma = new PrismaClient();

// @route   POST /api/submissions
// @desc    Create a submission
router.post('/', protect, async (req, res) => {
  const { projectId, fileUrl } = req.body;

  try {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const submission = await prisma.submission.create({
      data: {
        projectId,
        studentId: req.user.id,
        fileUrl
      }
    });

    res.json(submission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/submissions/:projectId
// @desc    Get all submissions for a project
router.get('/:projectId', protect, async (req, res) => {
  try {
    const submissions = await prisma.submission.findMany({
      where: { projectId: req.params.projectId },
      include: {
        student: { select: { id: true, name: true } },
        reviews: true
      }
    });

    res.json(submissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
