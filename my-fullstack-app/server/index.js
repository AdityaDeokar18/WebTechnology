const express = require('express');
const app = express();
const PORT = 5000;

// Middleware to accept JSON data from requests
app.use(express.json());

// A dummy array acting as your data source
let items = [{ id: 1, name: "First Item" }];

// GET route: Fetch items
app.get('/api/items', (req, res) => {
    res.json(items);
});

// POST route: Add a new item
app.post('/api/items', (req, res) => {
    const newItem = { id: items.length + 1, name: req.body.name };
    items.push(newItem);
    res.status(201).json(newItem);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});