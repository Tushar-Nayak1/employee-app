const express = require('express');
const cors = require('cors');
const employeesRouter = require('./routes/employee');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/api/employees', employeesRouter);

app.get('/', (req, res) => res.send('Employee API running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
