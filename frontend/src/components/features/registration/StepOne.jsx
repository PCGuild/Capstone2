import { ArrowRight, Check } from "lucide-react";
import Required from "../../common/Required";

const inputClass =
  "mt-2 w-full rounded-md border border-[#D9DEE5] bg-white px-3 py-2.5 text-xs text-[#172033] outline-none placeholder:text-[#8390A5] focus:border-[#1670F8] focus:ring-2 focus:ring-blue-100";
const labelClass = "text-xs font-semibold text-[#273449]";

export default function StepOne({ documents, form, confirmed, onChange, onConfirm, onContinue }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(320px,1fr)]">
      <section className="rounded-lg border border-[#E5E9EF] bg-white px-5 pb-7 pt-3.5 sm:px-7">
        <h2 className="text-xs font-bold">Business Information</h2>
        <p className="mt-1 text-[11px] text-[#64748B]">
          Provide accurate details. These will be used for seller verification.
        </p>

        <form
          className="mt-5 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            onContinue();
          }}
        >
          <label className={labelClass}>
            Business / Store Name <Required />
            <input
              required
              name="storeName"
              value={form.storeName}
              onChange={onChange}
              placeholder="Enter your store name"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Business Type <Required />
            <select
              required
              name="businessType"
              value={form.businessType}
              onChange={onChange}
              className={`${inputClass} text-[#64748B] cursor-pointer`}
            >
              <option value="" disabled>
                Select business type
              </option>
              <option value="Sole proprietorship">Sole proprietorship</option>
              <option value="Partnership">Partnership</option>
              <option value="Corporation">Corporation</option>
              <option value="Individual seller">Individual seller</option>
            </select>
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Business Address <Required />
            <input
              required
              name="businessAddress"
              value={form.businessAddress}
              onChange={onChange}
              placeholder="House / Building, Street, Barangay, City / Municipality, Province"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            TIN / Business ID <Required />
            <input
              required
              name="tinId"
              value={form.tinId}
              onChange={onChange}
              placeholder="Enter TIN or business ID"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Contact Number <Required />
            <input
              required
              type="tel"
              name="contactNumber"
              value={form.contactNumber}
              onChange={onChange}
              placeholder="09XX XXX XXXX"
              className={inputClass}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Seller Description (Optional)
            <textarea
              name="storeDescription"
              maxLength={250}
              value={form.storeDescription}
              onChange={onChange}
              placeholder="Briefly describe what you plan to sell..."
              className={`${inputClass} h-14 resize-none`}
            />
            <span className="mt-1 block text-[11px] font-normal text-[#6e7277]">
              {form.storeDescription.length} / 500 characters
            </span>
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-[11px] text-[#52627A] sm:col-span-2">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => onConfirm(event.target.checked)}
              className="size-3 accent-[#1670F8] cursor-pointer"
            />
            I confirm that the information provided is accurate.
          </label>

          <div className="sm:col-span-2">
            <button
              disabled={!confirmed}
              type="submit"
              className="rounded-md bg-[#1670F8] px-5 py-2.5 text-[10px] font-semibold text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              Continue <ArrowRight className="ml-1 inline" size={12} />
            </button>
          </div>
        </form>
      </section>

      <aside className="rounded-lg border border-[#E5E9EF] bg-white p-5">
        <h2 className="text-xs font-bold">Seller Verification</h2>
        <p className="mt-1 text-[11px] text-[#64748B]">Required documents</p>
        <div className="mt-3 space-y-1.5">
          {documents.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-md border border-[#E9EDF2] bg-[#F9FAFB] px-2.5 py-1.5"
            >
              <span className="flex items-center gap-2.5">
                <span className="rounded bg-[#EEF5FF] p-1 text-[#1670F8]">
                  <Icon size={12} />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold">{label}</span>
                  <span className="text-[10px] text-[#6e7277]">Required</span>
                </span>
              </span>
              <Check
                size={14}
                className="rounded-full bg-[#16B978] p-0.5 text-white"
              />
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
