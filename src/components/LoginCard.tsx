import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, LogIn } from "lucide-react";

type Role = "Admin" | "Manager" | "Cashier" | "Accountant";

const roleColors: Record<Role, string> = {
  Admin: "from-purple-500/20 to-purple-700/20 border-purple-500/50 text-purple-300",
  Manager: "from-blue-500/20 to-blue-700/20 border-blue-500/50 text-blue-300",
  Cashier: "from-orange-500/20 to-orange-700/20 border-orange-500/50 text-orange-300",
  Accountant: "from-emerald-500/20 to-emerald-700/20 border-emerald-500/50 text-emerald-300",
};

const demoUsers: Record<string, Role> = {
  "admin@possystem.lk": "Admin",
  "manager@possystem.lk": "Manager",
  "cashier@possystem.lk": "Cashier",
  "accountant@possystem.lk": "Accountant",
};

const LoginCard = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRole(null);
    setTimeout(() => {
      const matched = demoUsers[email.toLowerCase()] || "Cashier";
      setRole(matched);
      setLoading(false);
      setTimeout(() => navigate("/dashboard"), 800);
    }, 1200);
  };

  return (
    <motion.div
      className="w-full lg:w-[45%] flex items-center justify-center p-6 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 px-5 py-3 bg-card/80 backdrop-blur-lg border-b border-border/40">
        <span className="text-lg font-bold">
          <span className="text-foreground">POS</span>
          <span className="text-accent">System</span>
          <span className="text-muted-foreground text-sm">.lk</span>
        </span>
      </div>

      <motion.div
        className="w-full max-w-md glass-card glow-border rounded-2xl p-8 sm:p-10 mt-14 lg:mt-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to your POSSystem.lk account
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/50 outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/50 outline-none focus:ring-2 focus:ring-accent/50 transition-all pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <button
                type="button"
                role="switch"
                aria-checked={remember}
                onClick={() => setRemember(!remember)}
                className={`w-9 h-5 rounded-full transition-colors relative ${
                  remember ? "bg-accent" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-foreground transition-transform ${
                    remember ? "translate-x-4" : ""
                  }`}
                />
              </button>
              <span className="text-xs text-muted-foreground">Remember me</span>
            </label>
            <a href="#" className="text-xs text-muted-foreground hover:text-accent transition-colors">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 glow-btn transition-all duration-300 disabled:opacity-60"
          >
            {loading ? (
              <motion.div
                className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              />
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Role badge */}
        <AnimatePresence>
          {role && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-5 mx-auto w-fit px-5 py-2 rounded-full bg-gradient-to-r border text-sm font-medium ${roleColors[role]}`}
            >
              Logged in as {role}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile powered by */}
        <p className="lg:hidden mt-8 text-center text-xs text-muted-foreground/50">
          Powered by <span className="font-semibold text-muted-foreground/70">Applantics</span>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default LoginCard;
