import Skills from "@/src/components/sections/Skills";
import {motion} from "motion/react";

export default function SkillsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Skills />
    </motion.div>
  );
}
