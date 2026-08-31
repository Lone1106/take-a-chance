import { step, maxSteps } from "../app";

export default function ProgressBar() {
  const total = maxSteps.value;

  return (
    <div className="absolute top-0 left-0 right-0 h-1.5 flex gap-px">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex-1 bg-white/10 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r from-rose-400 to-rose-700 transition-all duration-500 ease-out ${
              i < step.value ? "w-full" : "w-0"
            }`}
          />
        </div>
      ))}
    </div>
  );
}
