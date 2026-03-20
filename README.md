# Prestige Realty — Real Estate Lead Generation Website

A full-featured real estate website designed to generate leads and capture client data through multiple touchpoints.

## Features

### Lead Capture Forms
- **Free Consultation** — Modal popup triggered by CTA buttons and exit-intent
- **Home Valuation** — Captures seller leads with property address
- **Property Inquiry** — Detailed inquiry for specific listings with showing requests
- **Buyer Requirements** — Captures buyer preferences for off-market matching
- **Newsletter Signup** — Email list building for market updates
- **Contact Form** — General inquiries with budget and interest data

### Website Pages
- **Home** — Hero search bar, featured listings, value propositions, testimonials
- **Listings** — Full property catalog with search, filter, and sort
- **Property Detail** — Individual property pages with inquiry forms
- **About** — Company story, stats, and team profiles
- **Contact** — Detailed contact form with office info

### Backend & Data
- **SQLite database** for lead storage (zero-config, file-based)
- **REST API** for lead submission and retrieval
- **Admin Dashboard** at `/admin.html` for viewing and filtering leads
- **CSV Export** for importing leads into CRM tools
- **Lead Statistics** — Total, daily, weekly counts by source

## Quick Start

```bash
npm install
npm start
```

Visit `http://localhost:3000` to view the site.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/leads` | Submit a new lead |
| GET | `/api/leads` | List leads (supports `?type=` and `?limit=` params) |
| GET | `/api/leads/stats` | Lead statistics dashboard data |
| GET | `/api/leads/export` | Download all leads as CSV |

## Tech Stack
- **Frontend:** HTML5, CSS3 (responsive), Vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** SQLite (via better-sqlite3)
- **No build step required** — runs directly with Node.js
