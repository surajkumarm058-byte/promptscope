export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-24">

      <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full mb-6">
        🚀 AI Powered Prompt Analyzer
      </span>

      <h1 className="text-6xl font-extrabold leading-tight max-w-5xl">
        Debug Your AI Prompts
        <br />
        Like a Pro
      </h1>

      <p className="text-gray-400 text-xl max-w-3xl mt-8">
        Analyze prompts, detect mistakes, improve clarity,
        and receive an AI-generated quality score instantly.
      </p>

      <button className="mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold transition">
        Start Analyzing →
      </button>

    </section>
  );
}