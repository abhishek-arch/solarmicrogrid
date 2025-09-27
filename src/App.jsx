import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// -------- Panel Card ----------
function PanelCard({ panel }) {
  const efficiencyNum = (panel.power / panel.maxCapacity) * 100;
  const efficiency = efficiencyNum.toFixed(1);

  const color =
    efficiencyNum >= 85 ? "green" : efficiencyNum >= 70 ? "orange" : "red";

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h3 className="font-bold text-lg">{panel.name}</h3>
      <p>Voltage: {panel.voltage.toFixed(1)} V</p>
      <p>Current: {panel.current.toFixed(1)} A</p>
      <p>Power: {panel.power.toFixed(0)} W</p>
      <p>Generated Energy: {panel.generated.toFixed(2)} kWh</p>
      <p>Light Intensity: {panel.lux.toFixed(0)} lx</p>
      <p className="font-bold" style={{ color }}>
        Efficiency: {efficiency}%
        {efficiencyNum < 70 && " ⚠ Maintenance Required"}
      </p>
    </div>
  );
}

// -------- Battery Card ----------
function BatteryStatus({ battery }) {
  return (
    <div className="p-4 bg-yellow-100 rounded shadow">
      <h3 className="font-bold">Battery Status</h3>
      <p>Voltage: {battery.voltage.toFixed(1)} V</p>
      <p>Current: {battery.current.toFixed(1)} A</p>
      <p>State of Charge: {battery.soc.toFixed(1)}%</p>
      <div className="w-full bg-gray-300 h-4 rounded mt-1">
        <div
          className="bg-green-500 h-4 rounded"
          style={{ width: `${battery.soc}%` }}
        ></div>
      </div>
      <p>Power: {battery.power.toFixed(0)} W</p>
    </div>
  );
}

// -------- Chart ----------
function ConsumptionChart({ data }) {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="load" stroke="#8884d8" />
          <Line type="monotone" dataKey="generation" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// -------- Home Section ----------
function HomeSection() {
  return (
    <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-12 rounded-2xl mb-8 shadow-2xl text-center">
      <h2 className="text-5xl font-bold mb-4 text-indigo-700">
        Solar Microgrid Dashboard
      </h2>
      <p className="text-lg mb-6 text-indigo-600">
        Welcome to the Solar Microgrid Dashboard. Monitor and manage your solar
        energy system efficiently.
      </p>
      <div className="grid md:grid-cols-4 gap-6 justify-center">
        <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
          <h3 className="font-bold text-xl mb-2">Overview</h3>
          <p>Get a summary of your solar system's performance.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
          <h3 className="font-bold text-xl mb-2">Analytics</h3>
          <p>View trends and historical energy data.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
          <h3 className="font-bold text-xl mb-2">Reports</h3>
          <p>Download performance reports and summaries.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
          <h3 className="font-bold text-xl mb-2">Settings</h3>
          <p>Configure your dashboard and notifications.</p>
        </div>
      </div>
    </div>
  );
}

// -------- Main App ----------
export default function App() {
  const [panels, setPanels] = useState([
    {
      name: "Panel 1",
      voltage: 35,
      current: 8,
      power: 280,
      generated: 1.2,
      maxCapacity: 300,
      lux: 800,
    },
    {
      name: "Panel 2",
      voltage: 34,
      current: 7,
      power: 238,
      generated: 1.0,
      maxCapacity: 300,
      lux: 750,
    },
  ]);

  const [battery, setBattery] = useState({
    voltage: 12.5,
    current: 4,
    soc: 60,
    power: 50,
  });

  const [consumption, setConsumption] = useState([
    { time: "10:00", load: 100, generation: 80 },
    { time: "10:05", load: 120, generation: 100 },
  ]);

  // Mock real-time updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPanels((prev) =>
        prev.map((p) => {
          const voltage = 30 + Math.random() * 10;
          const current = 5 + Math.random() * 5;
          const power = voltage * current;
          const generated = +(p.generated + Math.random() * 0.05).toFixed(2);
          const lux = 500 + Math.random() * 500;
          return { ...p, voltage, current, power, generated, lux };
        })
      );

      setBattery((prev) => {
        const soc = Math.max(
          0,
          Math.min(100, prev.soc + (Math.random() * 2 - 1))
        );
        const current = 3 + Math.random() * 4;
        const voltage = 12 + Math.random();
        const power = voltage * current;
        return { ...prev, soc, voltage, current, power };
      });

      setConsumption((prev) => {
        const now = new Date();
        const time = now.toLocaleTimeString().slice(0, 5);
        const load = +(100 + Math.random() * 100).toFixed(0);
        const generation = +(80 + Math.random() * 100).toFixed(0);
        return [...prev.slice(-10), { time, load, generation }];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ✅ New: calculate maintenance count
  const maintenanceCount = panels.filter(
    (p) => (p.power / p.maxCapacity) * 100 < 70
  ).length;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <HomeSection />

      {/* Maintenance Summary */}
      <div className="mb-6 p-4 bg-red-100 rounded shadow">
        <h3 className="text-xl font-bold text-red-700">
          Maintenance Required Panels: {maintenanceCount}
        </h3>
        {maintenanceCount > 0 && (
          <p className="text-red-600">
            Please check the panels highlighted with ⚠ below.
          </p>
        )}
      </div>

      {/* Panels */}
      <h2 className="text-2xl font-bold mb-4">Solar Panels</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {panels.map((panel) => (
          <PanelCard key={panel.name} panel={panel} />
        ))}
      </div>

      {/* Battery */}
      <div className="my-6">
        <BatteryStatus battery={battery} />
      </div>

      {/* Chart */}
      <div className="my-6">
        <h2 className="font-bold text-xl mb-2">
          Load Consumption vs Generation
        </h2>
        <ConsumptionChart data={consumption} />
      </div>
    </div>
  );
}

