const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

router.get('/listAll', employeeController.getEmployees);
router.get('/listById/:id', employeeController.getEmployee);
router.post('/create', employeeController.createEmployee);
router.put('/updateById/:id', employeeController.updateEmployee);
router.delete('/deleteById/:id', employeeController.deleteEmployee);

module.exports = router;


