import { useContext, useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AlertCircle, LoaderCircle } from 'lucide-react';
import AuthContext from '../context/authContext.jsx';
import api from '../lib/axios.js';

function VerifyingAccount() {
  return (
    <div
      className="grid min-h-screen place-items-center px-6 select-none"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative grid size-14 place-items-center rounded-full bg-blue-50">
          <LoaderCircle className="size-7 animate-spin text-blue-600" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-slate-800">
            Just a moment...
          </h2>

          <p className="text-sm text-slate-500">
            Checking your account. This won't take long.
          </p>
        </div>
      </div>
    </div>
  )
}

function AuthenticatedRoute() {
  const { isAuthenticated, isLoading, user, setSellerDraftApplication } = useContext(AuthContext);
  const userKey = user?.user_id ?? user?.id ?? user?.email ?? null;
  const [sellerCheck, setSellerCheck] = useState({ userKey: null, status: 'idle' });

  useEffect(() => {
    if (isLoading || !isAuthenticated || !user) return undefined;

    let isActive = true;

    const fetchSellerData = async () => {
      try {
        const { data } = await api.get('/users/seller/fetch_data');
        if (isActive) {
          setSellerDraftApplication(data.isSeller ? null : data.user || null);
          setSellerCheck({
            userKey,
            status: data.isSeller ? 'seller' : 'buyer',
          });
        }
      } catch {
        if (isActive) setSellerCheck({ userKey, status: 'error' });
      }
    };

    fetchSellerData();
    return () => {
      isActive = false;
    };
  }, [isAuthenticated, isLoading, setSellerDraftApplication, user, userKey]);

  if (isLoading) {
    return (
      <VerifyingAccount />
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (sellerCheck.userKey !== userKey || sellerCheck.status === 'idle') {
    return (
      <VerifyingAccount />
    );
  }

  if (sellerCheck.status === 'error') {
    return (
      <div
        className="grid min-h-screen place-items-center px-6 select-none"
        role="alert"
      >
        <div className="flex max-w-md flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
          <div className="grid size-14 place-items-center rounded-full bg-red-100 text-red-600">
            <AlertCircle size={28} />
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-red-900">
              Something went wrong
            </h2>

            <p className="text-sm leading-relaxed text-red-700">
              We couldn't verify your seller status. Please refresh the page and try again.
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 active:scale-95"
          >
            Refresh page
          </button>
        </div>
      </div>
    );
  }

  if (sellerCheck.status === 'seller') {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
}

export default AuthenticatedRoute;
