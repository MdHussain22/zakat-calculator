import { useState } from "react";
import Result from "./Result";

function Calculator() {
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [silver, setSilver] = useState("");
  const [debt, setDebt] = useState("");

  const [result, setResult] = useState(null);

  const calculate = () => {
    const total =
      Number(cash) +
      Number(gold) +
      Number(silver) -
      Number(debt);

    const zakat = total * 0.025;

    setResult({
      total,
      zakat,
    });
  };

  return (
   <section
  id="calculator"
  className="py-24 px-6"
>
      <div
        className="
        max-w-3xl
        mx-auto
        backdrop-blur-xl
        bg-white/5
        rounded-[30px]
        p-8
        border border-white/10
        "
      >
        <h2 className="text-4xl mb-8 text-center">
          Zakat Calculator
        </h2>

        <div className="grid gap-4">
          <input
            className="bg-black/30 p-4 rounded-xl"
            placeholder="Cash"
            onChange={(e) => setCash(e.target.value)}
          />

          <input
            className="bg-black/30 p-4 rounded-xl"
            placeholder="Gold Value"
            onChange={(e) => setGold(e.target.value)}
          />

          <input
            className="bg-black/30 p-4 rounded-xl"
            placeholder="Silver Value"
            onChange={(e) => setSilver(e.target.value)}
          />

          <input
            className="bg-black/30 p-4 rounded-xl"
            placeholder="Debt"
            onChange={(e) => setDebt(e.target.value)}
          />

          <button
            onClick={calculate}
            className="
            bg-emerald-500
            py-4
            rounded-xl
            text-black
            font-bold
            "
          >
            Calculate
          </button>
        </div>

        {result && <Result data={result} />}
      </div>
    </section>
  );
}

export default Calculator;