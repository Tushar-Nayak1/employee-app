import axios from 'axios';
const BASE = 'http://localhost:5000/api';

// Leave management APIs
export const getLeaves = () => axios.get(`${BASE}/employees`).then(r => r.data);
export const createLeave = (payload) => axios.post(`${BASE}/employees`, payload).then(r => r.data);
export const updateLeave = (id, payload) => axios.put(`${BASE}/employees/${id}`, payload).then(r => r.data);
export const deleteLeave = (id) => axios.delete(`${BASE}/employees/${id}`).then(r => r.data);

// Employee management APIs
export const getAllEmployees = () => axios.get(`${BASE}/employees/all-employees`).then(r => r.data);
export const addEmployee = (payload) => axios.post(`${BASE}/employees/add-employee`, payload).then(r => r.data);
export const removeEmployee = (id) => axios.delete(`${BASE}/employees/delete-employee/${id}`).then(r => r.data);

// Keep old names for backward compatibility
export const getEmployees = getLeaves;
export const createEmployee = createLeave;
export const updateEmployee = updateLeave;
export const deleteEmployee = deleteLeave;
