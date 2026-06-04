function Result({ data }) {
  return (
    <div
      className="
      mt-8
      p-8
      rounded-2xl
      bg-emerald-500/10
      border border-emerald-500/30
      "
    >
      <h3 className="text-xl">
        Total Wealth
      </h3>

      <p className="text-3xl mt-2">
        ₹ {data.total.toLocaleString()}
      </p>

      <h3 className="mt-6 text-xl">
        Zakat Due
      </h3>

      <p className="text-4xl text-yellow-400 mt-2">
        ₹ {data.zakat.toLocaleString()}
      </p>
    </div>
  );
}

export default Result;