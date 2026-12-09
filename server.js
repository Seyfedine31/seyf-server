
const express = require("express");
const app = express();

app.use(express.json());

let receivedData = [];

app.get("/", (req, res) => {
    res.send(`
        <h1>Seyf Server</h1>
        <h2>Messages reçus</h2>
        <pre>${JSON.stringify(receivedData, null, 2)}</pre>
    `);
});

app.post("/api/data", (req, res) => {
    receivedData.push({
        date: new Date().toLocaleString("fr-FR"),
        data: req.body
    });

    console.log("Données reçues :", req.body);

    res.json({
        success: true,
        message: "Données enregistrées"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Seyf Server démarré sur le port " + PORT);
});
