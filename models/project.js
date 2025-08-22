const pool = require('../db');

// Listar todos los proyectos
async function listProjects() {
  const conn = await pool.getConnection();
  const rows = await conn.query('SELECT * FROM projects');
  conn.release();
  return rows;
}

async function getProjectById(id) {
  const conn = await pool.getConnection();
  const rows = await conn.query('SELECT * FROM projects WHERE id=?', [id]);
  conn.release();
  return rows[0];
}

async function createProject(data) {
  const conn = await pool.getConnection();
  const result = await conn.query(
    'INSERT INTO projects (name, description, startDate, endDate, progress) VALUES (?, ?, ?, ?, ?)',
    [data.name, data.description, data.startDate, data.endDate, data.progress]
  );
  conn.release();
  return result;
}

async function updateProjectById(id, data) {
  const conn = await pool.getConnection();
  const result = await conn.query(
    'UPDATE projects SET name=?, description=?, startDate=?, endDate=?, progress=? WHERE id=?',
    [data.name, data.description, data.startDate, data.endDate, data.progress, id]
  );
  conn.release();
  return result;
}

async function assignEmployee(project_id, employee_id) {
  const conn = await pool.getConnection();
  try {
    const existing = await conn.query(
      'SELECT * FROM project_assignments WHERE employee_id=?',
      [employee_id]
    );

    if (existing.length > 0) throw new Error('Empleado ya asignado a un proyecto');

    const result = await conn.query(
      'INSERT INTO project_assignments (project_id, employee_id) VALUES (?, ?)',
      [project_id, employee_id]
    );

    return result;
  } finally {
    conn.release();
  }
}

module.exports = {
  listProjects,
  getProjectById,
  createProject,
  updateProjectById,
  assignEmployee
};
