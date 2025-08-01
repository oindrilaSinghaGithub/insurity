from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import pandas as pd
import time
import requests
from geopy.distance import geodesic

app = Flask(__name__)
CORS(app)  # ✅ Allow cross-origin requests for frontend

# ✅ Load and clean CSV data
df = pd.read_csv("driver_risk_report.csv")
df['Premium'] = df['Premium'].fillna(5000)
df['SmoothedRisk'] = df['SmoothedRisk'].fillna(df['SmoothedRisk'].mean())

# ✅ Calculate distance between GPS points and cumulative distance
distances = [0]
for i in range(1, len(df)):
    coord1 = (df.loc[i - 1, "Latitude"], df.loc[i - 1, "Longitude"])
    coord2 = (df.loc[i, "Latitude"], df.loc[i, "Longitude"])
    dist = geodesic(coord1, coord2).km
    distances.append(dist)

df["Distance"] = distances
df["CumulativeDistance"] = df["Distance"].cumsum()
df["PAYD_Premium"] = 5000 + (df["CumulativeDistance"] * 1.5)  # PAYD premium based on usage

index = 0
safe_streak = 0  # ✅ Track safe driving streaks

# ✅ MongoDB Atlas connection
mongo_uri = "mongodb+srv://oindrila110304:9QZoE1RhjWBgL3lN@cluster0.5bf0drv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
client = MongoClient(mongo_uri)
db = client["insurity"]
collection = db["driver_data"]

# ✅ OpenWeatherMap API Setup
WEATHER_API_KEY = "2cc2795fc1889a07bd9c8dc000bea8f4"  # ✅ Replace with your valid key
WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"

@app.route('/')
def home():
    return "✅ Flask API is running and connected to MongoDB!"

@app.route('/next', methods=['GET'])
def stream_data():
    global index, safe_streak
    if index >= len(df):
        return jsonify({"message": "All data streamed"}), 404

    # Extract one row
    row = df.iloc[index]
    index += 1

    # Extract values
    smoothed_risk = float(row['SmoothedRisk'])
    premium = float(row['Premium'])
    payd_premium = float(row['PAYD_Premium'])
    lat = float(row['Latitude'])
    lon = float(row['Longitude'])
    speed = float(row['Speed'])
    acc = float(row['Acceleration'])
    braking_event = int(row['BrakingEvent'])

    # 🎖️ Badge logic
    if smoothed_risk >= 70:
        badge = "Safe Driver 🟢"
        safe_streak += 1
    elif smoothed_risk >= 50:
        badge = "Moderate Driver 🟡"
        safe_streak = 0
    else:
        badge = "Risky Driver 🔴"
        safe_streak = 0

    # 🚦 Real-time feedback
    feedback = []
    if acc < -5:
        feedback.append("⚠️ Hard braking detected!")
    if speed > 100:
        feedback.append("⚠️ Over-speeding!")

    # ☁️ Fetch real-time weather
    weather_info = {}
    try:
        params = {"lat": lat, "lon": lon, "appid": WEATHER_API_KEY, "units": "metric"}
        response = requests.get(WEATHER_API_URL, params=params)
        if response.status_code == 200:
            weather_data = response.json()
            weather_info = {
                "temp": weather_data["main"]["temp"],
                "desc": weather_data["weather"][0]["description"]
            }
        else:
            weather_info = {"error": "Failed to fetch weather"}
    except Exception as e:
        weather_info = {"error": str(e)}

    # 🎁 Gamification reward logic
    reward = None
    if safe_streak and safe_streak % 5 == 0:
        reward = f"🎉 Congrats! {safe_streak} safe drives in a row!"

    # 🧾 Format JSON data
    data = {
        "timestamp": int(row['Timestamp']),
        "risk_score": float(row['RiskScore']),
        "smoothed_risk": smoothed_risk,
        "premium": premium,
        "payd_premium": payd_premium,
        "badge": badge,
        "latitude": lat,
        "longitude": lon,
        "speed": speed,
        "acceleration": acc,
        "braking_event": braking_event,
        "rate_of_speed_change": float(row['RateOfSpeedChange']),
        "weather": weather_info,
        "feedback": feedback,
        "reward": reward,
        "distance": float(row['Distance']),
        "cumulative_distance": float(row['CumulativeDistance']),
        "time": time.time()
    }

    # ✅ Store in MongoDB
    result = collection.insert_one(data)
    data["_id"] = str(result.inserted_id)

    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
