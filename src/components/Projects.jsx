import { motion } from "framer-motion";

const projects = [
  {
    title: "SensAI",
    description:
      "Intelligent Human Behaviour Sequence Analysis and Prediction System using Machine Learning and Activity Sequence Modeling.",
    tech: ["Python", "Django", "Machine Learning", "Random Forest"],
  },
  {
    title: "Digital Health & Social Care Hub",
    description:
      "Platform connecting healthcare providers, social workers, NGOs, and patients through a centralized care management system.",
    tech: ["Django", "MySQL", "Bootstrap"],
  },
  {
    title: "Portfolio Website",
    description:
      "Responsive personal portfolio website built and deployed using GitHub Pages.",
    tech: ["HTML", "CSS", "GitHub Pages"],
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-slate-400 mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;