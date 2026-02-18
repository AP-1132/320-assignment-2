# Assignment 2 — Music Streaming Platform Analytics

This project is a browser-based JavaScript assignment focused on advanced array operations (`map`, `filter`, `reduce`) using a mock music streaming dataset.

## Overview

You analyze `listeningData` and display computed results directly in the provided dashboard UI.

The page includes 5 tasks:

1. Multi-Tier Artist Categorization
2. Genre Performance Metrics with Engagement Score
3. Peak Performance Window Analysis
4. Cross-Genre Artist Diversity Analysis
5. Premium Playlist Curation Algorithm

## Project Structure

- `index.html` — Provided assignment dashboard, task instructions, and answer containers.
- `solutions.js` — Dataset plus functional JavaScript solutions for all 5 tasks.
- `readme.md` — Project documentation.

## How to Run

1. Open `index.html` in a browser.
2. Make sure `solutions.js` is linked at the bottom of `index.html`:

```html
<script src="solutions.js"></script>
```

3. Reload the page after edits.
4. Task outputs appear in the green-on-black answer boxes.

## Implementation Summary

### Task 1: Artist tiers by total streams

- Aggregates total streams per artist with `reduce`.
- Transforms results with `Object.entries(...).map(...)`.
- Assigns:
  - `Platinum Tier` for streams >= 10,000,000
  - `Gold Tier` for streams >= 5,000,000
  - `Silver Tier` otherwise
- Renders to `#task1Answer`.

### Task 2: Genre performance metrics

- Groups songs by genre with `reduce`.
- Computes per-genre:
  - `avgStreams`
  - `avgRating` (2 decimals)
  - `songCount`
  - `engagementScore = (avgStreams / 1_000_000) * avgRating` (2 decimals)
- Renders to `#task2Answer`.

### Task 3: Highest-engagement 4-song window

- Evaluates every consecutive 4-song window.
- Window score formula:

```text
totalScore = Σ(streams / 1000 + rating * 500)
```

- Returns:
  - `startIndex`
  - `endIndex`
  - `songs` (titles in the winning window)
  - `totalScore`
- Renders to `#task3Answer`.

### Task 4: Artist genre diversity

- Groups by artist, then by genre, with nested `reduce` objects.
- For artists appearing in 3+ genres, computes:
  - `genres`
  - `genreCount`
  - `bestGenre` (highest avg streams)
  - `bestGenreAvgStreams`
- Renders to `#task4Answer`.

### Task 5: Optimized premium playlist

- Filters songs meeting all criteria:
  - `rating >= 4.3`
  - `streams >= 2_000_000`
  - `180 <= duration <= 240`
- Maps each to:
  - `title`
  - `artist`
  - `qualityScore = (rating * 2) + (streams / 500000)`
- Sorts descending by quality score and keeps top 10.
- Renders to `#task5Answer`.

## Requirements & Notes

- Use functional array methods (`map`, `filter`, `reduce`) instead of traditional loops.
- Results are displayed via `JSON.stringify(..., null, 2)` for readability.
- No build tools or dependencies are required.
