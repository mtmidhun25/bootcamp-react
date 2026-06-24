import { motion } from "framer-motion";

function Hero() {
  return (

    <section className="pt-32 pb-23 flex flex-col justify-center items-center text-center px-6">
      
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold"
      >
        Midhun T Manoj
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 text-slate-400 text-lg"
      >
        MCA Graduate | React Developer | Python Developer | React Learner | Machine Learning Enthusiast
      </motion.p>

      <motion.a
        href="#projects"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 px-6 py-3 bg-blue-600 rounded-xl"
      >
        Explore my Works
        {/* <a
          href="/resume.pdf"
          target="_blank"
          className="mt-4 px-6 py-3 border border-slate-600 rounded-xl"
          >
          View Resume
          </a> */}
      </motion.a>

    </section>
  );
}

export default Hero;