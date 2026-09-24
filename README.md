# Professional Portfolio Website

A complete portfolio package with a responsive landing page, project detail pages, a Node.js backend, and optional MongoDB persistence for contact form submissions.

## Features

- Responsive portfolio landing page with hero, about, skills, projects, and contact sections
- Dynamic project detail pages for each skill or project
- Contact form connected to a backend API
- MongoDB-ready storage with graceful in-memory fallback
- Deployment-ready configuration for public hosting
- Auto port fallback if the default port is already in use

## Tech Stack

- HTML, CSS, JavaScript
- Node.js + Express
- MongoDB + Mongoose
- Render deployment configuration

## Local Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open the app in the browser:
   ```text
   http://localhost:5000
   ```

   If port 5000 is already occupied, the server automatically retries on the next available port.

## Environment Setup

Create a `.env` file from `.env.example`:

```env
PORT=5000
HOST=0.0.0.0
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

## Public Deployment

This project is prepared for deployment on Render or any Node-compatible hosting platform.

The included [render.yaml](render.yaml) configuration supports a public deployment flow.

## Contact Form Storage

- Without `MONGODB_URI`: messages are stored in memory temporarily.
- With `MONGODB_URI`: messages are saved to MongoDB.

## Important Note

Keep your MongoDB credentials in environment variables and never commit `.env` to GitHub.

