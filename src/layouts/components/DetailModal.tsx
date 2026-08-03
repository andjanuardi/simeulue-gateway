import { AnimatePresence } from "motion/react";
import { useAppStore } from "../../core/stores/useAppStore";
import ModalShell from "./ModalShell";

export default function DetailModal() {
  const modal = useAppStore((s) => s.modal);
  const closeModal = useAppStore((s) => s.closeModal);

  return (
    <AnimatePresence>
      {modal.kind === "detail" && (
        <ModalShell id="detail-modal" title={modal.title} onClose={closeModal}>
          {modal.content}
        </ModalShell>
      )}
    </AnimatePresence>
  );
}
