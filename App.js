import { useEffect, useState } from "react";

export default function App() { const [status, setStatus] = useState({ tension: "Rising", market: "Risk-off", crypto: "Fragile", });

const [changed, setChanged] = useState([ { title: "US–China rhetoric escalated", why: "Language shifted from neutral to confrontational in official statements", impact: "Equities, USD, crypto volatility", }, ]);

const [signals, setSignals] = useState([ { title: "Energy supply risk flagged", sources: 3, confidence: "High", }, ]);

const [marketAlerts, setMarketAlerts] = useState([]); const [xIntelligence, setXIntelligence] = useState([]);

useEffect(() => { if ("serviceWorker" in navigator) { navigator.serviceWorker.register("/sw.js"); }

const fetchMarketData = () => {
  const liveFeed = [
    {
      title: "BTC Funding Rate Spike",
      why: "Funding rate jumped from 0.02% → 0.08%",
      impact: "High leverage stress; short-term volatility likely",
      confidence: "High",
    },
    {
      title: "ETH Open Interest Surge",
      why: "Open interest increased 12% in last 6h",
      impact: "Potential liquidity stress; watch for rapid price movement",
      confidence: "Medium",
    },
  ];
  setMarketAlerts(liveFeed);

  liveFeed.slice(0, 5).forEach((alert) => {
    if (Notification.permission === "granted") {
      new Notification(alert.title, {
        body: `${alert.why} | Impact: ${alert.impact} | Confidence: ${alert.confidence}`,
      });
    }
  });
};

const fetchXIntelligence = () => {
  const xFeed = [
    {
      title: "Elon Musk tweets on AI regulation",
      why: "Shift in tech policy narrative detected",
      impact: "Market and crypto sentiment likely to react",
      confidence: "High",
    },
    {
      title: "Top analyst warns on market overheating",
      why: "Trending thread gaining engagement",
      impact: "Potential short-term risk for equities",
      confidence: "Medium",
    },
  ];
  setXIntelligence(xFeed);

  xFeed.slice(0, 5).forEach((alert) => {
    if (Notification.permission === "granted") {
      new Notification(alert.title, {
        body: `${alert.why} | Impact: ${alert.impact} | Confidence: ${alert.confidence}`,
      });
    }
  });
};

if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

fetchMarketData();
fetchXIntelligence();

const interval = setInterval(() => {
  fetchMarketData();
  fetchXIntelligence();
}, 60000);

return () => clearInterval(interval);

}, []);

return ( <div className="min-h-screen bg-black text-gray-200 p-3 text-sm"> <header className="mb-4 border-b border-gray-700 pb-2"> <div className="flex justify-between"> <span>Global: {status.tension}</span> <span>Market: {status.market}</span> <span>Crypto: {status.crypto}</span> </div> </header>

<section className="mb-4">
    <h2 className="font-bold mb-2">WHAT CHANGED (24H)</h2>
    {changed.map((c, i) => (
      <div key={i} className="mb-2">
        <div className="font-semibold">{c.title}</div>
        <div className="text-gray-400">{c.why}</div>
        <div className="text-gray-500">Impact: {c.impact}</div>
      </div>
    ))}
  </section>

  <section className="mb-4">
    <h2 className="font-bold mb-2">TOP SIGNALS</h2>
    {signals.map((s, i) => (
      <div key={i} className="flex justify-between">
        <span>{s.title}</span>
        <span>{s.confidence}</span>
      </div>
    ))}
  </section>

  <section className="mb-4">
    <h2 className="font-bold mb-2">MARKETS & CRYPTO</h2>
    {marketAlerts.map((m, i) => (
      <div key={i} className="mb-2">
        <div className="font-semibold">{m.title}</div>
        <div className="text-gray-400">{m.why}</div>
        <div className="text-gray-500">Impact: {m.impact} | Confidence: {m.confidence}</div>
      </div>
    ))}
    {marketAlerts.length === 0 && <div className="text-gray-400">Live crypto and market alerts initializing...</div>}
  </section>

  <section className="mb-4">
    <h2 className="font-bold mb-2">X INTELLIGENCE</h2>
    {xIntelligence.map((x, i) => (
      <div key={i} className="mb-2">
        <div className="font-semibold">{x.title}</div>
        <div className="text-gray-400">{x.why}</div>
        <div className="text-gray-500">Impact: {x.impact} | Confidence: {x.confidence}</div>
      </div>
    ))}
    {xIntelligence.length === 0 && <div className="text-gray-400">Live X intelligence initializing...</div>}
  </section>

  <footer className="text-gray-600 text-xs">
    Intelligence Terminal • GEO + MARKETS + X feeds live • Push alerts active
  </footer>
</div>

); }
