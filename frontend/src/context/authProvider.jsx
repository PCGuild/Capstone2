import { useCallback, useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext.jsx';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';

const ACTIVE_MODE_KEY = 'activeMode';

function getInitialActiveMode() {
  try {
    return window.localStorage.getItem(ACTIVE_MODE_KEY) === 'seller' ? 'seller' : 'buyer';
  } catch {
    return 'buyer';
  }
}

function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [sellerDraftApplication, setSellerDraftApplication] = useState(null);
  const [activeMode, setActiveModeState] = useState(getInitialActiveMode);

  const setActiveMode = useCallback((mode) => {
    if (mode !== 'buyer' && mode !== 'seller') return;

    setActiveModeState(mode);
    try {
      window.localStorage.setItem(ACTIVE_MODE_KEY, mode);
    } catch {
      // Keep the selected mode for this session if storage is unavailable.
    }
  }, []);

  const login = async (body) => {
    try {
      const res = await api.post('/users/login', body);
      setUser(res.data.user);
      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message);
    }
  }

  const logout = async () => {
    setIsLoading(true);
    const toastId = toast.loading('Logging out...');
    try {
      const res = await api.post('/users/logout');
      setUser(null);
      toast.success(res.data.message, {
        id: toastId
      });
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message, {
        id: toastId
      });
    }
    setIsLoading(false);
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get('/users/check-auth');
        setUser(data.user);
      } catch (err) {
        console.log(err)
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const value = useMemo(() => ({
    user,
    setUser,
    sellerDraftApplication,
    setSellerDraftApplication,
    activeMode,
    setActiveMode,
    isAuthenticated: Boolean(user),
    isLoading,
    setIsLoading,
    login,
    logout,
  }), [user, isLoading, sellerDraftApplication, activeMode, setActiveMode]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;
