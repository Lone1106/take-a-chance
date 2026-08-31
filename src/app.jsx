import { signal } from "@preact/signals";

import ProgressBar from "./components/ProgressBar";
import StartingScreen from "./components/StartingScreen";
import LetsStart from "./components/LetsStart";
import PickDate from "./components/PickDate";
import PickActivtiy from "./components/PickActivity";
import End from "./components/End";
import Thanks from "./components/Thanks";

export const step = signal(0);
export const maxSteps = signal(5);
export const answerData = signal({ date: "", time: "", activity: "" });

export function App() {
  return (
    <div className="min-h-svh p-4 flex items-center justify-stretch aurora bg-black text-white">
      <h1 className="sr-only">Take a chance date appointment maker</h1>
      <div className="bg-black-900/85 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 sm:p-12 md:p-16 relative overflow-hidden mx-auto max-w-3xl w-full shadow-[0_25px_70px_-20px_rgba(0,0,0,0.7)]">
        <ProgressBar />
        <StartingScreen />
        <LetsStart />
        <PickDate />
        <PickActivtiy />
        <End />
        <Thanks />
      </div>
    </div>
  );
}
