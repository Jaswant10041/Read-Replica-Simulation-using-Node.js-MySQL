const express = require('express');
const router = express.Router();
const db1 = require('../config/db1');
const db2 = require('../config/db2');

// GET all users
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST a new user
router.post('/', async (req, res) => {
    try {
        const { name, email, location } = req.body;
        
        // Validate required fields
        if (!name || !email || !location) {
            return res.status(400).json({ error: 'Name, email, and location are required' });
        }

        const [result] = await db1.query(
            'INSERT INTO users (name, email, location) VALUES (?, ?, ?)',
            [name, email, location]
        );

        res.status(201).json({
            id: result.insertId,
            name,
            email,
            location
        });
    } catch (error) {
        console.error(error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;