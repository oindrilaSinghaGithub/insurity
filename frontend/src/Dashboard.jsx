import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get('http://127.0.0.1:5000/next')
        .then(res => {
          const d = res.data;
          setLatest(d);
          setData(prev => [...prev, {
            timestamp: d.timestamp,
            risk_score: d.risk_score,
            smoothed_risk: d.smoothed_risk,
            premium: d.premium,
            payd_premium: d.payd_premium,
            speed: d.speed,
            cumulative_distance: d.cumulative_distance
          }]);
        })
        .catch(() => console.log('No more data or server error.'));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto font-sans bg-gradient-to-br from-blue-50 to-white min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-blue-900 text-center">🚘 Telematics Insurance Dashboard</h1>

      {latest && (
        <div className="bg-white p-6 shadow-xl rounded-lg mb-8 border border-blue-100">
          <div className="grid md:grid-cols-2 gap-4 text-gray-700">
            <div><strong>📅 Timestamp:</strong> {latest.timestamp}</div>
            <div><strong>⚠️ Risk Score:</strong> {latest.risk_score.toFixed(2)}</div>
            <div><strong>📉 Smoothed Risk:</strong> {latest.smoothed_risk.toFixed(2)}</div>
            <div><strong>💰 Premium:</strong> ₹{latest.premium.toFixed(2)}</div>
            <div><strong>🧾 PAYD Premium:</strong> ₹{latest.payd_premium.toFixed(2)}</div>
            <div><strong>🚗 Speed:</strong> {latest.speed} km/h</div>
            <div><strong>📍 Distance (Cumulative):</strong> {latest.cumulative_distance.toFixed(2)} km</div>
            <div><strong>📈 Acceleration:</strong> {latest.acceleration} m/s²</div>
            <div><strong>🛑 Braking Event:</strong> {latest.braking_event === 1 ? 'Yes' : 'No'}</div>
            <div><strong>🏅 Badge:</strong> {latest.badge}</div>
            {latest.weather && latest.weather.temp && (
              <div><strong>🌤 Weather:</strong> {latest.weather.temp}°C, {latest.weather.desc}</div>
            )}
          </div>

          {latest.feedback.length > 0 && (
            <div className="mt-4 p-3 bg-red-100 rounded text-red-700">
              <strong>⚠️ Real-Time Feedback:</strong>
              <ul className="list-disc ml-6">
                {latest.feedback.map((f, idx) => <li key={idx}>{f}</li>)}
              </ul>
            </div>
          )}

          {latest.reward && (
            <div className="mt-4 p-3 bg-green-100 rounded text-green-700 font-semibold">
              🎁 {latest.reward}
            </div>
          )}
        </div>
      )}

      <div className="bg-white p-6 shadow-lg rounded border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-blue-800">📊 Driving Metrics Trend</h2>
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis yAxisId="left" domain={[0, 100]} label={{ value: "Risk / Speed", angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" domain={[4000, 12000]} label={{ value: "₹ Premium / Distance", angle: -90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="risk_score" stroke="#ef4444" name="Risk Score" />
            <Line yAxisId="left" type="monotone" dataKey="smoothed_risk" stroke="#eab308" name="Smoothed Risk" />
            <Line yAxisId="left" type="monotone" dataKey="speed" stroke="#3b82f6" name="Speed" />
            <Line yAxisId="right" type="monotone" dataKey="premium" stroke="#10b981" name="Premium ₹" />
            <Line yAxisId="right" type="monotone" dataKey="payd_premium" stroke="#6366f1" name="PAYD ₹" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
