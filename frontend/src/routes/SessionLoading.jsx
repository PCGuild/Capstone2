import { LoaderCircle } from "lucide-react";

export default function SessionLoading() {
  return (
    <div
      className="grid min-h-screen place-items-center bg-slate-50 px-6 transition-colors dark:bg-[#10151D]"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-blue-50 dark:bg-[#202B3A]">
          <LoaderCircle
            className="size-7 animate-spin text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-slate-800 dark:text-[#F1F5F9]">
            Checking your session
          </h2>
          <p className="text-sm text-slate-500 dark:text-[#A1AAB8]">
            Please wait while we verify your account.
          </p>
        </div>
      </div>
    </div>
  );
}
