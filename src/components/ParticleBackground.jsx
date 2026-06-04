function ParticleBackground() {
  return (
    <>
      <div className="absolute w-96 h-96 bg-emerald-500/20 blur-[150px] rounded-full top-20 left-10 animate-pulse"></div>

      <div className="absolute w-96 h-96 bg-yellow-400/20 blur-[150px] rounded-full bottom-20 right-10 animate-pulse"></div>
    </>
  );
}

export default ParticleBackground;