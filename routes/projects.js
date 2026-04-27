const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const { protect, admin } = require('../middleware/authMiddleware');

// const prisma = new PrismaClient();

// @route   GET /api/projects
// @desc    Get all projects
router.get('/', protect, async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        admin: {
          select: { id: true, name: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/projects
// @desc    Create a project (Admin only)
router.post('/', protect, admin, async (req, res) => {
  const { title, description } = req.body;

  try {
    const newProject = await prisma.project.create({
      data: {
        title,
        description,
        adminId: req.user.id
      }
    });

    res.json(newProject);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/projects/:id
// @desc    Get project by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: {
        admin: {
          select: { id: true, name: true }
        },
        submissions: {
          include: {
            student: { select: { id: true, name: true } }
          }
        }
      }
    });

    if (!project) return res.status(404).json({ message: 'Project not found' });

    res.json(project);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
