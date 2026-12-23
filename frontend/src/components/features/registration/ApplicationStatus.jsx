import {
  CheckCircle2,
  Clock,
  XCircle,
  FileText,
  MapPin,
  Building2,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    icon: <Clock className="w-5 h-5" />,
    message:
      "Your seller application is currently under review. We will notify you once a decision has been made.",
    helper: "This usually takes 1–3 business days.",
  },
  approved: {
    label: "Approved",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: <CheckCircle2 className="w-5 h-5" />,
    message:
      "Congratulations! Your seller application has been approved. You can now start selling on EasyPC.",
    helper: "You can access your seller dashboard anytime.",
  },
  rejected: {
    label: "Rejected",
    badgeClass: "bg-red-100 text-red-800 border-red-200",
    icon: <XCircle className="w-5 h-5" />,
    message:
      "Unfortunately, your seller application was not approved. Please review the feedback and re-apply.",
    helper: "You may submit a new application after addressing the issues.",
  },
};

export default function ApplicationStatus({ application }) {
  const navigate = useNavigate();
  const status = application?.status?.toLowerCase();
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const submittedAt = application?.submittedAt
    ? new Date(application.submittedAt).toLocaleDateString()
    : "Not available";
  const summary = [
    ["Business / Store Name", application?.storeName],
    ["Business Type", application?.businessType],
    ["Business Address", application?.businessAddress],
    ["Contact Number", application?.contactNumber],
    ["TIN / Business ID", application?.tinId],
    ["Seller Description", application?.sellerDescription],
    ["Submitted on", submittedAt],
  ];
  const documents = [
    { label: "Government ID", path: application?.url?.governmentId, icon: <ShieldCheck className="w-4 h-4" /> },
    { label: "Business Permit", path: application?.url?.businessPermit, icon: <Building2 className="w-4 h-4" /> },
    { label: "Proof of Address", path: application?.url?.proofAddress, icon: <MapPin className="w-4 h-4" /> },
    { label: "Tax Identification (TIN)", path: application?.url?.tin, icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Top bar */}
      <div className="px-6 py-4 text-sm text-slate-500">
        Seller Application
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-16">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Seller Application Status</h1>
          <p className="mt-1 text-slate-500">
            Wait for your application to be reviewed and approved
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left / Main Card */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            {/* Status Badge */}
            <div className="flex justify-center mb-6">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium ${config.badgeClass}`}
              >
                {config.icon}
                {config.label}
              </div>
            </div>

            {/* Message */}
            <div className="text-center mb-8">
              <p className="text-slate-700 leading-relaxed max-w-md mx-auto">
                {config.message}
              </p>
              <p className="mt-2 text-sm text-slate-500">{config.helper}</p>
            </div>

            <div className="border-t border-slate-100 my-6" />

            {/* Application Summary */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-4">
                Application Summary
              </h3>

              <div className="space-y-3 text-sm">
                {summary.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2 border-b border-slate-50 last:border-0">
                    <span className="shrink-0 text-slate-500">{label}</span>
                    <span className="text-right font-medium text-slate-800">{value || "Not provided"}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex">
              <button onClick={() => navigate("/account")} className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition cursor-pointer">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </button>
            </div>
          </div>

          {/* Right Sidebar - Seller Verification */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 h-fit">
            <h3 className="text-sm font-semibold text-slate-900 mb-1">
              Seller Verification
            </h3>
            <p className="text-xs text-slate-500 mb-4">Required documents</p>

            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.label}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-slate-500">{doc.icon}</div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {doc.label}
                      </p>
                      <p className="text-xs text-slate-500">{doc.path ? "Uploaded" : "Not uploaded"}</p>
                    </div>
                  </div>
                  {doc.path
                    ? <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    : <XCircle className="w-5 h-5 text-slate-400" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
