# Chess.com Inspired Homepage

A responsive chess homepage inspired by **Chess.com**, built from scratch using **semantic HTML5**, **modern CSS3 (Flexbox & CSS Grid)**, and **vanilla JavaScript**.

## Project Folder Structure

```text
Chess_Homepage_Ojas/
├── index.html                 # Semantic HTML5 homepage structure
├── css/
│   └── style.css              # Responsive styling, Chess.com-inspired dark theme & grid/flex layouts
├── js/
│   └── script.js              # Interactive chessboard, modals, mobile menu, live counters & toast alerts
├── images/
│   ├── logo-pawn.svg          # Custom green pawn brand logo
│   ├── hero-chess-graphic.svg # Custom hero chess vector illustration
│   ├── feature-play.svg       # Play Online feature icon
│   ├── feature-puzzles.svg    # Puzzles feature icon
│   ├── feature-lessons.svg    # Lessons feature icon
│   ├── feature-tournaments.svg# Tournaments feature icon
│   └── pieces/                # Staunton SVG chess piece assets (w/b p, r, n, b, q, k)
└── README.md                  # Project documentation and setup instructions
```

## Sections Implemented

1. **Navigation Bar (`<header>`, `<nav>`)**: Custom green pawn logo, navigation links, `Log In` and `Sign Up` buttons, plus a responsive mobile hamburger drawer.
2. **Hero Section**: Main headline, tagline, live simulated statistics (`Games Today` & `Playing Now`), custom chess graphic, quick time-control pills, and prominent `Play Now` / `Play Bots` buttons.
3. **Interactive Chessboard / Game Preview**: Playable 8x8 chessboard rendered with local SVG piece assets, piece-movement validation, move history notation, `Standard` / `Daily Puzzle` / `Sicilian Defense` / `Queen's Gambit` presets, plus `Hint`, `Flip`, and `Reset` controls.
4. **Features Section**: Four responsive cards highlighting **Play Online**, **Puzzles**, **Lessons**, and **Tournaments** with hover lift effects and interactive actions.
5. **Call-to-Action Section**: Experience-level selector (`Beginner`, `Intermediate`, `Advanced`) paired with `Create Free Account` and `Play as Guest` buttons.
6. **Footer**: Organized navigation links, custom social media SVG icons, educational disclaimer, and copyright notice.

## Interactive Features (JavaScript)

- **Playable 8x8 Chessboard & Bot AI Match**: Click any piece to view legal moves (with full King-safety & checkmate/stalemate detection), play a live match against the built-in Chess Bot (**Easy 600**, **Coach 1200**, **Master 1800**) or switch to **2-Player** local mode, track move notation & live countdown clocks, solve the Daily Mate-in-2 puzzle, flip board orientation, or reset.
- **Play Now & Auth Modals**: Interactive matchmaking modal (Bullet, Blitz, Rapid, Bot Match with strength selector) and Sign Up / Log In modal with tab switching and client-side validation.
- **Toast Alert System**: Displays immediate contextual messages whenever buttons, feature cards, skill chips, or board controls are clicked.
- **Mobile Hamburger Menu**: Smooth slide-out navigation drawer for tablet and mobile viewports.

## How to Run Locally

1. Clone or download the project folder `Chess_Homepage_Ojas`.
2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Safari, Edge), **or** serve it with a local HTTP server:
   ```bash
   cd Chess_Homepage_Ojas
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080` in your browser.

## Educational Note

This project was created as an individual frontend web development assignment. All visual assets and SVG chess pieces are custom-included locally in `images/`, and original Chess.com branding belongs to Chess.com.
