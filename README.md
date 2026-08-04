# Weighted Decision Matrix

An interactive, multi-language web application designed to help users evaluate complex options using a customizable weighted scoring algorithm[cite: 3, 4]. Built primarily as a decision guide for university orientation and academic pathway comparison, the matrix normalizes scores against user-defined weights to deliver a mathematical evaluation of competing choices[cite: 3, 4].

---

## Primary Objective

The core goal of this application is to eliminate subjective bias from critical multi-criteria decisions[cite: 3, 4]:

1. **Custom Criteria & Weight Allocation:** Define criteria (e.g., job demand, cost, location) and assign custom coefficients reflecting personal priority[cite: 3, 4].
2. **Matrix Scoring:** Evaluate each candidate option on a precise $0.00$ to $10.00$ scale across every established criterion[cite: 3, 4].
3. **Automated Weighted Ranking:** Compute exact weighted averages and visually feature the leading choice in real time[cite: 3, 4].

---

## Key Features

- **Mathematical Average Engine:** Uses a weighted sum algorithm scaled by total weights to generate precise two-decimal score outputs[cite: 3, 4].
- **Trilingual Interface (LTR & RTL):** Native multi-language support for English, French, and Arabic—including automatic layout direction switching (`dir="rtl"`)[cite: 3, 4].
- **Dynamic Matrix Table:** Live updates across all candidate rows whenever criteria or scores are modified[cite: 3, 4].
- **Interactive Leaderboard:** Instant sorting by highest score, lowest score, alphabetical order, or custom manual ordering with inline control buttons[cite: 3, 4].
- **Interactive Orientation Guide:** Includes an embedded modal guide featuring practical scenarios (e.g., comparing university options like INSAT, TBS, and FST)[cite: 3, 4].

---

## Mathematical Model

The weighted score for each option is computed using the following formula[cite: 3, 4]:

$$\text{Weighted Score} = \frac{\sum_{i=1}^{n} (\text{Score}_i \times \text{Weight}_i)}{\sum_{i=1}^{n} \text{Weight}_i}$$

*Where:*
- $\text{Score}_i$ is the rating assigned to a specific criterion ($0.00 \le \text{Score}_i \le 10.00$)[cite: 3, 4].
- $\text{Weight}_i$ is the importance weight assigned to that criterion[cite: 3, 4].

---

## Technical Stack

- **HTML5:** Semantic document structure with native RTL attribute switching[cite: 3, 4].
- **Tailwind CSS:** Modern utility-first styling with a dark theme design (`bg-black`, `bg-neutral-900`).
- **JavaScript (ES6+):** Pure client-side logic handling dynamic DOM rendering, language dictionaries, and state management[cite: 4].

---

## Quick Link

- **Live Website:** https://fabulous-gaufre-a203bc.netlify.app

---

## Project Structure

```text
.
├── index.html   # Main UI layout, modal guides, and Tailwind CSS configuration[cite: 3]
└── script.js    # Application state, localization dictionary, dynamic DOM rendering, and math engine[cite: 4]
