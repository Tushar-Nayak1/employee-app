const express = require('express');
const router = express.Router();

// Simple in-memory storage for leave management and employees
let employees = [
  { id: 1, name: 'John Doe', department: 'IT', position: 'Software Engineer', email: 'john.doe@company.com', created_at: new Date().toISOString() },
  { id: 2, name: 'Jane Smith', department: 'HR', position: 'HR Manager', email: 'jane.smith@company.com', created_at: new Date().toISOString() },
  { id: 3, name: 'Mike Johnson', department: 'Finance', position: 'Accountant', email: 'mike.johnson@company.com', created_at: new Date().toISOString() },
  { id: 4, name: 'Sarah Wilson', department: 'Marketing', position: 'Marketing Specialist', email: 'sarah.wilson@company.com', created_at: new Date().toISOString() }
];

let leaves = [
  { id: 1, employeeName: 'John Doe', leaveType: 'Sick Leave', startDate: '2025-10-05', endDate: '2025-10-07', status: 'Approved', created_at: new Date().toISOString() },
  { id: 2, employeeName: 'Jane Smith', leaveType: 'Vacation', startDate: '2025-10-15', endDate: '2025-10-20', status: 'Pending', created_at: new Date().toISOString() },
  { id: 3, employeeName: 'Mike Johnson', leaveType: 'Personal Leave', startDate: '2025-11-01', endDate: '2025-11-02', status: 'Rejected', created_at: new Date().toISOString() }
];

let nextLeaveId = 4;
let nextEmployeeId = 5;

// Get all leave requests
router.get('/', (req, res) => {
  console.log('GET /api/employees - fetching all leave requests');
  console.log('Found leave requests:', leaves.length);
  res.json(leaves.sort((a, b) => b.id - a.id));
});

// Create leave request
router.post('/', (req, res) => {
  const { employeeName, leaveType, startDate, endDate } = req.body;
  
  if (!employeeName || !leaveType || !startDate || !endDate) {
    return res.status(400).json({ error: 'Missing required fields: employeeName, leaveType, startDate, endDate' });
  }

  // Check if employee exists
  const employeeExists = employees.some(emp => emp.name.toLowerCase() === employeeName.toLowerCase());
  if (!employeeExists) {
    return res.status(400).json({ error: 'Employee not found. Please add the employee first before submitting a leave request.' });
  }

  const newLeave = {
    id: nextLeaveId++,
    employeeName,
    leaveType,
    startDate,
    endDate,
    status: 'Pending',
    created_at: new Date().toISOString()
  };

  leaves.push(newLeave);
  console.log('Created leave request:', newLeave);
  res.status(201).json(newLeave);
});

// Update leave request
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { employeeName, leaveType, startDate, endDate, status } = req.body;

  if (!employeeName || !leaveType || !startDate || !endDate) {
    return res.status(400).json({ error: 'Missing required fields: employeeName, leaveType, startDate, endDate' });
  }

  const leaveIndex = leaves.findIndex(leave => leave.id === parseInt(id));
  
  if (leaveIndex === -1) {
    return res.status(404).json({ error: 'Leave request not found' });
  }

  leaves[leaveIndex] = {
    ...leaves[leaveIndex],
    employeeName,
    leaveType,
    startDate,
    endDate,
    status: status || leaves[leaveIndex].status
  };

  console.log('Updated leave request:', leaves[leaveIndex]);
  res.json(leaves[leaveIndex]);
});

// Delete leave request
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  
  const leaveIndex = leaves.findIndex(leave => leave.id === parseInt(id));
  
  if (leaveIndex === -1) {
    return res.status(404).json({ error: 'Leave request not found' });
  }

  const deletedLeave = leaves.splice(leaveIndex, 1)[0];
  console.log('Deleted leave request:', deletedLeave);
  res.json({ message: 'Leave request deleted successfully' });
});

// Employee management endpoints

// Get all employees
router.get('/all-employees', (req, res) => {
  console.log('GET /api/employees/all-employees - fetching all employees');
  console.log('Found employees:', employees.length);
  res.json(employees.sort((a, b) => b.id - a.id));
});

// Create employee
router.post('/add-employee', (req, res) => {
  const { name, department, position, email } = req.body;
  
  if (!name || !department || !position || !email) {
    return res.status(400).json({ error: 'Missing required fields: name, department, position, email' });
  }

  // Check if employee already exists
  const employeeExists = employees.some(emp => emp.name.toLowerCase() === name.toLowerCase() || emp.email.toLowerCase() === email.toLowerCase());
  if (employeeExists) {
    return res.status(400).json({ error: 'Employee with this name or email already exists.' });
  }

  const newEmployee = {
    id: nextEmployeeId++,
    name,
    department,
    position,
    email,
    created_at: new Date().toISOString()
  };

  employees.push(newEmployee);
  console.log('Created employee:', newEmployee);
  res.status(201).json(newEmployee);
});

// Delete employee
router.delete('/delete-employee/:id', (req, res) => {
  const { id } = req.params;
  
  const employeeIndex = employees.findIndex(emp => emp.id === parseInt(id));
  
  if (employeeIndex === -1) {
    return res.status(404).json({ error: 'Employee not found' });
  }

  const deletedEmployee = employees.splice(employeeIndex, 1)[0];
  console.log('Deleted employee:', deletedEmployee);
  res.json({ message: 'Employee deleted successfully' });
});

module.exports = router;
