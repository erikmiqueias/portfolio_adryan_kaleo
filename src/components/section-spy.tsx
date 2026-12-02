import { motion, useInView } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface SectionSpyProps {
  id: string;
  onEnter: (id: string) => void;
  children: ReactNode;
}

const SectionSpy = ({ id, onEnter, children }: SectionSpyProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (isInView) {
      onEnter(id);
    }
  }, [isInView, id, onEnter]);
  return (
    <motion.div
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.div>
  );
};

export default SectionSpy;
