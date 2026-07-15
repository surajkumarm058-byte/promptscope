import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PromptInput from "@/components/PromptInput";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <PromptInput />
    </main>
  );
}