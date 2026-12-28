import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, Phone, GraduationCap, Building2, BookOpen, AlertCircle, ArrowLeft, Rocket, MailCheck } from "lucide-react";

export function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    college: "",
    year: "",
    branch: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await register(form.email, form.password, form.name, form.phone, form.college, form.year, form.branch);
      setRegistered(true);
    } catch (err: any) {
      const msg = err?.message?.toLowerCase() || "";
      if (msg.includes("already registered") || msg.includes("already been registered") || msg.includes("duplicate key") || msg.includes("profiles_pkey")) {
        setError("An account with this email already exists. Please login instead.");
      } else if (msg.includes("foreign key") || msg.includes("profiles_id_fkey")) {
        setError("This email was previously registered. Please try with a different email or contact the organizers.");
      } else if (msg.includes("password")) {
        setError("Password is too weak. Use at least 6 characters.");
      } else if (msg.includes("rate limit") || msg.includes("after 3 seconds")) {
        setError("Please wait a few seconds before trying again.");
      } else {
        console.error("Registration error:", err);
        setError(err?.message || "Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full pl-10 pr-4 py-2.5 bg-white/[0.06] border border-blue-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/60 transition-colors";
  const selectClass = `${inputClass} appearance-none [&>option]:bg-gray-900 [&>option]:text-white`;

  const [rocketPhase, setRocketPhase] = useState<"launch" | "done" | null>(null);

  useEffect(() => {
    if (registered && rocketPhase === null) {
      setRocketPhase("launch");
      setTimeout(() => setRocketPhase("done"), 2000);
    }
  }, [registered]);

  if (registered) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_60%)]" />

        {rocketPhase === "launch" && (
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="relative animate-rocket-launch">
              <Rocket size={64} className="text-orange-400 rotate-[-45deg]" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-16 bg-gradient-to-t from-transparent via-orange-500/60 to-yellow-400/80 rounded-full blur-md animate-pulse" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-1">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    position: "absolute",
                    left: `${10 + Math.random() * 80}%`,
                    bottom: `${Math.random() * 40}%`,
                    opacity: Math.random(),
                  }}
                />
              ))}
            </div>
            <style>{`
              @keyframes rocket-launch {
                0% { transform: translateY(0) scale(1); opacity: 1; }
                50% { transform: translateY(-200px) scale(1.2); opacity: 1; }
                100% { transform: translateY(-600px) scale(0.5); opacity: 0; }
              }
              .animate-rocket-launch { animation: rocket-launch 2s ease-in forwards; }
            `}</style>
          </div>
        )}

        {rocketPhase === "done" && (
          <div className="w-full max-w-md relative z-10 text-center animate-fade-in">
            <div className="bg-white/[0.04] backdrop-blur-md border border-blue-500/20 rounded-2xl p-8 md:p-10">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <MailCheck size={32} className="text-blue-400" />
              </div>
              <h2 className="text-2xl font-orbitron font-bold text-white mb-3">Verify Your Email</h2>
              <p className="text-gray-400 text-sm mb-2">
                Welcome to <span className="text-blue-400 font-semibold">Abhiyantrix 2027!</span>
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
                <p className="text-yellow-300 text-sm font-medium mb-1">Before you can login:</p>
                <p className="text-gray-300 text-sm">
                  A verification email has been sent to <span className="text-white font-semibold">{form.email}</span>.
                  Open the email and click the verification link.
                </p>
              </div>
              <div className="space-y-3">
                <Link
                  to="/login"
                  className="block w-full py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-lg transition-all text-center"
                >
                  Go to Login
                </Link>
                <Link
                  to="/"
                  className="block w-full py-2.5 border border-blue-500/30 hover:border-blue-400/60 text-gray-300 hover:text-white rounded-lg transition-all text-center text-sm"
                >
                  Back to Home
                </Link>
              </div>
            </div>
            <style>{`
              @keyframes fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
              .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
            `}</style>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_60%)]" />

      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm mb-6">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="text-center mb-8">
          <Link to="/">
            <img src="/images/abhiyantrix2027.png" alt="Abhiyantrix 2027" className="h-16 mx-auto mb-4" style={{ filter: "drop-shadow(0 0 20px rgba(96,165,250,0.3))" }} />
          </Link>
          <h1 className="text-2xl font-orbitron font-bold text-white">Create Account</h1>
          <p className="text-gray-400 text-sm mt-1">Join Abhiyantrix 2027</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/[0.04] backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 md:p-8 space-y-4">
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} required className={inputClass} placeholder="Your full name" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required className={inputClass} placeholder="you@example.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} required className={inputClass} placeholder="10-digit phone number" pattern="[0-9]{10}" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">College / Institution</label>
            <div className="relative">
              <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" value={form.college} onChange={(e) => update("college", e.target.value)} required className={inputClass} placeholder="Your college name" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Year</label>
              <div className="relative">
                <GraduationCap size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <select value={form.year} onChange={(e) => update("year", e.target.value)} required className={selectClass}>
                  <option value="" disabled>Select</option>
                  <option value="1st">1st Year</option>
                  <option value="2nd">2nd Year</option>
                  <option value="3rd">3rd Year</option>
                  <option value="4th">4th Year</option>
                  <option value="5th">5th Year</option>
                  <option value="PG">PG</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Branch</label>
              <div className="relative">
                <BookOpen size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" value={form.branch} onChange={(e) => update("branch", e.target.value)} required className={inputClass} placeholder="CSE, ME..." />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required minLength={6} className={inputClass} placeholder="Min 6 characters" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Confirm Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} required minLength={6} className={inputClass} placeholder="Re-enter password" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UserPlus size={18} />
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
