
CREATE DATABASE IF NOT EXISTS parcial_uno;
USE parcial_uno;

-- Tabla empleados
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  position VARCHAR(50),
  salary DECIMAL(10,2),
  hireDate DATE
);

-- Tabla proyectos
CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  startDate DATE,
  endDate DATE,
  progress INT DEFAULT 0
);

-- Tabla de asignaciones
CREATE TABLE project_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  employee_id INT NOT NULL,
  assigned_date DATE DEFAULT CURRENT_DATE,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (employee_id) REFERENCES employees(id),
  UNIQUE(employee_id)
);

--(ejemplo)
INSERT INTO employees (firstName, lastName, email, phone, position, salary, hireDate) VALUES
('Valeria', 'Castillo', 'valeria.castillo@gmail.com', '55577889', 'Diseñadora UX', 9200, '2025-01-05'),
('Miguel', 'Hernández', 'miguel.hernandez@gmail.com', '55588990', 'Desarrollador Frontend', 9800, '2025-02-14'),
('Camila', 'Vargas', 'camila.vargas@gmail.com', '55599001', 'Analista de Datos', 10500, '2025-03-20'),
('Luis', 'Santos', 'luis.santos@gmail.com', '55510112', 'DevOps', 11500, '2025-04-25'),
('Paola', 'Rivas', 'paola.rivas@gmail.com', '55511223', 'QA Tester', 8800, '2025-05-30'),
('Diego', 'Paredes', 'diego.paredes@gmail.com', '55522334', 'Administrador de BD', 12000, '2025-06-15'),
('Natalia', 'Mora', 'natalia.mora@gmail.com', '55533445', 'Desarrolladora Backend', 10800, '2025-07-10'),
('Fernando', 'Cruz', 'fernando.cruz@gmail.com', '55544556', 'Analista de Sistemas', 9500, '2025-08-01'),
('Santiago', 'Luna', 'santiago.luna@gmail.com', '55555667', 'Desarrollador Fullstack', 12500, '2025-09-05'),
('Renata', 'Pinto', 'renata.pinto@gmail.com', '55566778', 'Diseñadora UI', 9100, '2025-10-12');

--  (ejemplo)
INSERT INTO projects (name, description, startDate, endDate, progress) VALUES
('Plataforma E-learning', 'Desarrollo de plataforma de cursos online', '2025-01-01', '2025-06-30', 0),
('Aplicación de Finanzas', 'App móvil para control de gastos', '2025-02-01', '2025-07-15', 0);

--  (ejemplo)
INSERT INTO project_assignments (project_id, employee_id) VALUES
(1, 1),
(1, 2),
(2, 3),
(2, 4);
