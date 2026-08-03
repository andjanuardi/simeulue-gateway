import { motion } from "motion/react";

interface Props {
  id: string;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  tripStyle?: boolean;
}

export default function ModalShell({
  id,
  title,
  onClose,
  children,
  tripStyle,
}: Props) {
  if (tripStyle) {
    return (
      <motion.div
        id={id}
        className="open"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25 }}
      >
        <div className="trip-header">
          <button className="trip-close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
          <h2>{title}</h2>
        </div>
        <div className="trip-body">{children}</div>
      </motion.div>
    );
  }
  return (
    <motion.div
      id={id}
      className="open"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.25 }}
    >
      <div className="dm-header">
        <button className="dm-close" onClick={onClose}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2>{title}</h2>
      </div>
      <div className="dm-body">{children}</div>
    </motion.div>
  );
}
