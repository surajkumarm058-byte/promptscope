"use client";

import { useState } from "react";
import AnalysisResult from "./AnalysisResult";

export default function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyzePrompt() {
    if (!prompt) return;

    setLoading(true);

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
      }),
    });

    const data = await response.json();

    setResult(data);
    setLoading(false);
  }

  return (
    <section className="max-w-4xl mx-auto mt-10 px-6">

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Paste your prompt here..."
        className="w-full h-56 rounded-xl bg-slate-900 border border-slate-700 p-5 text-white resize-none outline-none"
      />

      <p className="text-sm text-gray-400 mt-2">
        Characters: {prompt.length}
      </p>

      <button
        onClick={analyzePrompt}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 rounded-xl py-4 font-semibold"
      >
        {loading ? "Analyzing..." : "Analyze Prompt"}
      </button>


    <AnalysisResult result={result} />

    </section>
  );
}