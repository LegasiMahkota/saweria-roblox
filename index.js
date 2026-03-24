const express = require("express");
const app = express();

app.use(express.json());

let donations = [];

// Webhook Saweria
app.post("/webhook", (req, res) => {
    const data = req.body;

    console.log("Donation masuk:", data);

    donations.push({
        name: data.donator || "Unknown",
        amount: data.amount || 0,
        message: data.message || ""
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
