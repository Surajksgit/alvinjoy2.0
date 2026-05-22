import Projects from "@/src/components/sections/Projects";
import {motion} from "motion/react";

export default function ProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Projects />
    </motion.div>
  );
}
