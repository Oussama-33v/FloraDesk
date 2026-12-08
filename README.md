# 🌿 FloraDesk — Nursery Inventory & Weather Management

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript_(ES6+)-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Open-Meteo API](https://img.shields.io/badge/API-Open--Meteo-00983A?style=flat)](https://open-meteo.com/)

**FloraDesk** is a 100% Vanilla JavaScript web application designed to modernize and digitize daily nursery operations. Built for nurseries specializing in ornamental, aromatic, and fruit plants, it replaces manual paper tracking with real-time stock management, automated critical stock alerts, business KPIs, and localized weather insights to optimize plant watering schedules.

🔗 **Repository:** [github.com/Oussama-33v/FloraDesk](https://github.com/Oussama-33v/FloraDesk)

---

## 📋 Table of Contents

- [Project Context & Objectives](#-project-context--objectives)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Integration](#-api-integration)
- [Development Sprints](#-development-sprints)
- [Author](#-author)

---

## 🎯 Project Context & Objectives

Traditional paper-based stock management often leads to counting errors, unexpected stockouts, and difficulty anticipating irrigation needs when weather conditions shift. FloraDesk solves these challenges without relying on heavy front-end frameworks by focusing on four core pillars:

1. **Responsive UI & Accessibility:** Mobile-first, adaptive layouts across mobile, tablet, and desktop viewports.
2. **Dynamic DOM & CRUD Logic:** Structured in-memory state management, Regex-validated forms, and real-time KPI calculations.
3. **Asynchronicity & Persistence:** Seamless JSON data loading, public REST API consumption via `async/await`, and `localStorage` persistence.
4. **Agile & Git Workflow:** Clean modular architecture, conventional commits, and structured sprint delivery.

---

## ✨ Key Features

### 📊 Dynamic Dashboard & Business KPIs
Real-time indicators calculated dynamically using JavaScript array methods (`reduce`, `filter`):
- **Total References:** Live count of unique plant species in stock.
- **Total Units:** Cumulative quantity of all plants currently available.
- **Total Financial Value:** Real-time valuation of the entire inventory calculated in Moroccan Dirhams (`DH`).

### 🌦️ Nursery Weather Widget (Open-Meteo API)
- **City Selection:** Search and select from over 100 Moroccan cities (e.g., Youssoufia, Rabat, Casablanca, Marrakech, Agadir, Tangier, Fes).
- **Live Meteorological Data:** Displays real-time temperature (`°C`), wind speed (`mph`), precipitation/humidity, cloud cover, and sunrise/sunset times.
- **Watering Care Tips:** Actionable irrigation advice based on current weather conditions.
- **State Handling:** Clean error handling (`try/catch`) for network failures or invalid queries.

### 🌱 Full Inventory CRUD & Stock Alerts
- **Initial Data Hydration:** Loads starter inventory from a local JSON source (`plants.json`) and persists changes automatically via `localStorage`.
- **Dynamic Stock Badges:** Visual status indicators on every plant card:
  - 🟢 **In Stock:** Healthy stock levels (`> 20` units).
  - 🟡 **Low / Critical Stock:** Visual warning badge when stock runs low.
  - 🔴 **Sold Out:** Immediate alert when quantity reaches `0`.
- **Add & Edit Modals:** Accessible `<dialog>` modal pre-filled during edits, protected by **Regex validation** for plant names, scientific names, categories, exposition, watering needs, unit price, quantity, and image URLs.
- **Safe Deletion:** Confirmation prompts powered by **SweetAlert2** before removing items from inventory.

### 🔍 Real-Time Search, Filter & Multi-Criteria Sort
- **Instant Search:** Filter plants dynamically by common name or scientific name.
- **Category Filtering:** Isolate specific plant types (Aromatic, Indoor, Fruit Trees, Succulents, etc.).
- **Multi-Criteria Sorting:** Sort inventory by Name (`A–Z` / `Z–A`), Price, or Stock Quantity, plus a one-click filter reset.

---

## 🛠️ Tech Stack

- **Markup:** Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<dialog>`)
- **Styling:** Tailwind CSS (via CDN) + Custom CSS backdrop filters
- **Scripting:** Vanilla JavaScript (ES6+ Modules, `fetch`, `async/await`, `localStorage`, Regex)
- **Icons & Alerts:** Bootstrap Icons, Font Awesome, SweetAlert2
- **External APIs:** Open-Meteo Geocoding API & Weather Forecast API (No API key required)

---

## 📂 Project Structure

```text
FloraDesk/
├── assists/                  # Images, icons, and background assets
├── pages/
│   ├── home.html             # Landing page with live Moroccan city weather widget
│   └── dashboard.html        # Main inventory dashboard, KPIs, filters & CRUD modal
├── src/
│   ├── api.js                # API endpoints & async fetch wrapper
│   ├── app.js                # Application initialization & event orchestration
│   ├── localstorage.js       # Read/Write persistence helpers for localStorage
│   ├── main.js               # CRUD logic, KPIs, Regex validation & search/filter/sort
│   └── ui.js                 # Dynamic HTML card templates & DOM rendering helpers
├── plants.json               # Initial seed data for the nursery inventory
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

Because the project uses `fetch()` to load local JSON files (`plants.json`), you should run it through a local development server rather than opening the HTML files directly via `file://`.

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- [VS Code](https://code.visualstudio.com/) with the **Live Server** extension (or Node.js / Python)

### Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Oussama-33v/FloraDesk.git
   cd FloraDesk
   ```

2. **Start a local server:**
   - **Option A (VS Code Live Server):** Right-click `pages/home.html` or `pages/dashboard.html` and select **"Open with Live Server"**.
   - **Option B (Python):**
     ```bash
     python -m http.server 5500
     ```
   - **Option C (Node.js):**
     ```bash
     npx serve .
     ```

3. **Open in your browser:**
   Navigate to `http://localhost:5500/pages/home.html` or `http://localhost:5500/pages/dashboard.html`.

---

## 🌐 API Integration

FloraDesk integrates two free endpoints from **Open-Meteo**:

1. **Geocoding API** (resolves city names to coordinates):
   ```http
   GET https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=fr&countryCode=MA
   ```
2. **Forecast API** (fetches live weather metrics using `latitude` and `longitude`):
   ```http
   GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,wind_speed_10m,precipitation
   ```

---

## 🏃 Development Sprints

- **Sprint 1 — UI/UX & Responsive Design:** Built mobile-first layouts for the weather home view and inventory dashboard using Tailwind CSS utility classes and semantic HTML5.
- **Sprint 2 — DOM Manipulation, CRUD & Validation:** Implemented dynamic card rendering, Regex form validation, SweetAlert2 confirmations, multi-criteria filtering/sorting, and KPI calculations.
- **Sprint 3 — Async APIs & Data Persistence:** Connected Open-Meteo APIs using `async/await` with `try/catch` error handling, loaded seed data from JSON, and synchronized inventory state with `localStorage`.

---

## 👤 Author

**Oussama**
- GitHub: [@Oussama-33v](https://github.com/Oussama-33v)