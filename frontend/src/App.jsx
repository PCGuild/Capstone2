import { BrowserRouter, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { Toaster } from 'react-hot-toast';
import AuthProvider from './context/AuthProvider.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import DarkMode from './components/common/DarkMode.jsx';
import DarkModeProvider from './context/DarkModeProvider.jsx';
import DarkModeContext from './context/darkModeContext.jsx';

function AppContent() {
  const { pathname } = useLocation();
  const { isDark } = useContext(DarkModeContext);
  const hasBuyerNavigation = ['/', '/brands', '/cart', '/categories', '/messages', '/account', '/shop'].includes(pathname);

  return (
    <AuthProvider>
      <AppRoutes />
      {!hasBuyerNavigation && <DarkMode floating />}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: isDark ? '#1C222B' : '#fff',
            color: isDark ? '#F1F5F9' : '#080a0d',
            border: isDark ? '1px solid #303946' : undefined,
          },
        }}
      />
    </AuthProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <DarkModeProvider>
        <AppContent />
      </DarkModeProvider>
    </BrowserRouter>
  )
}


export default App
