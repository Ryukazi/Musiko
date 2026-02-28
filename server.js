// server.js
import express from "express";
import ytdlp from "yt-dlp-exec";
import path from "path";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ status: "Musiko API is running 🚀" });
});

app.get("/download", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: "No URL provided" });

  const outputFile = path.join(process.cwd(), "song.mp3");

  try {
    await ytdlp(url, {
      extractAudio: true,
      audioFormat: "mp3",
      output: outputFile,
      addHeader: [
        "user-agent:com.google.android.youtube/17.31.35 (Linux; U; Android 11)"
      ],
      extractorArgs: { "youtube": { "player_client": "android" } },
      noCheckCertificates: true,
      quiet: true
    });

    // Send file
    res.download(outputFile, (err) => {
      // Delete after sending
      if (fs.existsSync(outputFile)) fs.unlinkSync(outputFile);
      if (err) console.error(err);
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Download failed",
      details: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Musiko API running on port ${PORT}`);
});
