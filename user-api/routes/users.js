const express = require('express');
const router = express.Router();
const {masterDB, slaveDB} = require('../config/db');
// const db2 = require('../config/db2');
require('dotenv').config();

// POST a new user
router.post('/', async (req, res) => {
    try {
        const { name, email, location } = req.body;
        
        // Validate required fields
        if (!name || !email || !location) {
            return res.status(400).json({ error: 'Name, email, and location are required' });
        }

        const [result] = await masterDB.query(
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

// GET all users
router.get('/', async (req, res) => {
    try {
        const [rows] = await slaveDB.query('SELECT * FROM users');
        console.log(rows);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;