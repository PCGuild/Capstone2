import { Check, ArrowLeft } from "lucide-react";

function ReviewField({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-[#334155]">{label}</p>
      <p className="mt-1 text-xs text-[#52627A]">{value || "—"}</p>
    </div>
  );
}

export default function StepThree({
  documents,
  formFields,
  form,
  files,
  savedDocuments,
  reviewConfirmed,
  submitted,
  onReviewConfirm,
  onBack,
  uploadApplication,
  isSavingDraft,
  canSaveDraft,
  canSubmitApplication,
  isLoading
}) {
  return (
    <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.95fr)]">
      <div className="space-y-3">
        <section className="rounded-lg border border-[#E5E9EF] bg-white p-5">
          <div className="flex items-center justify-between border-b border-[#EEF1F5] pb-3">
            <h2 className="text-xs font-bold">Business Information</h2>
            <span className="flex items-center gap-1 rounded-full bg-[#E9FBF2] px-2.5 py-1 text-[10px] font-semibold text-[#079455]">
              <Check size={10} /> Completed
            </span>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 pt-3 sm:grid-cols-2">
            {formFields.map(([label, key]) => (
              <ReviewField key={key} label={label} value={form[key]} />
            ))}
          </div>
          <p className="mt-3 rounded bg-[#F7F8FA] px-2 py-1.5 text-[10px] text-[#6e7277]">
            Review your information carefully. You can go back to Step 1 to make
            changes.
          </p>
        </section>

        <section className="rounded-lg border border-[#E5E9EF] bg-white p-5">
          <h2 className="text-xs font-bold">Verification Documents</h2>
          <p className="mt-1 text-[10px] text-[#64748B]">
            All required documents have been uploaded.
          </p>
          <div className="mt-3 space-y-1.5">
            {documents.map(({ label, fieldName }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-md border border-[#E9EDF2] bg-[#F9FAFB] px-3 py-2"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Check
                    size={14}
                    className="shrink-0 rounded-full bg-[#E9FBF2] p-0.5 text-[#16B978]"
                  />
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold">{label}</span>
                    <span className="block truncate text-[10px] text-[#6e7277]">
                      {files[label]?.name || (savedDocuments?.[fieldName] ? "Previously uploaded" : "")}
                    </span>
                  </span>
                </span>
                <span className="text-[10px] font-semibold text-[#079455]">
                  Uploaded
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-[#6e7277]">Step 3 of 3</p>
        </section>
      </div>

      <aside className="rounded-lg border border-[#E5E9EF] bg-white p-4 sm:p-5">
        <h2 className="text-xs font-bold">Application Summary</h2>
        <p className="mt-1 text-[10px] text-[#64748B]">
          Your application is ready for submission.
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-[#B7F0D0] bg-[#ECFDF3] p-3">
          <span className="rounded-full bg-[#16B978] p-1 text-white">
            <Check size={14} />
          </span>
          <span>
            <b className="block text-xs text-[#067647]">Ready to submit</b>
            <span className="text-[10px] text-[#079455]">
              All required information and documents are complete.
            </span>
          </span>
        </div>

        <div className="mt-4">
          <p className="text-xs font-bold">Appl ication checklist</p>
          <ul className="mt-2 space-y-2 text-[10px] text-[#52627A]">
            {[
              "Business information completed",
              "4 required documents uploaded",
              "Application ready for review",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check
                  size={11}
                  className="rounded-full bg-[#16B978] text-white"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 border-t border-[#EEF1F5] pt-3">
          <p className="text-xs font-bold">What happens after submission?</p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[10px] leading-relaxed text-[#52627A]">
            <li>Your application will be reviewed by the seller verification team.</li>
            <li>Please wait 1-2 days for your application to be verified.</li>
            <li>You cannot edit your application information after submitting it.</li>
            <li>After your application is approved, you can access your seller dashboard, manage your products, and start selling on PCGuild.</li>
          </ol>
        </div>

        <label className="mt-4 flex cursor-pointer items-start gap-2 rounded-md border border-[#E9EDF2] bg-[#F9FAFB] p-2.5 text-[10px] leading-relaxed text-[#52627A]">
          <input
            type="checkbox"
            checked={reviewConfirmed}
            onChange={(event) => onReviewConfirm(event.target.checked)}
            className="mt-0.5 size-3 shrink-0 accent-[#1670F8] cursor-pointer"
          />
          I agree that the information and documents submitted are accurate and
          authentic.
        </label>

        <div className="mt-3 flex justify-end gap-2">
          <button
            onClick={onBack}
            className="rounded-md border border-[#D9DEE5] bg-white px-3 py-2 text-[8px] font-semibold cursor-pointer"
          >
            <ArrowLeft className="mr-1 inline" size={10} /> Back
          </button>
          <button
            onClick={() => uploadApplication('draft')}
            disabled={!canSaveDraft}
            className="rounded-md border border-[#D9DEE5] bg-white px-3 py-2 text-[8px] font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSavingDraft ? "Saving..." : "Save Draft"}
          </button>
          <button
            disabled={!reviewConfirmed || !canSubmitApplication}
            onClick={() => uploadApplication('pending')}
            className={`rounded-md bg-[#16B978] px-3 py-2 text-[8px] font-semibold text-white disabled:opacity-50 cursor-pointer
              ${isLoading ? 'disabled:cursor-progress' : 'disabled:cursor-not-allowed'}
              `}
          >
            {submitted ? "Submitted" : "Submit Application"}
          </button>
        </div>
        {submitted && (
          <p className="mt-2 text-right text-[9px] text-[#079455]">
            Application submitted successfully.
          </p>
        )}
      </aside>
    </div>
  );
}
