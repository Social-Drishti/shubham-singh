import { useState, FormEvent } from "react";
import { Send, ShieldCheck } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setDone(true);
  };

  return (
    <div className="max-w-md">
      <h4 className="text-sm font-sans font-bold text-white mb-1">Weekly threat alerts</h4>
      <p className="text-xs text-[#777] mb-4 font-sans">Get real-time scam warnings and safety tips direct to your inbox.</p>
      {done ? (
        <div className="flex items-center gap-2 text-xs text-accent">
          <ShieldCheck className="w-4 h-4" />
          <span>You're in. Check your inbox for a confirmation.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-black border border-white/10 px-3 py-2.5 text-xs text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 transition-colors rounded-md"
          />
          <button
            type="submit"
            disabled={!email.trim() || !email.includes("@")}
            className="px-4 py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer rounded-md"
          >
            <Send className="w-3 h-3" />
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
