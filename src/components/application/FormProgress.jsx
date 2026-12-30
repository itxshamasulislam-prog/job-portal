
import { Check } from "lucide-react";

const steps = [
  "Personal Info",
  "Experience",
  "Education",
  "Skills",
  "Resume",
  "Review",
];

const FormProgress = ({ currentStep }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const number = index + 1;
          const completed = currentStep > number;
          const active = currentStep === number;

          return (
            <div
              key={step}
              className="flex flex-1 items-center last:flex-none"
            >
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${
                    completed || active
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {completed ? <Check size={17} /> : number}
                </div>

                <span
                  className={`hidden text-xs font-medium sm:block ${
                    active
                      ? "text-blue-600"
                      : completed
                        ? "text-slate-700"
                        : "text-slate-400"
                  }`}
                >
                  {step}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-2 mb-6 h-0.5 flex-1 ${
                    completed ? "bg-blue-600" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FormProgress;
