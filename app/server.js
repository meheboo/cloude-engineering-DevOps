const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Cloud Engineer Assignment 🚀</h1>
        <h2>Application Running Successfully</h2>
        <p>Node.js + Express</p>
    `);
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        server: "running",
        uptime: process.uptime()
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});