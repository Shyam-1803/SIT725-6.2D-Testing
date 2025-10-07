const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route 1: Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route 2: API to get greeting message
app.get('/api/greeting', (req, res) => {
    res.status(200).json({ 
        message: 'Hello from SIT725!',
        timestamp: new Date().toISOString()
    });
});

// Route 3: API for calculator
app.post('/api/calculate', (req, res) => {
    const { num1, num2, operation } = req.body;
    
    // Validation
    if (num1 === undefined || num1 === null || num2 === undefined || num2 === null || !operation) {
        return res.status(400).json({ 
            error: 'Missing required fields: num1, num2, operation' 
        });
    }
    
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    
    if (isNaN(n1) || isNaN(n2)) {
        return res.status(400).json({ 
            error: 'num1 and num2 must be valid numbers' 
        });
    }
    
    let result;
    
    switch(operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'subtract':
            result = n1 - n2;
            break;
        case 'multiply':
            result = n1 * n2;
            break;
        case 'divide':
            if (n2 === 0) {
                return res.status(400).json({ 
                    error: 'Cannot divide by zero' 
                });
            }
            result = n1 / n2;
            break;
        default:
            return res.status(400).json({ 
                error: 'Invalid operation. Use: add, subtract, multiply, divide' 
            });
    }
    
    res.status(200).json({ 
        num1: n1,
        num2: n2,
        operation: operation,
        result: result 
    });
});

// Route 4: Get list of students
app.get('/api/students', (req, res) => {
    const students = [
        { id: 1, name: 'Shyam Kumar', course: 'SIT725' },
        { id: 2, name: 'Jane Smith', course: 'SIT725' },
        { id: 3, name: 'Bob Johnson', course: 'SIT725' }
    ];
    
    res.status(200).json({ 
        count: students.length,
        students: students 
    });
});

// Start server only if not in test mode
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

// Export app for testing
module.exports = app;