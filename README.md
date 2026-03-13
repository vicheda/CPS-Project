# Forest Ecosystem Sort

An interactive drag-and-drop science activity for middle school learners.

Students sort ecosystem elements into the correct categories, then check their model for instant scoring and item-by-item feedback.

## Learning Goal

This activity supports **MS-LS2-3 (8th Grade Science)** by helping students reason about energy flow and organism roles in an ecosystem.

## Features

- Drag-and-drop sorting for 7 ecosystem items
- Four category zones:
  - Producers
  - Primary Consumers
  - Secondary Consumers
  - Decomposers
- Validation that requires all items to be placed before checking
- Score summary (`x/7`) plus detailed feedback per item
- Reset button to quickly restart the activity
- Responsive layout for desktop and mobile

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks)

## Project Structure

- `index.html` - page structure and content
- `styles.css` - visual design, layout, and responsive styles
- `index.js` - drag/drop interactions, validation logic, and feedback

## How To Run
Open `index.html` in a browser.

## How To Play

1. Drag each item from **Ecosystem Elements** into a category box.
2. Place all 7 items.
3. Click **Check My Model**.
4. Review score and feedback.
5. Click **Reset** to try again.

## Correct Classifications

- Producers: Sun, Tree, Grass
- Primary Consumers: Rabbit
- Secondary Consumers: Fox, Hawk
- Decomposers: Mushroom

## Accessibility Notes

- Uses semantic sections and headings
- Result messaging uses `aria-live="polite"` for screen-reader announcements
- Drop zones include `tabindex` for keyboard focus

## Customization Ideas

- Add more species and trophic levels
- Randomize item order each run
- Add keyboard-only interaction support for drag-and-drop alternatives
- Add unit tests for classification logic
- Add classroom modes (practice vs. quiz)