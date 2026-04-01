const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for frontend requests
app.use(cors());
app.use(express.json());

// Serve static frontend files from 'assets' and root
app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: 0 }));
app.use('/images', express.static(path.join(__dirname, 'images'), { maxAge: 0 }));
app.use('/temple-images', express.static(path.join(__dirname, 'temple-images'), { maxAge: 0 }));
app.use('/spiritual', express.static(path.join(__dirname, 'spiritual'), { maxAge: 0 }));
app.use('/grand-festival-images', express.static(path.join(__dirname, 'grand-festival-images'), { maxAge: 0 }));
app.use('/festivals', express.static(path.join(__dirname, 'grand-festival-images'), { maxAge: 0 }));
app.get('/', (req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Data path for temples.json
const DATA_PATH = path.join(__dirname, 'assets', 'data', 'temples.json');

// Helper to read temples data
const getTemplesData = () => {
    const data = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(data);
};

// --- API Endpoints ---

// 1. Get all temples with optional filtering (category, search)
app.get('/api/temples', (req, res) => {
    try {
        let temples = getTemplesData();
        const { category, search } = req.query;

        if (category && category !== 'all') {
            temples = temples.filter(t => t.category === category);
        }

        if (search) {
            const term = search.toLowerCase();
            temples = temples.filter(t =>
                t.name.toLowerCase().includes(term) ||
                t.location.toLowerCase().includes(term) ||
                t.deity.toLowerCase().includes(term) ||
                t.city.toLowerCase().includes(term) ||
                t.state.toLowerCase().includes(term)
            );
        }

        res.json(temples);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch temple data.' });
    }
});

// 2. Get single temple details by ID
app.get('/api/temples/:id', (req, res) => {
    try {
        const temples = getTemplesData();
        const temple = temples.find(t => t.id === parseInt(req.params.id));

        if (temple) {
            res.json(temple);
        } else {
            res.status(404).json({ error: 'Temple not found.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// 3. Admin: Add new temple (Placeholder for Phase 1 as mentioned in PRD)
app.post('/api/temples', (req, res) => {
    try {
        const temples = getTemplesData();
        const newTemple = {
            id: temples.length + 1,
            ...req.body
        };
        temples.push(newTemple);
        fs.writeFileSync(DATA_PATH, JSON.stringify(temples, null, 4));
        res.status(201).json(newTemple);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add temple.' });
    }
});

// Middleware for handling undefined routes
app.use((req, res) => {
    res.status(404).send('Resource not found');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Temple Heritage Backend running at http://localhost:${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the portal.`);
});
