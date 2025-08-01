# 🚘 Telematics-Based Auto Insurance Dashboard

A real-time dashboard for visualizing and analyzing driver behavior and dynamically adjusting insurance premiums. Built using **Python, Flask, MongoDB, React.js, and TailwindCSS**, this project simulates telematics data and integrates advanced features such as weather-based risk insights, gamification, and usage-based insurance models like **PAYD** and **PHYD**.

---

## ✅ Features Implemented

### 📊 Data Simulation & Machine Learning Logic
- Simulated 300+ rows of real-time driving data using Python and NumPy:
  - Speed, acceleration, GPS coordinates, timestamp, and braking events.
  - Derived values: rate of speed change, smoothed risk (moving average), and distance (via geopy).
- Generated risk scores using Gaussian noise and computed:
  - `Premium` based on smoothed risk.
  - `PAYD_Premium` based on cumulative distance driven (Usage-Based Insurance).
- Calculated dynamic gamification metrics:
  - Badges: Safe, Moderate, Risky Driver.
  - Feedback: Over-speeding, hard braking detection.
  - Rewards for 5 safe trips in a row.

---

### 🧠 Backend (Flask + MongoDB)
- Built a Flask REST API with endpoints:
  - `/`: Status check.
  - `/next`: Streams next simulated row every 3 seconds.
- MongoDB Atlas used to persist each streamed data row.
- Integrated **OpenWeatherMap API** for contextual weather-based risk.
- CORS enabled for secure frontend-backend communication.

---

### 🧭 UBI Models Integrated
- ✅ **PAYD (Pay-As-You-Drive)**:
  - Premium increases with cumulative kilometers traveled.
- ✅ **PHYD (Pay-How-You-Drive)**:
  - Premium and badges based on driving quality (speed, braking, risk score).

---

### 🖥 Frontend (React + TailwindCSS)
- Built a fully responsive dashboard with:
  - Live statistics for timestamp, speed, risk, acceleration, braking, weather.
  - Dynamic badges and alerts based on driving behavior.
  - 🎁 Rewards for good driving streaks.
  - 🟢 Feedback messages (hard brake or over-speed alerts).
- Used `recharts` for professional-looking dual Y-axis graphs:
  - Left Y-Axis: Risk, Speed.
  - Right Y-Axis: Premium, Cumulative Distance.
- Uses Axios to poll backend every 3 seconds and visualize live driving trends.

---

## 📦 Tech Stack

| Layer       | Tools Used                                       |
|-------------|--------------------------------------------------|
| Simulation  | Python, Pandas, NumPy, Geopy                     |
| Backend     | Flask, MongoDB Atlas, OpenWeatherMap API        |
| Frontend    | React.js, TailwindCSS, Axios, Recharts          |
| DevOps      | Flask-CORS, VSCode, Google Colab (optional)     |

---

## 📂 Project Structure

```
/project-root
│
├── backend/
│   └── app.py               # Flask backend logic + MongoDB + weather
│   └── driver_risk_report.csv # Simulated driving data
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── Dashboard.jsx   # Main visual component
│       └── index.js
│
├── README.md
```

---

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
pip install flask pymongo flask-cors pandas geopy requests
python app.py
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. MongoDB Atlas

- Create a free cluster on https://cloud.mongodb.com
- Replace your URI in `app.py` with your connection string.

### 4. OpenWeatherMap

- Create free account at: https://openweathermap.org
- Replace the `WEATHER_API_KEY` in `app.py`.

### 5. Links

- http://127.0.0.1:5000/next

---

## 🌟 Future Scope

- Google Maps integration for route visualization.
- Driver history & session report generation.
- OTP login / user-based risk profiles.
- Real-time smart city traffic integration (via APIs).
- Claim recommendations based on past events.

---

## 🙌 Acknowledgements

- OpenWeatherMap API for weather data.
- Recharts for dynamic frontend visualizations.
- MongoDB Atlas for fast and scalable cloud storage.

---

## 📧 Contact

Built with ❤️ by [Oindrila Singha](mailto:oindrila110304@kgpian.iitkgp.ac.in)  
# insurity
