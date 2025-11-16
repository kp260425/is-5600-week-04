const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Default route
app.get('/', (req, res) => {
    res.json({ message: "Welcome to the NodeJS API!" });
});

// Example /chat route (if used later in the lab)
app.get('/chat', (req, res) => {
    res.json({ message: "This is a simple chat endpoint." });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
