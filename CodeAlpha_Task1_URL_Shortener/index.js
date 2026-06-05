const express = require("express");
const cors = require("cors");
const shortid = require("shortid");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Store URLs
const urls = {};

// Validate URL
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch (err) {
        return false;
    }
}

// Home
app.get("/", (req, res) => {
    res.send("Simple URL Shortener Running 🚀");
});

// Create short URL
app.post("/shorten", (req, res) => {
    const longUrl = req.body.url;
    const custom = req.body.custom;

    if (!isValidUrl(longUrl)) {
        return res.json({ error: "Invalid URL ❌" });
    }

    const shortCode = custom || shortid.generate();

    urls[shortCode] = {
        url: longUrl,
        clicks: 0
    };

    res.json({
        shortUrl: `http://localhost:3000/${shortCode}`
    });
});

// Redirect
app.get("/:code", (req, res) => {
    const data = urls[req.params.code];

    if (data) {
        data.clicks++;
        res.redirect(data.url);
    } else {
        res.send("URL not found ❌");
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});