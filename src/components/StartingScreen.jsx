import ButtonPrimary from "./ButtonPrimary";
import ButtonSecondary from "./ButtonSecondary";

import { step } from "../app.jsx";

export default function StartingScreen() {
  return (
    <div
      className={`text-center ${step.value !== 0 ? "step-hidden" : "step-visible"}`}
    >
      <img
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHhiOWc3dXdkbmttZDM4dXNyZjRlZ3dvZWx1d3BkdjM1dGs1NWV0bCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/vVegyymxA90fkY8jkE/giphy.gif"
        alt="Cat clapping paws on desk fast"
        loading="lazy"
        className="size-28 sm:size-32 mx-auto block mb-8 rounded-2xl object-cover ring-1 ring-white/10 shadow-lg shadow-black/40"
      />
      <div>
        <h2 className="text-center text-4xl sm:text-5xl font-semibold bg-gradient-to-r from-rose-300 via-rose-400 to-rose-600 bg-clip-text text-transparent">
          Find ich immer noch fraglich...
        </h2>
        <p className="text-center md:max-w-lg md:mx-auto text-white/55 tracking-wide mt-4 leading-relaxed">
          aber ich darf dich anscheinend nochmal auf ein Date einladen?
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 items-center justify-center">
        <ButtonPrimary text="Yesss" />
        <ButtonSecondary text="Haha, nein" />
      </div>
    </div>
  );
}
