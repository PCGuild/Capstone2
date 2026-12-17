import { useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext.jsx';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';

function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const login = async (body) => {
    try {
      const res = await api.post('/user/login', body);
      setUser(res.data.user);
      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message);
    }
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get('/user/check-auth');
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
    isAuthenticated: Boolean(user),
    isLoading,
    setIsLoading,
    login,
    logout: () => setUser(null),
  }), [user, isLoading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;
