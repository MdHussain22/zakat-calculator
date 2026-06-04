import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Calculator from "../components/Calculator";

function Home() {
  return (
   <main className="bg-black text-white overflow-hidden">
  <Navbar />
  <Hero />
  <Calculator />

  <section
    id="about"
    className="py-24 px-6 text-center"
  >
    <h2 className="text-5xl font-bold text-emerald-400">
      About Zakat
    </h2>

    <p className="max-w-3xl mx-auto mt-6 text-gray-300 text-lg">
      Zakat is one of the Five Pillars of Islam.
      It is an obligation upon eligible Muslims
      to give a portion of their wealth to those
      in need. This calculator helps estimate
      your Zakat quickly and accurately.
    </p>
  </section>
</main>
  );
}

export default Home;