import Contact from "@/src/components/sections/Contact";
import {motion} from "motion/react";

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Contact />
    </motion.div>
  );
}
