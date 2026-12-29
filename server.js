import express from "express";
import cors from "cors";
import { execFile } from "node:child_process";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const app = express();
app.use(cors({ origin: "http://localhost:5173", exposedHeaders: ["Content-Disposition"] }));

const HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be"];

app.get("/mp3", async (req, res) => {
    let url;
    try {
        url = new URL(req.query.url);
    } catch {
        return res.status(400).send("ლინკი არასწორია");
    }
    if (!HOSTS.includes(url.hostname)) return res.status(400).send("მხოლოდ YouTube ლინკი");

    const dir = await mkdtemp(path.join(tmpdir(), "mp3-"));
    const clean = () => rm(dir, { recursive: true, force: true });
    const args = [
        "--no-playlist",
        "--js-runtimes",
        "node",
        "-x",
        "--audio-format",
        "mp3",
        "--audio-quality",
        "0",
        "-o",
        path.join(dir, "%(title).100s.%(ext)s"),
        "--",
        url.href,
    ];

    execFile("yt-dlp", args, { maxBuffer: 10 * 1024 * 1024 }, async (err, _out, stderr) => {
        const file = (await readdir(dir)).find((f) => f.endsWith(".mp3"));
        if (err || !file) {
            console.error(stderr || err);
            await clean();
            return res.status(500).send("გადმოწერა ვერ მოხერხდა, ნახე ტერმინალი");
        }
        res.download(path.join(dir, file), file, clean);
    });
});

app.listen(3001, "127.0.0.1", () => console.log("Server: http://localhost:3001"));
