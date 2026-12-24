import { useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext.jsx';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';

function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [sellerDraftApplication, setSellerDraftApplication] = useState(null);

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
    isAuthenticated: Boolean(user),
    isLoading,
    setIsLoading,
    login,
    logout,
  }), [user, isLoading, sellerDraftApplication]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;
