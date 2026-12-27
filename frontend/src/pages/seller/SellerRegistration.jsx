import { useContext, useState } from "react";
import {
  FileText,
  MapPin,
} from "lucide-react";
import Progress from "../../components/features/registration/Progress";
import StepOne from "../../components/features/registration/StepOne";
import StepTwo from "../../components/features/registration/StepTwo";
import StepThree from "../../components/features/registration/StepThree";
import api from "../../lib/axios.js";
import toast from "react-hot-toast";
import AuthContext from "../../context/authContext.jsx";
import ApplicationStatus from "../../components/features/registration/ApplicationStatus.jsx";

const documents = [
  {
    label: "Government ID",
    fieldName: "governmentId",
    detail: "Valid government-issued identification",
    example:
      "Accepted: Passport, Driver's License, UMID, PhilSys ID, or other valid government ID",
    icon: FileText,
  },
  {
    label: "Business Permit",
    fieldName: "businessPermit",
    detail: "Current permit or registration document for your business",
    example: "Make sure the business name matches the information you provided.",
    icon: FileText,
  },
  {
    label: "Proof of Address",
    fieldName: "proofAddress",
    detail: "Recent document showing your registered business or residential address",
    example:
      "Examples: utility bill, bank statement, barangay certificate, or official government document",
    icon: MapPin,
  },
  {
    label: "Tax Identification (TIN)",
    fieldName: "tin",
    detail: "Document showing your Tax Identification Number",
    example:
      "Ensure the TIN information is readable and matches your submitted details.",
    icon: FileText,
  },
];

const formFields = [
  ["Business / Store Name", "storeName"],
  ["Business Type", "businessType"],
  ["Business Address", "businessAddress"],
  ["Contact Number", "contactNumber"],
  ["TIN / Business ID", "tinId"],
  ["Seller Description", "storeDescription"],
];

export default function SellerRegistration() {
  const [ isLoading, setIsLoading ] = useState(false);
  const { sellerDraftApplication, setSellerDraftApplication } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(sellerDraftApplication?.informationConfirmed);
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [form, setForm] = useState(() => ({
    storeName: sellerDraftApplication?.storeName || "",
    businessType: sellerDraftApplication?.businessType || "",
    businessAddress: sellerDraftApplication?.businessAddress || "",
    tinId: sellerDraftApplication?.tinId || "",
    contactNumber: sellerDraftApplication?.contactNumber || "",
    storeDescription: sellerDraftApplication?.sellerDescription || ""
  }));

  const [files, setFiles] = useState({});
  const [submitted, setSubmitted] = useState(
    Boolean(sellerDraftApplication?.status && sellerDraftApplication.status !== 'draft')
  );
  const [isSavingDraft, setIsSavingDraft] = useState(false);

  const savedDocuments = sellerDraftApplication?.url || {};
  const applicationIsLocked = Boolean(
    sellerDraftApplication?.status && sellerDraftApplication.status !== 'draft'
  );
  const allUploaded = documents.every(({ label, fieldName }) => files[label] || savedDocuments[fieldName]);
  const hasFormChanges =
    form.storeName !== (sellerDraftApplication?.storeName || "") ||
    form.businessType !== (sellerDraftApplication?.businessType || "") ||
    form.businessAddress !== (sellerDraftApplication?.businessAddress || "") ||
    form.tinId !== (sellerDraftApplication?.tinId || "") ||
    form.contactNumber !== (sellerDraftApplication?.contactNumber || "") ||
    form.storeDescription !== (sellerDraftApplication?.sellerDescription || "") ||
    Boolean(confirmed) !== Boolean(sellerDraftApplication?.informationConfirmed);
  const hasFileChanges = Object.values(files).some(Boolean);
  const canSaveDraft =
    (hasFormChanges || hasFileChanges) && !isSavingDraft && !submitted && !applicationIsLocked;
  const canSubmitApplication = !applicationIsLocked && !submitted;
  const totalUploadedCount = documents.filter(
    ({ label, fieldName }) => files[label] || savedDocuments[fieldName]
  ).length;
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

  const uploadApplication = async (status) => {
    setIsLoading(true);
    if (status === 'draft') {
      if (!canSaveDraft) return;
      setIsSavingDraft(true);
    } else if (status === 'pending') {
      if (!canSubmitApplication) return;
      setSubmitted(true);
    } else {
      return;
    }

    const payload = new FormData();
    payload.append("storeName", form.storeName.trim());
    payload.append("businessType", form.businessType.trim());
    payload.append("businessAddress", form.businessAddress.trim());
    payload.append("tinId", form.tinId.trim());
    payload.append("contactNumber", form.contactNumber.trim());
    payload.append("storeDescription", form.storeDescription.trim());
    payload.append("status", status);
    payload.append("informationConfirmed", confirmed);

    documents.forEach(({ label, fieldName }) => {
      const file = files[label];
      const draftFile = sellerDraftApplication?.url?.[fieldName] ?? null;
      if (draftFile) payload.append(fieldName, draftFile);
      if (file) payload.append(fieldName, file);
    });

    try {
      const { data } = await api.post("/users/seller/application/draft", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const savedApplication = data.application;
      if (savedApplication) {
        setSellerDraftApplication({
          storeName: savedApplication.store_name,
          businessType: savedApplication.business_type,
          businessAddress: savedApplication.business_address,
          tinId: savedApplication.tin_business_id,
          contactNumber: savedApplication.contact_number,
          sellerDescription: savedApplication.store_description,
          informationConfirmed: savedApplication.information_confirmed,
          status: savedApplication.status,
          submittedAt: savedApplication.updated_at,
          url: {
            governmentId: savedApplication.government_id_url,
            businessPermit: savedApplication.business_permit_url,
            proofAddress: savedApplication.proof_of_address_url,
            tin: savedApplication.tin_url,
          },
        });
      }
      if (status === 'draft') setFiles({});
      if (status === 'pending') setSubmitted(true);
      toast.success(data.message || "Application draft saved.");
    } catch (error) {
      if (status === 'pending') setSubmitted(false);
      toast.error(
        error.response?.data?.message || "Could not save your application draft."
      );
    } finally {
      setIsLoading(false);
      if (status === 'draft') {
        setIsSavingDraft(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#172033]">
      {sellerDraftApplication?.status === 'draft'|| !sellerDraftApplication?.status
        ? <>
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
                  savedDocuments={savedDocuments}
                  allUploaded={allUploaded}
                  uploadedCount={totalUploadedCount}
                  onFileChange={updateFile}
                  onBack={back}
                  onContinue={nextStep}
                  uploadApplication={uploadApplication}
                  isSavingDraft={isSavingDraft}
                  canSaveDraft={canSaveDraft}
                />
              )}
              {step === 3 && (
                <StepThree
                  documents={documents}
                  formFields={formFields}
                  form={form}
                  files={files}
                  savedDocuments={savedDocuments}
                  reviewConfirmed={reviewConfirmed}
                  submitted={submitted}
                  onReviewConfirm={setReviewConfirmed}
                  onBack={back}
                  uploadApplication={uploadApplication}
                  isSavingDraft={isSavingDraft}
                  canSaveDraft={canSaveDraft}
                  canSubmitApplication={canSubmitApplication}
                  isLoading={isLoading}
                />
              )}
            </main>
          </>
        : <ApplicationStatus application={sellerDraftApplication} />
    }
    </div>
  );
}
