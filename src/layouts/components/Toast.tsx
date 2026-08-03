import { AnimatePresence, motion } from "motion/react";
import { useToast } from "../../core/stores/useToast";

export default function Toast() {
  const message = useToast((s) => s.message);
  const toastId = useToast((s) => s.toastId);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={toastId}
          id="toast"
          className="glass"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
