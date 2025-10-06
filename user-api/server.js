const express = require('express');
const app = express();
require('dotenv').config();

// Middleware for parsing JSON bodies
app.use(express.json());

// Import routes
const userRoutes = require('./routes/users');

// Use routes
app.use('/api/users', userRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('User API is running');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});