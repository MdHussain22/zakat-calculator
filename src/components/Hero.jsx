import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">

      <ParticleBackground />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
        relative
        backdrop-blur-2xl
        bg-white/5
        border border-white/10
        rounded-[40px]
        p-10
        max-w-4xl
        text-center
        shadow-[0_0_100px_rgba(0,255,150,0.2)]
        "
      >
        <h1
          className="
          text-6xl md:text-8xl
          font-extrabold
          bg-gradient-to-r
          from-emerald-400
          to-yellow-400
          bg-clip-text
          text-transparent
          "
        >
          Zakat
        </h1>

        <h2 className="text-3xl md:text-5xl mt-4 font-bold">
          Wealth Purification
        </h2>

        <p className="mt-6 text-gray-300 text-lg">
          Calculate your annual Zakat using a modern,
          beautiful and futuristic Islamic experience.
        </p>

      <button
  onClick={() => {
    document
      .getElementById("calculator")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
  className="
  mt-8
  px-8
  py-4
  rounded-full
  bg-emerald-500
  hover:bg-emerald-400
  transition
  text-black
  font-bold
  "
>
  Calculate Now
</button>
      </motion.div>
    </section>
  );
}

export default Hero;