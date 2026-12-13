# Likhit Meshram — Full-Stack & DevOps Portfolio (MERN + Docker)

A clean, responsive portfolio built with MongoDB, Express, React (Vite + Tailwind CSS v4), and Node.js, containerized with Docker Compose.

## Features
- Light / Dark mode toggle with system preference detection & `localStorage` persistence
- Clean sections for Hero/Links, Technical Stack, Featured Projects, Education, and Contact
- Express + MongoDB contact form with rate limiting, Helmet security headers, and validation
- Multi-stage Docker build serving the React frontend via Nginx and reverse-proxying `/api` to the Node backend

## Quick Start (Docker)
1. Update your personal email, LinkedIn, LeetCode, and project URLs in `client/src/data/portfolioData.js`.
2. Build and launch all containers:
   ```bash
   docker compose up --build -d
   ```
3. Open `http://localhost:3000` in your browser.
