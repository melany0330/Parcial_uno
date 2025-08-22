const Employee = require('../models/employee');


async function getEmployees(req, res) {
  try {
    const employees = await Employee.listEmployees();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getEmployee(req, res) {
  try {
    const employee = await Employee.getEmployeeById(req.params.id);
    if (!employee) return res.status(404).json({ error: 'Empleado no encontrado' });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createEmployee(req, res) {
  try {
    const existing = await Employee.getEmployeeByEmail(req.body.email);
    if (existing) return res.status(400).json({ error: 'El email ya está registrado' });

    const result = await Employee.createEmployee(req.body);
    res.status(201).json({ 
      message: 'Empleado creado exitosamente'
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }
    res.status(500).json({ error: err.message });
  }
}

async function updateEmployee(req, res) {
  try {
    const existing = await Employee.getEmployeeByEmail(req.body.email);
    if (existing && existing.id !== Number(req.params.id)) {
      return res.status(400).json({ error: 'El email ya está registrado por otro empleado' });
    }

    const result = await Employee.updateEmployeeById(req.params.id, req.body);
    res.json({ message: 'Empleado actualizado exitosamente' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }
    res.status(500).json({ error: err.message });
  }
}

async function deleteEmployee(req, res) {
  try {
    await Employee.deleteEmployeeById(req.params.id);
    res.json({ message: 'Empleado eliminado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
