/**
 * 404 Not Found page component
 */
import { Link } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import '@styles/components/NotFoundPage.css';

const NotFoundPage = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        
        {isAuthenticated ? (
          <Link to="/" className="not-found-button">Go to Dashboard</Link>
        ) : (
          <Link to="/login" className="not-found-button">Go to Login</Link>
        )}
      </div>
    </div>
  );
};

export default NotFoundPage;
