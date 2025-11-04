
import React, { useEffect, useState } from 'react'
import { getLeaves, createLeave, updateLeave, deleteLeave, getAllEmployees, addEmployee, removeEmployee } from './api'

export default function App() {
  const [leaves, setLeaves] = useState([])
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState({ employeeName: '', leaveType: 'Sick Leave', startDate: '', endDate: '', status: 'Pending' })
  const [employeeForm, setEmployeeForm] = useState({ name: '', department: '', position: '', email: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [employeeLoading, setEmployeeLoading] = useState(true)
  const [activeView, setActiveView] = useState('leaves')
  const [showAddEmployee, setShowAddEmployee] = useState(false)

  useEffect(() => { 
    fetchList(); 
    fetchEmployees(); 
  }, [])

  async function fetchList() {
    try {
      setLoading(true);
      const data = await getLeaves();
      setLeaves(data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch leave requests');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        const updated = await updateLeave(editingId, form);
        setLeaves(prev => prev.map(p => p.id === updated.id ? updated : p));
        setEditingId(null);
      } else {
        const created = await createLeave(form);
        setLeaves(prev => [created, ...prev]);
      }
      setForm({ employeeName: '', leaveType: 'Sick Leave', startDate: '', endDate: '', status: 'Pending' });
    } catch (err) {
      console.error(err);
      if (err.response?.data?.error) {
        alert(err.response.data.error);
      } else {
        alert('Save failed');
      }
    }
  }

  async function handleEmployeeSubmit(e) {
    e.preventDefault();
    try {
      const created = await addEmployee(employeeForm);
      setEmployees(prev => [created, ...prev]);
      setEmployeeForm({ name: '', department: '', position: '', email: '' });
      setShowAddEmployee(false);
      alert('Employee added successfully!');
    } catch (err) {
      console.error(err);
      if (err.response?.data?.error) {
        alert(err.response.data.error);
      } else {
        alert('Failed to add employee');
      }
    }
  }

  async function handleEmployeeDelete(id) {
    if (!confirm('Delete this employee?')) return;
    try {
      await removeEmployee(id);
      setEmployees(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  function startEdit(leave) {
    setEditingId(leave.id);
    setForm({ 
      employeeName: leave.employeeName, 
      leaveType: leave.leaveType, 
      startDate: leave.startDate, 
      endDate: leave.endDate,
      status: leave.status 
    });
  }

  async function handleDelete(id) {
    if (!confirm('Delete this leave request?')) return;
    try {
      await deleteLeave(id);
      setLeaves(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  async function fetchEmployees() {
    try {
      setEmployeeLoading(true);
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch employees');
    } finally {
      setEmployeeLoading(false);
    }
  }

  const renderNavbar = () => (
    <nav className="navbar">
      <div className="navbar-brand">
        📅 Leave Management System
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <a 
            href="#" 
            className={`nav-link ${activeView === 'leaves' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveView('leaves'); }}
          >
            📋 Leave Requests
          </a>
        </li>
        <li className="nav-item">
          <a 
            href="#" 
            className={`nav-link ${activeView === 'employees' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveView('employees'); }}
          >
            👥 All Employees
          </a>
        </li>
        <li className="nav-item">
          <a 
            href="#" 
            className={`nav-link ${activeView === 'reports' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveView('reports'); }}
          >
            � Reports
          </a>
        </li>
        <li className="nav-item">
          <a 
            href="#" 
            className={`nav-link ${activeView === 'about' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setActiveView('about'); }}
          >
            ℹ️ About
          </a>
        </li>
      </ul>
    </nav>
  );

  const renderLeaveManagement = () => (
    <div className="container">
      <h1>📅 Leave Management</h1>

      <form onSubmit={handleSubmit} className="card">
        <h2>{editingId ? '✏️ Edit Leave Request' : '➕ Submit New Leave Request'}</h2>
        
        <div className="form-row">
          <div>
            <label>
              Employee Name
              <select 
                value={form.employeeName} 
                onChange={e => setForm({ ...form, employeeName: e.target.value })} 
                required
              >
                <option value="">Select an employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.name}>{emp.name}</option>
                ))}
              </select>
            </label>
          </div>
          
          <div>
            <label>
              Leave Type
              <select value={form.leaveType} onChange={e => setForm({ ...form, leaveType: e.target.value })}>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Vacation">Vacation</option>
                <option value="Personal Leave">Personal Leave</option>
                <option value="Maternity Leave">Maternity Leave</option>
                <option value="Emergency Leave">Emergency Leave</option>
              </select>
            </label>
          </div>
          
          <div>
            <label>
              Start Date
              <input 
                type="date" 
                value={form.startDate} 
                onChange={e => setForm({ ...form, startDate: e.target.value })} 
                required 
              />
            </label>
          </div>
          
          <div>
            <label>
              End Date
              <input 
                type="date" 
                value={form.endDate} 
                onChange={e => setForm({ ...form, endDate: e.target.value })} 
                required 
              />
            </label>
          </div>
          
          {editingId && (
            <div>
              <label>
                Status
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </label>
            </div>
          )}
        </div>

        <div className="actions">
          <button type="submit" className={editingId ? "btn-update" : "btn-add"}>
            {editingId ? '💾 Update Leave Request' : '➕ Submit Leave Request'}
          </button>
          {editingId && (
            <button 
              type="button" 
              onClick={() => { 
                setEditingId(null); 
                setForm({ employeeName: '', leaveType: 'Sick Leave', startDate: '', endDate: '', status: 'Pending' }); 
              }}
            >
              ❌ Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <h2>� Leave Requests</h2>
        
        {loading ? (
          <div className="empty-state loading">
            Loading leave requests...
          </div>
        ) : leaves.length === 0 ? (
          <div className="empty-state">
            No leave requests found. Submit your first leave request above!
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee Name</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map(leave => (
                  <tr key={leave.id}>
                    <td>#{leave.id}</td>
                    <td>{leave.employeeName}</td>
                    <td>{leave.leaveType}</td>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`status ${leave.status.toLowerCase()}`}>
                        {leave.status === 'Approved' && '✅'} 
                        {leave.status === 'Rejected' && '❌'} 
                        {leave.status === 'Pending' && '⏳'} 
                        {leave.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn-update" onClick={() => startEdit(leave)}>
                        ✏️ Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(leave.id)}>
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  const renderEmployees = () => (
    <div className="container">
      <h1>👥 Employee Directory</h1>
      
      {showAddEmployee && (
        <form onSubmit={handleEmployeeSubmit} className="card">
          <h2>➕ Add New Employee</h2>
          
          <div className="form-row">
            <div>
              <label>
                Full Name
                <input 
                  type="text"
                  value={employeeForm.name} 
                  onChange={e => setEmployeeForm({ ...employeeForm, name: e.target.value })} 
                  placeholder="Enter employee full name"
                  required 
                />
              </label>
            </div>
            
            <div>
              <label>
                Department
                <select value={employeeForm.department} onChange={e => setEmployeeForm({ ...employeeForm, department: e.target.value })} required>
                  <option value="">Select department</option>
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operations">Operations</option>
                  <option value="Sales">Sales</option>
                </select>
              </label>
            </div>
            
            <div>
              <label>
                Position
                <input 
                  type="text"
                  value={employeeForm.position} 
                  onChange={e => setEmployeeForm({ ...employeeForm, position: e.target.value })} 
                  placeholder="Enter job position"
                  required 
                />
              </label>
            </div>
            
            <div>
              <label>
                Email
                <input 
                  type="email"
                  value={employeeForm.email} 
                  onChange={e => setEmployeeForm({ ...employeeForm, email: e.target.value })} 
                  placeholder="Enter email address"
                  required 
                />
              </label>
            </div>
          </div>

          <div className="actions">
            <button type="submit" className="btn-add">
              ➕ Add Employee
            </button>
            <button 
              type="button" 
              onClick={() => {
                setShowAddEmployee(false);
                setEmployeeForm({ name: '', department: '', position: '', email: '' });
              }}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>📋 All Employees</h2>
          {!showAddEmployee && (
            <button 
              className="btn-add" 
              onClick={() => setShowAddEmployee(true)}
            >
              ➕ Add Employee
            </button>
          )}
        </div>
        
        {employeeLoading ? (
          <div className="empty-state loading">
            Loading employees...
          </div>
        ) : employees.length === 0 ? (
          <div className="empty-state">
            No employees found. Add your first employee above!
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id}>
                    <td>#{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>
                    <td>{emp.email}</td>
                    <td>
                      <button className="btn-delete" onClick={() => handleEmployeeDelete(emp.id)}>
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="container">
      <h1>📊 Leave Reports</h1>
      <div className="card">
        <h2>📈 Leave Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #28a745, #20c997)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>✅ {leaves.filter(l => l.status === 'Approved').length}</h3>
            <p style={{ margin: '0.5rem 0 0 0' }}>Approved Leaves</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #ffc107, #fd7e14)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>⏳ {leaves.filter(l => l.status === 'Pending').length}</h3>
            <p style={{ margin: '0.5rem 0 0 0' }}>Pending Leaves</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #dc3545, #c82333)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '2rem' }}>❌ {leaves.filter(l => l.status === 'Rejected').length}</h3>
            <p style={{ margin: '0.5rem 0 0 0' }}>Rejected Leaves</p>
          </div>
        </div>
        
        <h3>📋 Recent Leave Requests</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.slice(0, 5).map(leave => (
                <tr key={leave.id}>
                  <td>{leave.employeeName}</td>
                  <td>{leave.leaveType}</td>
                  <td>{new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status ${leave.status.toLowerCase()}`}>
                      {leave.status === 'Approved' && '✅'} 
                      {leave.status === 'Rejected' && '❌'} 
                      {leave.status === 'Pending' && '⏳'} 
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="container">
      <h1>ℹ️ About</h1>
      <div className="card">
        <h2>📋 Leave Management System</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
          Welcome to our comprehensive Leave Management System! This application helps organizations 
          efficiently manage employee leave requests with a modern, user-friendly interface.
        </p>
        
        <h3>🚀 Features</h3>
        <ul style={{ fontSize: '1rem', lineHeight: '1.8' }}>
          <li>📝 Submit and manage leave requests</li>
          <li>👥 View all employee details</li>
          <li>📊 Generate leave reports and statistics</li>
          <li>✅ Approve or reject leave applications</li>
          <li>📅 Track leave dates and duration</li>
          <li>🎨 Beautiful and responsive design</li>
        </ul>

        <h3>💼 Leave Types Supported</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            🤒 Sick Leave
          </div>
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            🏖️ Vacation
          </div>
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            👤 Personal Leave
          </div>
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            👶 Maternity Leave
          </div>
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            🚨 Emergency Leave
          </div>
        </div>

        <h3>📞 Support</h3>
        <p style={{ fontSize: '1rem', lineHeight: '1.6' }}>
          For technical support or questions about the system, please contact the IT department 
          or your HR representative.
        </p>
      </div>
    </div>
  );

  return (
    <div>
      {renderNavbar()}
      <div className="main-content">
        {activeView === 'leaves' && renderLeaveManagement()}
        {activeView === 'employees' && renderEmployees()}
        {activeView === 'reports' && renderReports()}
        {activeView === 'about' && renderAbout()}
      </div>
    </div>
  )
}


