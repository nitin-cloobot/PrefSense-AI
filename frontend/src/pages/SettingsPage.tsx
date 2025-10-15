/**
 * Settings page component
 */
import { useState, useEffect } from 'react';
import { useAuth } from '@context/AuthContext';
import Input from '@components/common/Input';
import Button from '@components/common/Button';
import Modal from '@components/common/Modal';
import '@styles/components/SettingsPage.css';

const SettingsPage = () => {
  const { user, setApiKey, updateUser, loading, error, clearError } = useAuth();
  const [apiKey, setApiKeyValue] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize API key value
  useEffect(() => {
    if (user?.gemini_api_key) {
      setApiKeyValue(user.gemini_api_key);
    }
  }, [user]);
  
  // Handle API key submission
  const handleApiKeySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    try {
      setIsSubmitting(true);
      await setApiKey(apiKey);
      setShowApiKeyModal(false);
    } catch (err) {
      console.error('Failed to set API key:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Handle user data update
  const handleUserUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    try {
      setIsSubmitting(true);
      await updateUser({ email: user?.email || '' });
    } catch (err) {
      console.error('Failed to update user:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="settings-page">
      <div className="settings-container">
        <h1>Settings</h1>
        
        {error && (
          <div className="settings-error">
            {error}
          </div>
        )}
        
        <div className="settings-section">
          <h2>API Configuration</h2>
          <p>Configure your Gemini API key to enable AI chat functionality.</p>
          
          <div className="settings-item">
            <label>Gemini API Key</label>
            <div className="settings-item-content">
              <Input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKeyValue(e.target.value)}
                placeholder="Enter your Gemini API key"
                fullWidth
              />
              <Button 
                variant="primary" 
                onClick={() => setShowApiKeyModal(true)}
                disabled={loading}
              >
                {user?.gemini_api_key ? 'Update Key' : 'Set Key'}
              </Button>
            </div>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Account Information</h2>
          <p>Manage your account details and preferences.</p>
          
          <div className="settings-item">
            <label>Email</label>
            <Input
              type="email"
              value={user?.email || ''}
              disabled
              fullWidth
            />
          </div>
        </div>
        
        <div className="settings-section">
          <h2>About</h2>
          <p>PrefSense AI is a locally-runnable, web-based AI chat application that provides personalized and stateful conversational experiences.</p>
          <p>Version: 0.1.0</p>
        </div>
      </div>
      
      {/* API Key Modal */}
      <Modal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        title="Set Gemini API Key"
        size="medium"
      >
        <form onSubmit={handleApiKeySubmit}>
          <div className="modal-form-group">
            <label htmlFor="api-key">Gemini API Key</label>
            <Input
              id="api-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKeyValue(e.target.value)}
              placeholder="Enter your Gemini API key"
              fullWidth
              required
            />
            <p className="modal-help-text">
              You can get your API key from the <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>.
            </p>
          </div>
          
          <div className="modal-actions">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => setShowApiKeyModal(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Setting...' : 'Set Key'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SettingsPage;
