export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-500">
        PromptScope
      </h1>

      {/* Buttons */}
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition">
          GitHub
        </button>

        <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition">
          Sign In
        </button>
      </div>
    </nav>
  );
}