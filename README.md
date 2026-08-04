# Weighted Decision Matrix

An interactive, multi-language web application designed to help users evaluate complex options using a customizable weighted scoring algorithm. 

While originally built as an objective orientation guide to help new **Baccalaureate diploma holders** navigate university choices and academic pathways through statistical scoring, the system is fully adaptable for **any multi-criteria decision-making scenario**—from career moves to product evaluations.

---

## Quick Link

- **Live Website:** [https://fabulous-gaufre-a203bc.netlify.app](https://fabulous-gaufre-a203bc.netlify.app)

---

## Primary Objective

The core goal of this platform is to eliminate subjective bias and emotional guesswork from critical choices:

1. **Baccalaureate University Orientation:** Empowers high school graduates to scientifically weigh prospective faculties, engineering tracks, and institutes against job market demand, location, and campus life.
2. **Universal Decision Tool:** Flexible architecture allowing any user to compare custom alternatives across personalized criteria and weightings.
3. **Structured Matrix Scoring:** Evaluates candidate options on a precise $0.00$ to $10.00$ scale across every established criterion.
4. **Automated Weighted Ranking:** Computes exact weighted averages and visually highlights the top-ranking choice in real time.

---

## Key Features

- **Mathematical Average Engine:** Uses a weighted sum algorithm scaled by total weights to generate precise two-decimal score outputs.
- **Trilingual Interface (LTR & RTL):** Native multi-language support for English, French, and Arabic—including automatic layout direction switching (`dir="rtl"`).
- **Dynamic Matrix Table:** Live updates across all candidate rows whenever criteria or scores are modified.
- **Interactive Leaderboard:** Instant sorting by highest score, lowest score, alphabetical order, or custom manual ordering with inline control buttons.
- **Interactive Orientation Guide:** Includes an embedded modal guide featuring practical scenarios for Baccalaureate students (e.g., comparing university options like INSAT, TBS, and FST).

---

## Mathematical Model

The weighted score for each option is computed using the following formula:

$$\text{Weighted Score} = \frac{\sum_{i=1}^{n} (\text{Score}_i \times \text{Weight}_i)}{\sum_{i=1}^{n} \text{Weight}_i}$$

*Where:*
- $\text{Score}_i$ is the rating assigned to a specific criterion ($0.00 \le \text{Score}_i \le 10.00$).
- $\text{Weight}_i$ is the importance weight assigned to that criterion.

---

## Technical Stack

- **HTML5:** Semantic document structure with native RTL attribute switching.
- **Tailwind CSS:** Modern utility-first styling with a dark theme design (`bg-black`, `bg-neutral-900`).
- **JavaScript (ES6+):** Pure client-side logic handling dynamic DOM rendering, language dictionaries, and state management.

---

## Project Structure

```text
.
├── index.html   # Main UI layout, modal guides, and Tailwind CSS configuration
└── script.js    # Application state, localization dictionary, dynamic DOM rendering, and math engine
