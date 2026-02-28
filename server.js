const express = require("express");
const ytdlp = require("yt-dlp-exec");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Music API is running 🚀");
});

app.get("/download", async (req, res) => {
    const url = req.query.url;
    if (!url) return res.json({ error: "Provide ?url=YouTubeLink" });

    try {
        const output = "song.mp3";

        await ytdlp(url, {
            extractAudio: true,
            audioFormat: "mp3",
            output: output
        });

        res.download(path.resolve(output), () => {
            fs.unlinkSync(output);
        });

    } catch (err) {
        res.json({ error: "Download failed", details: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
