import { step, maxSteps } from "../app.jsx";

export default function ButtonPrimary({
  text,
  type = "button",
  func,
  disabled = false,
}) {
  const handleClick = (e) => {
    if (step.value < maxSteps) {
      step.value += 1;
      func?.(e);
    }
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className="rounded-full text-sm font-medium px-6 py-3 text-white bg-gradient-to-r from-rose-600 to-rose-700 border border-transparent disabled:opacity-40 disabled:cursor-not-allowed not-disabled:cursor-pointer transition-all duration-300 not-disabled:hover:scale-[1.03] not-disabled:hover:shadow-[0_0_30px_-6px_rgba(185,29,64,0.65)] not-disabled:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black-900"
    >
      {text}
    </button>
  );
}
