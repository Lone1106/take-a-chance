import { step } from "../app";

export default function Thanks() {
  return (
    <div
      className={`text-center ${step.value !== 5 ? "step-hidden" : "step-visible"}`}
    >
      <span className="text-5xl mb-6 block">🎉</span>
      <h2 className="text-4xl sm:text-5xl font-semibold bg-gradient-to-r from-rose-300 via-rose-400 to-rose-600 bg-clip-text text-transparent">
        Thank you!
      </h2>
      <p className="text-white/55 mt-4 leading-relaxed">
        Deine Anfrage ist nun im System hinterlegt und wird bearbeitet. <br />{" "}
        Ich bitte um etwas Geduld.
      </p>
    </div>
  );
}
