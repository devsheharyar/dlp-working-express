const express = require("express");
const { exec } = require("child_process");

const app = express();

app.get("/ytdlp", (req, res) => {
  exec("node --version", (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      nodeVersion: stdout.trim(),
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
