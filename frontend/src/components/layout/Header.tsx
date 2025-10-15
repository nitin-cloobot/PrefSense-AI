/**
 * Header component for the application
 */
import { Link } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import Button from '@components/common/Button';
import '@styles/components/Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="header-logo">
          PrefSense AI
        </Link>
        
        <nav className="header-nav">
          <Link to="/" className="header-nav-link">Chats</Link>
          <Link to="/settings" className="header-nav-link">Settings</Link>
        </nav>
        
        <div className="header-user">
          <span className="header-user-email">{user?.email}</span>
          <Button 
            variant="text" 
            size="small" 
            onClick={logout}
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
