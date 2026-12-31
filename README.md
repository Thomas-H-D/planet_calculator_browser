# Cosmic Distance Calculator 🚀

An interactive, pure vanilla HTML/CSS/JS web app that calculates absolute planetary distances in **Astronomical Units (AU)**, converts them into **light-time travel**, compares them to Pluto's orbit, and translates the trip into real-world travel speeds—all floating over a gently drifting, dual-layer parallax starfield.

## ✨ Features

* **Two Calculation Modes:**
  * **Single Selection:** Check the distance of a single planet or the combined sum of a planetary group.
  * **Origin-to-Destination:** Calculate the absolute distance *between* any two planets or groups.
* **Dynamic Readouts:** Automatically formats labels (e.g., *Distance from Earth to Mars*) and converts AU into crisp minutes and seconds of light travel (`Xm Ys`).
* **Travel Mode Dropdown & Live Auto-Update:** Switch between four fun travel speeds—**Road Trip (100 km/h)**, **Casual Stroll (5 km/h)**, **Passenger Jet (900 km/h)**, and **Voyager Probe (~61,000 km/h)**—and watch the travel-time estimate update instantly whenever a result is on screen.
* **Pluto Orbit Scale Bar:** A smooth animated progress bar showing how huge (or tiny!) the result is relative to Pluto (39.48 AU)—even celebrating when a group sum blasts past Pluto.
* **Zero-Dependency Parallax Starfield:** Two layered CSS starfields drifting and twinkling at different speeds for deep-space depth. No images, no frameworks, no build step!

## 🛠️ Tech Stack

* **HTML5** — Semantic structure
* **CSS3** — Custom properties (`:root`), flexbox layout, smooth transitions, and dual-layer `@keyframes` parallax starfield
* **Vanilla JavaScript** — DOM manipulation, Ruby-inspired data structures (`PLANETS`, `GROUPINGS`, `TRAVEL_SPEEDS`), light-time formatting, and live `change` event listeners

## 🚀 How to Run It

Since there are no dependencies or build tools, running it is instant:

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. Pick an origin, optionally pick a destination, choose a **Travel Mode**, and hit **Launch Calculation**!

## 📂 Project Structure

```text
planet_calculator_browser/
├── index.html   # App layout and semantic markup
├── style.css    # Deep-space theme, glowing card, and parallax starfield
├── app.js       # Planet/group data, travel speed logic, and DOM updates
└── README.md    # You are here!
```

## 🌱 Why I Built This
A fun personal project for practicing clean vanilla JavaScript, porting Ruby data concepts to the browser and building a consistent GitHub commit habit.

**To infinity and beyond!** 🌌
