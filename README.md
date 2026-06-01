# Eulerity Pet Gallery

React + TypeScript submission for the Eulerity Web Take-Home Challenge.

## Features

- Opens with a full-screen animated landing page using project-local generated hero art
- Fetches live pet data from `https://eulerity-hackathon.appspot.com/pets`
- Shares fetched data across routes through a root provider
- Displays responsive pet image cards with title, description, and created date
- Uses optimized Pexels display URLs while preserving original URLs for downloads
- Searches by title or description
- Sorts by name A-Z, name Z-A, newest first, and oldest first
- Selects all matching results, clears selection, estimates selected file size, and downloads selected images
- Provides paginated gallery browsing at `/gallery` and dynamic pet detail routes at `/pets/:petId`
- Lazy-loads secondary routes to keep the initial route focused
- Uses `styled-components`, `react-router-dom`, and a custom `usePets` data hook

## Brand Assets

- Landing hero: `public/landing/hero-pet-path-clean.png`
- Brandkit extensions and moodboards: `public/brandkit/`

## Local Setup

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm test
npm run build
```

The implementation favors small, typed utilities and focused components over a larger state or UI framework.

## AI Prompt Log

The prompt log requested for submission is available in `PROMPTS.md`.
