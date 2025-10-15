import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@context/AuthContext';
import { ChatProvider } from '@context/ChatContext';

// Import layouts
import Layout from '@components/layout/Layout';

// Import pages
import LoginPage from '@pages/LoginPage';
import SignupPage from '@pages/SignupPage';
import ChatPage from '@pages/ChatPage';
import SettingsPage from '@pages/SettingsPage';
import NotFoundPage from '@pages/NotFoundPage';

// Import components
import AuthGuard from '@components/auth/AuthGuard';

const App = () => {
  return (
    <AuthProvider>
      <ChatProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Protected routes */}
          <Route element={<AuthGuard><Layout /></AuthGuard>}>
            <Route path="/" element={<ChatPage />} />
            <Route path="/chat/:chatId" element={<ChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          
          {/* 404 route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </ChatProvider>
    </AuthProvider>
  );
};

export default App;
