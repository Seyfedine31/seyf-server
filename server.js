app.post("/api/data", (req, res) => {
    console.log("Données reçues :", req.body);

    res.json({
        success: true,
        message: "Données reçues"
    });
});
