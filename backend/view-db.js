// Quick database viewer script
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

console.log('📊 DATABASE VIEWER - Leave Management System');
console.log('='.repeat(50));

// Check SQLite Database
const dbPath = path.join(__dirname, 'employees.db');
console.log('\n🗃️  SQLITE DATABASE (employees.db)');
console.log('-'.repeat(30));

const db = new sqlite3.Database(dbPath);

db.all('SELECT * FROM employees', (err, rows) => {
  if (err) {
    console.error('❌ Error reading SQLite:', err.message);
  } else {
    console.log(`📋 Found ${rows.length} employees in SQLite:`);
    rows.forEach(emp => {
      console.log(`  • ID: ${emp.id} | Name: ${emp.name} | Gender: ${emp.gender} | DOB: ${emp.dob}`);
    });
  }
  
  db.close();
  
  // Show In-Memory Data (from routes file)
  console.log('\n💾 IN-MEMORY DATABASE (Current Active)');
  console.log('-'.repeat(30));
  
  try {
    // Read the current in-memory data from routes file
    const fs = require('fs');
    const routeContent = fs.readFileSync(path.join(__dirname, 'routes', 'employee.js'), 'utf8');
    
    // Extract employees array
    const employeesMatch = routeContent.match(/let employees = \[(.*?)\];/s);
    const leavesMatch = routeContent.match(/let leaves = \[(.*?)\];/s);
    
    if (employeesMatch) {
      const employeesStr = employeesMatch[0];
      console.log('👥 EMPLOYEES:');
      const lines = employeesStr.split('\n').filter(line => line.includes('name:'));
      lines.forEach((line, index) => {
        const nameMatch = line.match(/name: '([^']+)'/);
        const deptMatch = line.match(/department: '([^']+)'/);
        if (nameMatch && deptMatch) {
          console.log(`  • ID: ${index + 1} | Name: ${nameMatch[1]} | Dept: ${deptMatch[1]}`);
        }
      });
    }
    
    if (leavesMatch) {
      const leavesStr = leavesMatch[0];
      console.log('\n📅 LEAVE REQUESTS:');
      const lines = leavesStr.split('\n').filter(line => line.includes('employeeName:'));
      lines.forEach((line, index) => {
        const nameMatch = line.match(/employeeName: '([^']+)'/);
        const typeMatch = line.match(/leaveType: '([^']+)'/);
        const statusMatch = line.match(/status: '([^']+)'/);
        if (nameMatch && typeMatch && statusMatch) {
          console.log(`  • ID: ${index + 1} | Employee: ${nameMatch[1]} | Type: ${typeMatch[1]} | Status: ${statusMatch[1]}`);
        }
      });
    }
    
  } catch (error) {
    console.error('❌ Error reading in-memory data:', error.message);
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('💡 To start servers: npm start (backend) && npm run dev (frontend)');
  console.log('🌐 Access app at: http://localhost:5173/');
});