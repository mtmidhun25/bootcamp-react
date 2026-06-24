import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-slate-300 leading-8 text-lg">
          MCA graduate with a strong interest in web development, machine learning, and modern software technologies. 
          I enjoy creating responsive web applications and continuously learning new tools to build better digital experiences.
        </p>
      </motion.div>
    </section>
  );
}

export default About;