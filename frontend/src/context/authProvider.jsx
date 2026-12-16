import { useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext.jsx';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = async (body) => {
    try {
      const res = await api.post('/user/login', body);
      setUser(res.data.user);
      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
      toast.success(err.response?.data?.message);
    }
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get('/user/check-auth');
        setUser(data.user);
        navigate('/');
      } catch (err) {
        console.log(err)
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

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
