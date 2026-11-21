import { useRef } from "preact/hooks";
import { useSignal } from "@preact/signals";

import ButtonPrimary from "./ButtonPrimary";
import Activity from "./Activity";

import { step, answerData } from "../app.jsx";

export default function PickActivtiy() {
  const formRef = useRef(null);
  const disabled = useSignal(true);

  const buttonFunc = (e) => {
    e.preventDefault();
    answerData.value = {
      ...answerData.value,
      activity: formRef.current.activity.value,
    };
  };

  const checkValid = () => {
    if (formRef.current.checkValidity()) {
      disabled.value = false;
    }
  };
  return (
    <div className={`${step.value !== 3 ? "step-hidden" : "step-visible"}`}>
      <img
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzk5aGZldXc2N3M1YXE4bHRzcmtsYTRpNmNvaG82NDkxNDFtdHhwMCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gXQgsu5t4eFrnsP7xN/giphy.gif"
        alt="Anime girl questioning"
        loading="lazy"
        className="size-28 sm:size-32 mx-auto block mb-8 rounded-2xl object-cover ring-1 ring-white/10 shadow-lg shadow-black/40"
      />
      <form onChange={checkValid} ref={formRef}>
        <h2 className="text-center text-4xl sm:text-5xl font-semibold bg-gradient-to-r from-rose-300 via-rose-400 to-rose-600 bg-clip-text text-transparent">
          Auf was hättest du Lust?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 md:max-w-3/4 md:mx-auto">
          <Activity
            text="Café"
            icon="☕"
            info="gemütlich quatschen bei Kaffee & Kuchen"
          />
          <Activity
            text="Spazieren"
            icon="🚶"
            info="frische Luft und in Ruhe reden"
          />
          <Activity
            text="Weihnachtsmarkt"
            icon="🎄"
            info="Glühwein und gemütlich schlendern"
          />
          <Activity
            text="Buchshoppen"
            icon="📖"
            info="durch Buchläden stöbern"
          />
          <Activity
            text="Gegenvorschlag"
            icon="❔"
            info="Du hast ne bessere Idee?"
          />
        </div>
      </form>

      <div className="mt-12 flex gap-2 items-center justify-center">
        <ButtonPrimary
          text="Aktiviät bestätigen"
          func={buttonFunc}
          disabled={disabled.value}
        />
      </div>
    </div>
  );
}
