# D Series — Portfolio Website (DEEPTHI LH / DPH)

A streaming-inspired personal portfolio and dossier web application for **DEEPTHI LH (DPH)** (USN: `4RA24CS028`), 5th-semester B.E. Computer Science & Engineering student at Rajeev Institute of Technology, Hassan. Styled with a botanical twilight gradient (`#1b0b2e` to `#09242b` with rose, gold, and teal accents).

## Pages & Features

- **`index.html`** — Main landing experience with a structured **About Me** grid, featured projects showcase, resume summary, achievements/certificates links, and navigation into **Play Information**.
- **`play_info.html`** — Dedicated 50/50 split **Play Information** presentation:
  - **Left half:** 10-slide automatic slideshow (2 seconds per slide) with borderless zoom-in transitions, playback controls (`Prev`, `Pause/Resume`, `Next`, `Replay`), and a **View Certificate** modal on the final slide.
  - **Right half:** Portrait showcase (`images/dph_play_info.jpg`) with automatic fallback candidates and a local photo picker (`localStorage` preview).
- **`project.html?slug=<project>`** — Dedicated detail view for each project (`snap-vanish`, `schemesathi-ai`, `nexa-ai`, `campusnaukri`, `ai-smart-attendance`, `jdg-club-portal`, `kodagu-ecotrail`, `studypulse-notes-vault`).
- **`resume.html`** — Resume and biodata sheet with portrait header, education, skills, projects, and contact details.
- **`certificate.html`** — Full credentials and certificates showcase.

## Project Structure

```text
portfolio_website/
├── index.html
├── play_info.html
├── project.html
├── resume.html
├── certificate.html
├── css/
│   └── series.css
├── js/
│   ├── series.js
│   └── intro_video.js
├── images/
│   └── dph_play_info.jpg
└── assets/
    └── resume/
        └── Deepthi_L_H_Resume.pdf
```

## Local Setup & Run

1. Place your portrait image at `images/dph_play_info.jpg` (optional if using the in-page **Choose Photo** preview).
2. Start the local server in PowerShell:

   ```powershell
   cd C:\Users\deepthi\Downloads\deepthi\portfolio_website
   py -m http.server 8090 --bind 127.0.0.1
   ```

3. Open `http://127.0.0.1:8090/index.html` in your browser and use `Ctrl + Shift + R` after edits to bypass cache.

## Profile Highlights

- **Identity:** DEEPTHI LH (DPH) • Born 3rd May 2006 • Kodagu, Karnataka
- **Education:** B.E. CSE (2024–2028), RIT Hassan • PU: BGS PU College, Periyapatna (93%) • SSLC: SKS English Medium High School, Kodlipet (94.88%)
- **Stack:** HTML5, CSS3, Bootstrap 5, JavaScript, jQuery, Python, Flask, Django, DRF, PHP (PDO/MySQLi), Java, C, MySQL, SQLite, OpenCV, Git, Render
- **Credentials:** CODESTORM-2026 (`CS26171`), TECHNOVATE-26 Codothon, Oasis Infobyte Fellowship (`OIB/R2/IP2701`), Infosys Springboard, SoloLearn Python (`CC-JY4OEIJY`), Patent EP 0436257 case study
- **Contact:** `deepthihalappa621@gmail.com` • GitHub: `deepthihalappa621-beep` • LinkedIn: `deepthi-halappa-a84998334` • Instagram: `@deepthi_halappa`
