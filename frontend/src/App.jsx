// App.jsx
import React from 'react';
import Dashboard from './Dashboard';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📊 Insurity Driver Dashboard</h1>
      <Dashboard />
    </div>
  );
};

export default App;
