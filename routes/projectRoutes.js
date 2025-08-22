const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

router.get('/listAll', projectController.getProjects);
router.get('/listById/:id', projectController.getProject);
router.post('/create', projectController.createProject);
router.put('/updateById/:id', projectController.updateProject);
router.post('/assign', projectController.assignEmployee);

module.exports = router;
