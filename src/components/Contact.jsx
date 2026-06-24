import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-6 py-20 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-6"
      >
        Contact Me
      </motion.h2>

      <p className="text-slate-400 mb-10">
        Feel free to connect with me and let's build something amazing.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="mailto:yourmail@example.com"
          className="bg-blue-600 px-5 py-3 rounded-xl hover:bg-blue-500 transition"
        >
          Email
        </a>

        <a
          href="https://github.com/mtmidhun25"
          target="_blank"
          rel="noreferrer"
          className="bg-slate-800 px-5 py-3 rounded-xl hover:bg-slate-700 transition"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/midhuntmanoj"
          target="_blank"
          rel="noreferrer"
          className="bg-slate-800 px-5 py-3 rounded-xl hover:bg-slate-700 transition"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;