// Initialize database with sample data
const db = require('./db');

// Insert some sample employees
const sampleEmployees = [
  { name: 'John Doe', gender: 'Male', dob: '1990-05-15' },
  { name: 'Jane Smith', gender: 'Female', dob: '1985-08-22' },
  { name: 'Mike Johnson', gender: 'Male', dob: '1992-03-10' }
];

console.log('Adding sample employees...');

sampleEmployees.forEach((emp, index) => {
  db.run(
    'INSERT INTO employees (name, gender, dob) VALUES (?, ?, ?)',
    [emp.name, emp.gender, emp.dob],
    function(err) {
      if (err) {
        console.error(`Error inserting employee ${emp.name}:`, err.message);
      } else {
        console.log(`✅ Added employee: ${emp.name} (ID: ${this.lastID})`);
      }
      
      // Close database after last insert
      if (index === sampleEmployees.length - 1) {
        console.log('Sample data initialization complete!');
        process.exit(0);
      }
    }
  );
});