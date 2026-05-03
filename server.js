const express = require("express");
const app = express();

app.get("/suggest", async (req, res) => {
    const q = req.query.q || "";

    const response = await fetch(
        "https://suggestqueries.google.com/complete/search?client=firefox&q=" +
        encodeURIComponent(q)
    );

    const data = await response.json();
    res.json(data);
});

app.listen(process.env.PORT || 10000);
