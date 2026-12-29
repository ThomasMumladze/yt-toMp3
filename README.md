# YouTube → MP3

A small local web app that converts a YouTube video to an MP3 file. No ads, no third-party sites.

## Features

- Paste a link and download the MP3
- Loading, success and error states
- Georgian interface
- Logic split into config, utils, a custom hook and components

## Tech stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Tools:** yt-dlp, FFmpeg

## Requirements

- Node.js (current LTS or newer)
- yt-dlp and FFmpeg

```powershell
# Windows
winget install yt-dlp.yt-dlp
winget install Gyan.FFmpeg
```

## Getting started

```bash
npm install
node server.js   # terminal 1: http://localhost:3001
npm run dev      # terminal 2: http://localhost:5173
```

## How it works

The React app sends the link to the Express server. The server runs yt-dlp, converts the audio with FFmpeg, returns the MP3 and deletes the temporary files.

## Project structure

```text
server.js
src/
├── App.jsx
├── components/
├── config/
├── hooks/
└── utils/
```

## Troubleshooting

YouTube may return `429 Too Many Requests` or ask you to confirm you are not a bot. This is usually temporary, so try again later.

## Disclaimer

For personal and educational use only. YouTube's Terms of Service restrict downloading. Only download content that you own or have permission to download.
