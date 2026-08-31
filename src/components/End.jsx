import emailjs from "@emailjs/browser";

import { step, answerData } from "../app.jsx";

import ButtonPrimary from "./ButtonPrimary";

export default function End() {
  const date = new Date(answerData.value.date);
  const formattedDate = date.toLocaleDateString("de-DE");

  const sendMail = () => {
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        date: formattedDate,
        time: answerData.value.time,
        activity: answerData.value.activity,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    );
  };

  return (
    <div className={`${step.value !== 4 ? "step-hidden" : "step-visible"}`}>
      <img
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXpoZXRvYXd3c2NyZjN6YTEzMmZ6eHZianF1YWgxdjFjYXMyZ252aiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LsdO5RziEq4Zu5XVVn/giphy.gif"
        alt="Pengu happy confetti"
        loading="lazy"
        className="size-28 sm:size-32 mx-auto block mb-8 rounded-2xl object-cover ring-1 ring-white/10 shadow-lg shadow-black/40"
      />
      <div>
        <h2 className="text-center text-4xl md:text-5xl font-semibold bg-gradient-to-r from-rose-300 via-rose-400 to-rose-600 bg-clip-text text-transparent">
          It's a Date!
        </h2>

        <ul className="border border-white/10 bg-white/[0.03] rounded-2xl text-sm mt-8 divide-y divide-white/10 overflow-hidden">
          <li className="p-5">
            <span className="font-medium block text-white/40 mb-1 uppercase tracking-widest text-[11px]">
              Datum
            </span>
            <span className="block text-base">
              {formattedDate}, {answerData.value.time} Uhr
            </span>
          </li>
          <li className="p-5">
            <span className="font-medium block text-white/40 mb-1 uppercase tracking-widest text-[11px]">
              Aktivität
            </span>
            <span className="block text-base">
              {answerData.value.activity}
            </span>
          </li>
        </ul>
        <div className="mt-8 flex justify-center items-center">
          <ButtonPrimary text="Date absenden" func={sendMail} />
        </div>
      </div>
    </div>
  );
}
