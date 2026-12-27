import { useContext, useEffect, useState } from "react";
import { Navigate, Outlet, useOutletContext, useParams } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import AuthContext from "../context/authContext";
import api from "../lib/axios";
import SideBar from "../components/layout/SideBar";
import SessionLoading from "./SessionLoading";

const sectionLabels = {
  products: "Products",
  orders: "Orders",
  messages: "Messages",
  analytics: "Analytics",
  customers: "Customers",
};

export default function SellerRoutes() {
  const { isAuthenticated, isLoading, user, setSellerDraftApplication, setActiveMode } = useContext(AuthContext);
  const userKey = user?.user_id ?? user?.id ?? user?.email ?? null;
  const [sellerCheck, setSellerCheck] = useState({ userKey: null, status: "idle", seller: null });

  useEffect(() => {
    if (isLoading || !isAuthenticated || !user) return undefined;

    let isActive = true;
    const verifySeller = async () => {
      try {
        const { data } = await api.get("/users/seller/fetch_data");
        if (!isActive) return;

        setSellerDraftApplication(data.isSeller ? null : data.user || null);
        if (data.isSeller) setActiveMode("seller");
        setSellerCheck({
          userKey,
          status: data.isSeller ? "seller" : "buyer",
          seller: data.isSeller ? data.user : null,
        });
      } catch {
        if (isActive) setSellerCheck({ userKey, status: "error", seller: null });
      }
    };

    verifySeller();
    return () => {
      isActive = false;
    };
  }, [isAuthenticated, isLoading, setActiveMode, setSellerDraftApplication, user, userKey]);

  if (isLoading) return <SessionLoading />;
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (sellerCheck.userKey !== userKey || sellerCheck.status === "idle") {
    return <SessionLoading />;
  }
  if (sellerCheck.status === "error") {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 px-6 dark:bg-[#10151D]" role="alert">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900/60 dark:bg-[#1C222B]">
          <div className="grid size-14 place-items-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
            <AlertCircle size={28} aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">Seller status unavailable</h1>
            <p className="text-sm text-slate-600 dark:text-[#A1AAB8]">
              We couldn't verify your seller status. Refresh the page and try again.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Refresh page
          </button>
        </div>
      </div>
    );
  }
  if (sellerCheck.status !== "seller") {
    return <Navigate to="/seller/application" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#10151D] lg:flex-row">
      <SideBar seller={sellerCheck.seller} />
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        <Outlet context={{ seller: sellerCheck.seller }} />
      </main>
    </div>
  );
}

export function SellerDashboard() {
  const { seller } = useOutletContext();
  return (
    <section>
      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">Seller Console</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-[#F1F5F9]">Dashboard</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-[#A1AAB8]">
        Welcome to {seller?.store_name || "your store"}. Here is your store overview.
      </p>
    </section>
  );
}

export function SellerSection() {
  const { section } = useParams();
  const label = sectionLabels[section] || "Seller Console";
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F1F5F9]">{label}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-[#A1AAB8]">
        The {label.toLowerCase()} section is ready for its page content.
      </p>
    </section>
  );
}
