const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const FILE = path.join(__dirname, "notices.json");

/* GET ALL NOTICES */
app.get("/api/notices", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

/* ADD NOTICE */
app.post("/api/notices", (req, res) => {
    const notices = JSON.parse(fs.readFileSync(FILE));
    notices.push(req.body);
    fs.writeFileSync(FILE, JSON.stringify(notices, null, 2));
    res.sendStatus(200);
});

/* DELETE NOTICE */
app.delete("/api/notices/:id", (req, res) => {
    const notices = JSON.parse(fs.readFileSync(FILE));
    notices.splice(req.params.id, 1);
    fs.writeFileSync(FILE, JSON.stringify(notices, null, 2));
    res.sendStatus(200);
});

/* DEFAULT PAGE */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
