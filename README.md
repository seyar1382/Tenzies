# Tenzies

A responsive dice game built with React, Vite, and Tailwind CSS. Roll ten dice and hold matching values until every die shows the same number.

## Features

- Roll all dice that are not currently held
- Hold or release individual dice
- Visual held-die state
- Confetti and accessibility announcements on winning
- Automatic focus on the New Game button after a win

## What I Learned

Practicing React helped me understand:

- Managing game state with `useState`
- Deriving the winning state from the dice array
- Using `useEffect` to run side effects after state changes
- Using `useRef` to focus an element for improved accessibility
- Passing callback functions and props to reusable components
- Mapping collections into component elements with stable keys
- Updating state safely using functional updates
- Adding simple screen-reader announcements with `aria-live`

Practicing Tailwind CSS helped me:

- Build layouts with flexbox and grid utility classes
- Use conditional classes to reflect component state
- Style interactive elements and responsive UI with utility classes
- Apply Tailwind's `sr-only` utility for accessible content
- Combine Tailwind CSS with custom global styles

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Confetti
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/seyar1382/Tenzies.git
cd Tenzies
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown by Vite in your browser.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create a production build            |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## How to Play

1. Click **Roll Dice** to roll all dice.
2. Click a die to hold its current value.
3. Roll again to change the remaining dice.
4. Hold all ten dice on the same value to win.
5. Click **New Game** to start a new round.

## Project Structure

```text
src/
├── App.jsx             # Main game state and logic
├── component/
│   └── Die.jsx         # Individual die component
├── index.css           # Global styles and Tailwind import
└── main.jsx            # React entry point
```
