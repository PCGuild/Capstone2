import { Upload, AlertCircle, ArrowLeft, ArrowRight } from "lucide-react";
import Required from "../../common/Required";

export default function StepTwo({ documents, files, savedDocuments, allUploaded, uploadedCount, onFileChange, onBack, onContinue, uploadApplication, isSavingDraft, canSaveDraft }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(320px,0.85fr)]">
      <section className="rounded-lg border border-[#E5E9EF] bg-white p-5 sm:px-6 sm:py-4">
        <h2 className="text-xs font-bold">Verification Documents</h2>
        <p className="mt-1 text-[11px] text-[#52627A]">
          Upload clear and valid copies of the documents below. All documents are
          required.
        </p>

        <div className="mt-4 space-y-2">
          {documents.map(({ label, fieldName, detail, example, icon: Icon }) => {
            const hasSavedDocument = Boolean(savedDocuments?.[fieldName]);

            return (
            <div
              key={label}
              className="flex border border-[#DCE3EB] min-h-16 items-center justify-between gap-3 px-3 py-2.5"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 rounded bg-[#EEF5FF] p-2 text-[#1670F8]">
                  <Icon size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold">
                    {label} <Required />
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-[#52627A]">
                    {files[label]?.name || (hasSavedDocument ? "Previously uploaded" : detail)}
                  </span>
                  <span className="mt-0.5 hidden text-[10px] text-[#6e7277] sm:block">
                    {example}
                  </span>
                </span>
              </span>

              <label
                className={`flex h-10 w-28 shrink-0 cursor-pointer flex-col items-center justify-center rounded border border-dashed text-[10px] ${
                  files[label] || hasSavedDocument
                    ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                    : "border-[#DCE3EB] bg-[#F9FAFB] text-[#475569] hover:border-blue-400"
                }`}
              >
                <Upload size={14} className="mb-0.5" />
                {files[label] || hasSavedDocument ? "Replace file" : "Upload document"}
                <input
                  type="file"
                  name={fieldName}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="sr-only"
                  onChange={(event) => onFileChange(label, event.target.files?.[0])}
                />
              </label>
            </div>
            );
          })}
        </div>

        <p className="mt-2 text-[10px] text-[#6e7277]">Step 2 of 3</p>
      </section>

      <aside className="flex flex-col gap-3">
        <section className="rounded-lg border border-[#E5E9EF] bg-white p-4">
          <h2 className="text-xs font-bold">Upload Requirements</h2>
          <p className="mt-1 text-[11px] text-[#64748B]">
            Before submitting, make sure your files are:
          </p>
          <ul className="mt-3 space-y-2 text-[11px] text-[#52627A]">
            {[
              "Clear and readable",
              "Not expired or altered",
              "Owned by the applicant / business",
              "Within the accepted file limits",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#16B978]" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded bg-[#F2F4F7] px-2.5 py-2 text-[10px] text-[#6e7277]">
            Accepted files: JPG, PNG, PDF • Max 10 MB each
          </p>
        </section>

        <section className="flex-1 rounded-lg border border-[#B9DCFF] bg-[#F0F8FF] p-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#D7EBFF] p-1 text-[#1670F8]">
              <AlertCircle size={15} />
            </span>
            <h2 className="text-xs font-bold text-[#0754C2]">
              Why verify your account?
            </h2>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-[#52627A]">
            Verified sellers provide additional information to help build trust
            with customers and unlock seller features that may require
            verification.
          </p>
          <div className="mt-3 border-t border-[#CDE5FF] pt-3">
            <p className="text-[10px] font-bold text-[#1670F8]">
              YOUR DOCUMENTS ARE SECURE
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-[#6e7277]">
              Documents are used only for seller verification and are handled
              according to the platform's privacy rules.
            </p>
          </div>
          <p className="mt-3 rounded-md border border-[#CDE5FF] bg-white p-2.5 text-[10px] leading-relaxed text-[#6e7277]">
            <b className="text-[#26344A]">Need help?</b>
            <br />
            Make sure all four required documents are uploaded before continuing
            to the final review.
          </p>

          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button
              onClick={onBack}
              className="rounded-md border border-[#D9DEE5] bg-white px-4 py-2 text-[10px] font-semibold cursor-pointer"
            >
              <ArrowLeft className="mr-1 inline" size={11} /> Back
            </button>
            <button
              onClick={() => uploadApplication('draft')}
              disabled={!canSaveDraft}
              className="rounded-md border border-[#D9DEE5] bg-white px-4 py-2 text-[10px] font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSavingDraft ? "Saving..." : "Save Draft"}
            </button>
            <button
              disabled={!allUploaded}
              onClick={onContinue}
              className="rounded-md bg-[#1670F8] px-4 py-2 text-[9px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              Continue <ArrowRight className="ml-1 inline" size={11} />
            </button>
          </div>
          {!allUploaded && (
            <p className="mt-2 text-right text-[10px] text-[#6e7277]">
              {uploadedCount} of 4 documents uploaded
            </p>
          )}
        </section>
      </aside>
    </div>
  );
}
