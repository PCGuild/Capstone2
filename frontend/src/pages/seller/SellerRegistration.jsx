import { useState } from "react";
import {
  FileText,
  MapPin,
} from "lucide-react";
import Progress from "../../components/features/registration/Progress";
import StepOne from "../../components/features/registration/StepOne";
import StepTwo from "../../components/features/registration/StepTwo";
import StepThree from "../../components/features/registration/StepThree";

const documents = [
  {
    label: "Government ID",
    detail: "Valid government-issued identification",
    example:
      "Accepted: Passport, Driver's License, UMID, PhilSys ID, or other valid government ID",
    icon: FileText,
  },
  {
    label: "Business Permit",
    detail: "Current permit or registration document for your business",
    example: "Make sure the business name matches the information you provided.",
    icon: FileText,
  },
  {
    label: "Proof of Address",
    detail: "Recent document showing your registered business or residential address",
    example:
      "Examples: utility bill, bank statement, barangay certificate, or official government document",
    icon: MapPin,
  },
  {
    label: "Tax Identification (TIN)",
    detail: "Document showing your Tax Identification Number",
    example:
      "Ensure the TIN information is readable and matches your submitted details.",
    icon: FileText,
  },
];

const formFields = [
  ["Business / Store Name", "name"],
  ["Business Type", "type"],
  ["Business Address", "address"],
  ["Contact Number", "phone"],
  ["TIN / Business ID", "tin"],
  ["Seller Description", "description"],
];

export default function SellerRegistration() {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(true);
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [form, setForm] = useState({
    name: "",
    type: "",
    address: "",
    tin: "",
    phone: "",
    description: "",
  });
  const [files, setFiles] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const uploadedCount = documents.filter(({ label }) => files[label]).length;
  const allUploaded = uploadedCount === documents.length;
  const updateForm = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const updateFile = (label, file) => {
    if (file) {
      setFiles((current) => ({ ...current, [label]: file }));
    }
  };
  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const back = () => setStep((current) => Math.max(1, current - 1));

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#172033]">
      <header className="px-7 pt-4 text-xs font-medium text-[#64748B]">
        Seller Application
      </header>

      <main className="mx-auto max-w-360 px-4 pb-5 sm:px-6">
        <h1 className="text-xl font-bold tracking-tight">
          {step === 3 ? "Review & Submit" : "Become a Seller"}
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          {step === 1
            ? "Complete your seller application to get verified and start selling on EasyPC."
            : step === 2
              ? "Upload the required documents to verify your seller account."
              : "Review your information and documents before submitting your seller application."}
        </p>

        <div className="mt-5">
          <Progress step={step} />
        </div>

        {step === 1 && (
          <StepOne
            documents={documents}
            form={form}
            confirmed={confirmed}
            onChange={updateForm}
            onConfirm={setConfirmed}
            onContinue={nextStep}
          />
        )}
        {step === 2 && (
          <StepTwo
            documents={documents}
            files={files}
            allUploaded={allUploaded}
            uploadedCount={uploadedCount}
            onFileChange={updateFile}
            onBack={back}
            onContinue={nextStep}
          />
        )}
        {step === 3 && (
          <StepThree
            documents={documents}
            formFields={formFields}
            form={form}
            files={files}
            reviewConfirmed={reviewConfirmed}
            submitted={submitted}
            onReviewConfirm={setReviewConfirmed}
            onBack={back}
            onSubmit={() => setSubmitted(true)}
          />
        )}
      </main>
    </div>
  );
}
