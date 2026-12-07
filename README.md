# Craft Systems at Scale: A Hands-On Design Workshop

A modern, responsive event landing page and registration site for **Craft Systems at Scale**, a one-day intensive design systems workshop for designers and frontend developers.

## Overview

This project showcases the event schedule, speaker lineup, venue details (Studio B, Pune and Live Online), and an interactive seat reservation form. Built with Next.js and modern UI components, it demonstrates clean typography, structured layout hierarchy, and accessible form design.

## Features

* **Event Overview & Schedule:** Detailed breakdown of the full-day agenda, from morning check-in to live critique sessions.
* **Speaker Lineup:** Highlights workshop leads across design systems, frontend architecture, and product accessibility.
* **Interactive Registration Form:** Allows attendees to submit their details, select between In-Person and Virtual tickets, and include optional dietary or accessibility notes.
* **Responsive Design:** Optimized for desktop, tablet, and mobile viewports.

## Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS & PostCSS
* **UI Components:** shadcn/ui
* **Package Manager:** pnpm
* **Deployment:** Vercel

## Getting Started

### Prerequisites

* Node.js (v18 or higher recommended)
* pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Chaitanya-Meshram/craft-systems-workshop-website.git
   cd craft-systems-workshop-website
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open `http://localhost:3000` in your browser to view the application.

## Project Structure

```text
├── app/              # Next.js App Router pages and layouts
├── components/       # Reusable UI and section components
├── lib/              # Utility functions and helpers
├── public/           # Static assets and images
├── components.json   # shadcn/ui configuration
└── next.config.mjs   # Next.js configuration
```

## Deployment

This repository is configured for continuous deployment via Vercel. Every push to the `main` branch automatically triggers a new production build.
