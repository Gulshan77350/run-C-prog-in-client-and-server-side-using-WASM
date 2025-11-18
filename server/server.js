const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const { execSync } = require("child_process");

app.post("/process", (req, res) => {
    const x = req.body.value;

    // IMPORTANT FIX FOR WINDOWS
    const cmd = `process_server.exe ${x}`;

    const output = execSync(cmd).toString().trim();
    res.json({ serverOutput: output });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
