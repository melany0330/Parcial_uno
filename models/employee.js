const pool = require('../db');

async function listEmployees() {
  const conn = await pool.getConnection();
  const rows = await conn.query('SELECT * FROM employees');
  conn.release();
  return rows;
}

async function getEmployeeById(id) {
  const conn = await pool.getConnection();
  const rows = await conn.query('SELECT * FROM employees WHERE id = ?', [id]);
  conn.release();
  return rows[0];
}

async function createEmployee(data) {
  const conn = await pool.getConnection();
  const result = await conn.query(
    'INSERT INTO employees (firstName, lastName, email, phone, position, salary, hireDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [data.firstName, data.lastName, data.email, data.phone, data.position, data.salary, data.hireDate]
  );
  conn.release();
  return result;
}

async function updateEmployeeById(id, data) {
  const conn = await pool.getConnection();
  const result = await conn.query(
    'UPDATE employees SET firstName=?, lastName=?, email=?, phone=?, position=?, salary=?, hireDate=? WHERE id=?',
    [data.firstName, data.lastName, data.email, data.phone, data.position, data.salary, data.hireDate, id]
  );
  conn.release();
  return result;
}
async function getEmployeeByEmail(email) {
  const conn = await pool.getConnection();
  const rows = await conn.query('SELECT * FROM employees WHERE email=?', [email]);
  conn.release();
  return rows[0];
}

async function deleteEmployeeById(id) {
  const conn = await pool.getConnection();
  const result = await conn.query('DELETE FROM employees WHERE id=?', [id]);
  conn.release();
  return result;
}

module.exports = {
  listEmployees,
  getEmployeeById,
  createEmployee,
  getEmployeeByEmail,
  updateEmployeeById,
  deleteEmployeeById
};
