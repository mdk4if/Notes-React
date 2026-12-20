# Notes App

A sticky-notes application built with React. Users can create notes with a title and body, search their notes, edit existing entries, and delete notes. Notes are saved in browser local storage.

## Features

- Create notes with a title and body.
- Generate a unique identifier for each new note.
- Record the creation date for each note.
- Search notes by matching text in the title or body.
- Edit and update existing notes.
- Delete notes.
- Persist notes in `localStorage` across page refreshes.
- Manage form and list interactions with React state and effects.

## Tech Stack

- React
- JavaScript
- Vite
- Browser `localStorage`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/mdk4if/Notes-React.git
cd Notes-React
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Data Storage

Notes are stored locally in the browser under the `notes` key. Data is browser-specific and is not synchronized between devices.

## Repository

[github.com/mdk4if/Notes-React](https://github.com/mdk4if/Notes-React)
