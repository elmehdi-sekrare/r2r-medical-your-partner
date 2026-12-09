import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/Brand";

/**
 * Full-screen branded splash shown during route transitions.
 * Appears after a short delay so instant nav doesn't flash.
 */
export function RouteLoadingSplash() {
  const status = useRouterState({ select: (s) => s.status });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (status !== "pending") {
      setVisible(false);
      return;
    }
    const id = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(id);
  }, [status]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-surface"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-card px-6 py-4 shadow-elevated"
            >
              <BrandLockup />
            </motion.div>
            <div className="relative h-1 w-44 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40"
                animate={{ x: ["-100%", "300%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}