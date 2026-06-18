import ButtonPrimary from "./ButtonPrimary";
import ButtonSecondary from "./ButtonSecondary";

import { step } from "../app.jsx";

export default function StartingScreen() {
  return (
    <div className={`text-center ${step.value !== 0 ? "hidden" : "block"}`}>
      <img
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHhiOWc3dXdkbmttZDM4dXNyZjRlZ3dvZWx1d3BkdjM1dGs1NWV0bCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/vVegyymxA90fkY8jkE/giphy.gif"
        alt="Cat clapping paws on desk fast"
        loading="lazy"
        className="size-32 mx-auto block mb-8 rounded-xl object-cover"
      />
      <div>
        <h2 className="text-center text-4xl text-rose-700">
          Das is jetzt zwar riskant....
        </h2>
        <p className="text-center md:max-w-lg md:mx-auto opacity-70 tracking-wide mt-3 leading-relaxed">
          aber dürfte ich dich mal außerhalb unseres "Buchclub-Kontexts"
          ausführen?
        </p>
      </div>

      <div className="mt-12 flex gap-4 items-center justify-center">
        <ButtonPrimary text="Yesss" />
        <ButtonSecondary text="Haha, nein" />
      </div>
    </div>
  );
}
