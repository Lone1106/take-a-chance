export default function Activity({ icon, text, info }) {
  return (
    <label className="block h-full cursor-pointer">
      <input
        type="radio"
        name="activity"
        value={info ? `${text}, ${info}` : text}
        required
        className="peer sr-only"
      />
      <div className="h-full rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 border border-white/10 bg-white/[0.03] peer-hover:bg-white/[0.06] peer-hover:border-white/20 peer-focus-visible:ring-2 peer-focus-visible:ring-rose-400 peer-checked:bg-gradient-to-br peer-checked:from-rose-600 peer-checked:to-rose-800 peer-checked:border-rose-500 peer-checked:shadow-[0_0_25px_-8px_rgba(185,29,64,0.7)]">
        <span className="flex items-center justify-center size-10 rounded-full bg-white/10 text-lg shrink-0">
          {icon}
        </span>
        <span className="flex flex-col items-start gap-0.5 text-left">
          <span className="text-sm font-medium">{text}</span>
          {info && <span className="text-[11px] text-white/45">{info}</span>}
        </span>
      </div>
    </label>
  );
}
