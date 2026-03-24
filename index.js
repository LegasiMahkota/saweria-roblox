const express = require("express");
const app = express();

app.use(express.json());

let donations = [];

// Webhook Saweria
app.post("/webhook", (req, res) => {
    const data = req.body;

    console.log("Webhook masuk:", data);

    // Flexible mapping (Sociabuzz)
    const name = data.name || data.from || data.user_name || "Unknown";
    const amount = data.amount || data.price || data.net_amount || 0;
    const message = data.message || data.note || "";

    donations.push({
        name: name,
        amount: amount,
        message: message
    });

    res.sendStatus(200);
});

// Endpoint Roblox
app.get("/donations", (req, res) => {
    res.json(donations);
});

app.get("/", (req, res) => {
    res.send("Server ON 🔥");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server jalan port " + PORT);
});
