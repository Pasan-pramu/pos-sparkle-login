import { motion } from "framer-motion";
import { Building2, BarChart3, ShieldCheck } from "lucide-react";

const features = [
  { icon: Building2, label: "Multi-Branch Control", delay: 0.4 },
  { icon: BarChart3, label: "Real-Time Inventory", delay: 0.6 },
  { icon: ShieldCheck, label: "Fraud-Proof Invoicing", delay: 0.8 },
];

const LeftPanel = () => {
  return (
    <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-10 overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern" />
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Logo & tagline */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold tracking-tight">
          <span className="text-foreground">POS</span>
          <span className="text-accent">System</span>
          <span className="text-muted-foreground text-2xl">.lk</span>
        </h1>
        <p className="mt-3 text-lg text-muted-foreground font-light">
          Smart POS for Modern Retail
        </p>
      </motion.div>

      {/* Feature cards */}
      <div className="relative z-10 flex flex-col gap-4 my-auto">
        {features.map(({ icon: Icon, label, delay }) => (
          <motion.div
            key={label}
            className="glass-feature rounded-xl px-5 py-4 flex items-center gap-4 max-w-xs"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay }}
            style={{ animation: `float 4s ease-in-out ${delay}s infinite` }}
          >
            <Icon className="w-6 h-6 text-accent shrink-0" />
            <span className="text-foreground font-medium text-sm">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Powered by */}
      <motion.p
        className="relative z-10 text-xs text-muted-foreground/60 tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        Powered by <span className="font-semibold text-muted-foreground/80">Applantics</span>
      </motion.p>
    </div>
  );
};

export default LeftPanel;
