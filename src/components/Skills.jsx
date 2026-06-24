import { motion } from "framer-motion";

const skills = [
  "Python",
  "Django",
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "MySQL",
  "Git",
  "Machine Learning",
];

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
            }}
            whileHover={{
              scale: 1.05,
              y: -5,
            }}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center font-medium cursor-pointer"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;