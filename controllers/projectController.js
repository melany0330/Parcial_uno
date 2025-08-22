const Project = require('../models/project');

async function getProjects(req, res) {
  try {
    const projects = await Project.listProjects();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getProject(req, res) {
  try {
    const project = await Project.getProjectById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Proyecto no encontrado' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createProject(req, res) {
  try {
    const result = await Project.createProject(req.body);
    res.status(201).json({ 
      message: 'Proyecto creado exitosamente'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateProject(req, res) {
  try {
    const result = await Project.updateProjectById(req.params.id, req.body);
    res.json({ message: 'Proyecto actualizado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function assignEmployee(req, res) {
  try {
    const { project_id, employee_id } = req.body;
    await Project.assignEmployee(project_id, employee_id);
    res.json({ message: 'Empleado asignado al proyecto exitosamente' });
  } catch (err) {
    
    if (err.message.includes('Empleado ya asignado')) {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getProjects, getProject, createProject, updateProject, assignEmployee };
