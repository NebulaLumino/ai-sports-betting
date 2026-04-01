"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "sport":"NFL Football",
          "market":"Spread Betting",
          "stake":"",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "orange";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "sport": state["sport"],
        "market": state["market"],
        "stake": state["stake"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Sports Betting Odds Analyzer
        </h1>
        <p className="text-gray-400 text-sm">Data-driven betting analysis and model training for sports betting</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Sport / League</label>
            <select
              value={state["sport"]}
              onChange={e => setState(s => ({...s, "sport": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            >
<option>NFL Football</option><option>NBA Basketball</option><option>MLB Baseball</option><option>NHL Hockey</option><option>Soccer (MLS/EPL)</option><option>College Football</option><option>College Basketball</option><option>UFC/MMA</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Betting Market</label>
            <select
              value={state["market"]}
              onChange={e => setState(s => ({...s, "market": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            >
<option>Spread Betting</option><option>Moneyline</option><option>Over/Under</option><option>Parlays</option><option>Player Props</option><option>Futures</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Bankroll ($)</label>
            <input type="number"
              value={state["stake"]}
              onChange={e => setState(s => ({...s, "stake": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
