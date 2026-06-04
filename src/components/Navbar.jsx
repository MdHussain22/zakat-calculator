import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50
      backdrop-blur-xl bg-black/20 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
        <h1 className="text-2xl font-bold text-emerald-400">
          Zakat Calculator
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li
  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
  className="cursor-pointer hover:text-emerald-400"
>
  Home
</li>
          <li
  onClick={() =>
    document
      .getElementById("calculator")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  className="cursor-pointer hover:text-emerald-400"
>
  Calculator
</li>
          <li
  onClick={() =>
    document
      .getElementById("about")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  className="cursor-pointer hover:text-emerald-400"
>
  About
</li>
        </ul>
      </div>
    </motion.nav>
  );
}

export default Navbar;