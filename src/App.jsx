import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function AnalyticsDashboard() {
  const [stats, setStats] = useState({
    totalMessages: 0,
    uniqueUsers: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await axios.get("https://aiagent-chatgpt.onrender.com/api/analytics/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error loading analytics:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000); // auto-refresh every 5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="analytics-container">
      <h2 className="analytics-title">📊 AI Agent Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Messages</h3>
          <p>{stats.totalMessages}</p>
        </div>

        <div className="stat-card">
          <h3>Unique Users</h3>
          <p>{stats.uniqueUsers}</p>
        </div>
      </div>

      <div className="live-msg">
        Live data auto-updates every 5 seconds 🔄
      </div>
    </div>
  );
}
