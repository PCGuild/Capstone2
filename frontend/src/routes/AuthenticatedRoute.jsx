import { useContext, useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/authContext.jsx';
import api from '../lib/axios.js';

function AuthenticatedRoute() {
  const { isAuthenticated, isLoading, user } = useContext(AuthContext);
  const userKey = user?.user_id ?? user?.id ?? user?.email ?? null;
  const [sellerCheck, setSellerCheck] = useState({ userKey: null, status: 'idle' });

  useEffect(() => {
    if (isLoading || !isAuthenticated || !user) return undefined;

    let isActive = true;

    const checkSeller = async () => {
      try {
        const { data } = await api.get('/user/seller/fetch_data');
        if (isActive) {
          setSellerCheck({
            userKey,
            status: data.user ? 'seller' : 'buyer',
          });
        }
      } catch {
        if (isActive) setSellerCheck({ userKey, status: 'error' });
      }
    };

    checkSeller();
    return () => {
      isActive = false;
    };
  }, [isAuthenticated, isLoading, user, userKey]);

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-600" role="status">
        Checking your account...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (sellerCheck.userKey !== userKey || sellerCheck.status === 'idle') {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-600" role="status">
        Checking your account...
      </div>
    );
  }

  if (sellerCheck.status === 'error') {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center text-sm text-red-700" role="alert">
        We could not verify your seller status. Please refresh and try again.
      </div>
    );
  }

  if (sellerCheck.status === 'seller') {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
}

export default AuthenticatedRoute;
