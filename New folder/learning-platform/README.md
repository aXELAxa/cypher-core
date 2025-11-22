# Learning Platform

A full-featured learning platform website with hacker-themed UI, offering services like interactive labs, book purchases, tournaments, CMS-managed extensible services, and Linux story content.

## Features

- Hacker-themed UI with matrix rain background, glitch effects, and retro CRT aesthetics
- User authentication and profiles
- Interactive labs integrating the terminal simulator
- Book purchasing and reading interface
- Tournament system with real-time leaderboards
- CMS for managing extensible services
- Global payment integration (M-Pesa, Stripe, PayPal)
- Mobile responsiveness and PWA features

## Project Structure

- `public/` - Static files
- `src/` - Source code
  - `services/` - Service folders (labs, books, tournaments, cms)
  - `backend/` - Server logic
- `shared/` - Common utilities and assets

## Technologies

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Databases**: PostgreSQL, MongoDB
- **Payments**: M-Pesa, Stripe, PayPal SDKs

## Getting Started

1. Install dependencies: `npm install`
2. Set up environment variables
3. Run the development server: `npm run dev`
4. Open http://localhost:3000

## Services

### Labs Service
Interactive Linux labs using the embedded terminal simulator.

### Books Service
Digital book purchasing and reading with PDF viewer.

### Tournaments Service
Competitive coding challenges and tournaments.

### CMS Service
Central management system for creating and deploying new services.

## Development

The platform uses a modular architecture where each service is contained in its own folder and can be managed through the CMS.
