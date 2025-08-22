const express = require('express');
require('dotenv').config();

const employeeRoutes = require('./routes/employeeRoutes');
const projectRoutes = require('./routes/projectRoutes');

const app = express();
const PORT = process.env.SERVER_PORT || 3000; 

app.use(express.json());
app.use('/api/employees', employeeRoutes);
app.use('/api/projects', projectRoutes);

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
