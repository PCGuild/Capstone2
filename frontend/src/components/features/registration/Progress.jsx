import { Check } from "lucide-react";

export default function Progress({ step }) {
  const steps = [
    "Business Information",
    "Verification Documents",
    "Review & Submit",
  ];

  return (
    <nav
      aria-label="Application progress"
      className="flex items-center rounded-lg border border-[#E5E9EF] bg-white px-5 py-4 sm:px-7"
    >
      {steps.map((title, index) => {
        const number = index + 1;
        const completed = step > number;
        const active = step === number;
        const subtitle =
          index === 0
            ? completed
              ? "Completed"
              : "Tell us about your store"
            : index === 1
              ? completed
                ? "Completed"
                : "Upload required documents"
              : "Confirm your application";

        return (
          <div className="flex min-w-0 flex-1 items-center" key={title}>
            <div
              className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                active
                  ? "border-[#1670F8] bg-[#1670F8] text-white"
                  : completed
                    ? "border-[#16B978] bg-[#16B978] text-white"
                    : "border-[#CBD5E1] bg-white text-[#64748B]"
              }`}
            >
              {completed ? <Check size={14} /> : number}
            </div>

            <div className="ml-2.5 min-w-0">
              <p className="truncate text-[11px] font-semibold text-[#26344A] sm:text-xs">
                {title}
              </p>
              <p className="mt-0.5 hidden text-[11px] text-[#6e7277] sm:block">
                {subtitle}
              </p>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`mx-3 h-px flex-1 sm:mx-5 ${
                  completed ? "bg-[#16B978]" : "bg-[#D9DEE5]"
                }`}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}