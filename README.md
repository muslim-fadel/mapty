# 🗺️ Mapty

> A workout tracking web app — click anywhere on the map to log a **running** or **cycling** session. All workouts are saved locally and persist across sessions.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet.js-199900?style=flat&logo=leaflet&logoColor=white)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📍 Map Pinning | Click anywhere on the map to log a workout |
| 🏃‍♂️ Running | Log distance, duration & cadence — auto-calculates pace |
| 🚴‍♀️ Cycling | Log distance, duration & elevation — auto-calculates speed |
| 💾 localStorage | Workouts persist after page reload |
| 🗂️ Sort Workouts | Sort workout list by distance |
| 🗺️ Show All | Fit map view to show all logged workouts |
| 📏 Route Line | Draws a line from your location to each workout |
| 🔄 Reset | Clear all workouts and start fresh |

---

## 🚀 Run Locally

```bash
git clone https://github.com/muslim-fadel/mapty.git
cd mapty
# Open index.html in your browser
```

> ⚠️ The app requires location permission to center the map on your position.

---

## 🖥️ How to Use

1. **Allow location** when the browser asks
2. **Click on the map** where your workout took place
3. **Fill in the form** — choose Running or Cycling, enter details
4. **Press Enter** to save — a marker appears on the map
5. **Click a workout** in the list to fly to it on the map
6. Use **Sort**, **Show All**, or **Reset** from the sidebar

---

## 🏛️ Architecture

![Architecture](assets/Mapty-architecture-final.png)

## 🔄 App Flowchart

![Flowchart](assets/Mapty-flowchart.png)

---

## 🛠️ Tech Stack

- **[Leaflet.js](https://leafletjs.com/)** — interactive map rendering
- **[OpenStreetMap](https://www.openstreetmap.org/)** — map tile provider
- **Vanilla JavaScript (ES6+)** — OOP with classes, Geolocation API, localStorage
- **HTML5 / CSS3** — layout and styling

---

## 📁 Project Structure

```
mapty/
├── index.html     ← App layout
├── script.js      ← App logic (OOP — Workout, Running, Cycling, App classes)
├── style.css      ← Styling
├── logo.png       ← Custom map marker icon
├── icon.png       ← App icon
└── assets/
    ├── Mapty-architecture-final.png
    └── Mapty-flowchart.png
```

---

*Developed by Muslim Fadel Ruhma*
