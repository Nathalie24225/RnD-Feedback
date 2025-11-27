

const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post("/feedback", (req, res) => {
    const data = req.body;
    const filePath = path.join(__dirname, "feedback.json");
    
    let existingData = [];
    if (fs.existsSync(filePath)) {
        existingData = JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
    
    existingData.push({
        fullName: data["Full Name"],
        email: data["Email Address"],
        division: data["Division"],
        eventName: data["Event Name"],
        rating: data.rating,
        comments: data.Comments,
        suggestions: data["Suggestion for Improvement"],
        time: new Date()
    });
    
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
    
    res.send(`
        <h2>Thank you for your feedback!</h2>
        <p>Your response has been recorded.</p>
        <a href="/">Back to form</a>
    `);
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
