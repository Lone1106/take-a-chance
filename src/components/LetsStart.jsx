import ButtonPrimary from "./ButtonPrimary";

import { step } from "../app.jsx";

export default function LetsStart() {
  return (
    <div className={`${step.value !== 1 ? "step-hidden" : "step-visible"}`}>
      <img
        src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MW5xY2QwdmlvOXUyc2Yxbmtwc3h2ZXRtbTFlaHZvMnVkcjRpMXdzZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aB8acJ0dByuGY/giphy.gif"
        alt="Suprised Squidward"
        loading="lazy"
        className="size-36 sm:size-44 mx-auto block mb-8 rounded-2xl object-cover ring-1 ring-white/10 shadow-lg shadow-black/40"
      />
      <div>
        <h2 className="text-center text-4xl sm:text-5xl font-semibold bg-gradient-to-r from-rose-300 via-rose-400 to-rose-600 bg-clip-text text-transparent">
          Das irritiert mich...
        </h2>
        <p className="text-center md:max-w-lg md:mx-auto text-white/55 tracking-wide mt-4 leading-relaxed">
          ...das wollte ich einfach mal gesagt haben.
        </p>
      </div>

      <div className="mt-12 flex gap-2 items-center justify-center">
        <ButtonPrimary text="Dann mal weiter" />
      </div>
    </div>
  );
}
