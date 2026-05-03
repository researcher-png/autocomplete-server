const express = require("express");
const app = express();

app.get("/suggest", async (req, res) => {
    const q = req.query.q || "";

    try {
        const response = await fetch(
            "https://suggestqueries.google.com/complete/search?client=firefox&q=" +
            encodeURIComponent(q)
        );

        const data = await response.json();

        res.setHeader("Access-Control-Allow-Origin", "*");
        res.json(data);

    } catch (err) {
        res.status(500).json({ error: "suggestion fetch failed" });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Server running on", PORT));
