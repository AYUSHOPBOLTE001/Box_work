# Box Work

**An interactive CSS Box Model explorer built around a classic three-box cascading layout.**

Box Work started as a simple HTML/CSS exercise using three staggered `<div>` blocks (`#first`, `#second`, and `#third`) to practice how `width`, `height`, `padding`, `border-width`, and `margin` interact. It has now been upgraded into a live, dependency-free browser playground—hosted on GitHub Pages—where you can click any box and inspect how the CSS Box Model computes rendered sizes in real time.

**[Open Live Demo on GitHub Pages](https://ayushopbolte001.github.io/Box_work/)**

---

## Features

- **Preserved Cascading 3-Box Stage:** Starts in the original stepped layout (`cadetblue` `#first`, `gold` `#second` offset with `margin-left`, and `indianred` `#third`) with a self-contained inline SVG cube graphic (no external hotlinked GIFs).
- **Live Box Layer Overlay:** Toggle **Show box layers** to visualize dashed margin gutters, solid borders, padding rings, and content bounds directly on the canvas.
- **Real-Time Property Sliders:** Select `#first`, `#second`, or `#third` and adjust `width`, `height`, `padding`, vertical/horizontal `border-width`, and `margin-left` interactively.
- **`content-box` vs. `border-box` Toggle:** Switch `box-sizing` per box—or across all three boxes at once—to watch how `border-box` absorbs padding and borders inside the declared dimensions while `content-box` adds them outside.
- **DevTools-Style Computed Breakdown:** Inspect exact pixel numbers for `margin-left`, `border`, `padding`, `content W × H`, and the full rendered width formula.
- **Live CSS Snippet & Clipboard Copy:** Generates clean CSS for the currently selected box with one-click copy support.
- **Zero Dependencies:** Pure HTML, CSS, and vanilla JavaScript with no build tools or external runtime requests.

---

## How the Box Model Math Works

For any element with horizontal padding $P$ and horizontal border $B$:

- **`box-sizing: content-box` (CSS default):**  
  `Rendered Width = width + 2 × padding + 2 × border`
- **`box-sizing: border-box`:**  
  `Rendered Width = width` (and `Content Width = width - 2 × padding - 2 × border`)

Margins (`margin-left`) sit outside the border box and push the element's position on the page without changing its border-box size.

---

## Project Structure

- [`index.html`](index.html) — Semantic layout for the three-box stage, inspector controls, and box-model diagram
- [`styles.css`](styles.css) — Dark studio theme, grid canvas, layer overlays, and responsive layout
- [`app.js`](app.js) — Interactive state, dimension math (`getBoxMetrics`), live CSS generation, and clipboard copy

---

## Run Locally

No installation or build step is needed:

```bash
git clone https://github.com/AYUSHOPBOLTE001/Box_work.git
cd Box_work
```

Open `index.html` directly in any modern browser, or serve the folder locally:

```bash
python -m http.server 8000
```
