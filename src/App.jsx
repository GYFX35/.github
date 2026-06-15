import './App.css';
import TopicInput from './components/TopicInput';
import React, { useState, useEffect } from 'react';
import { generateScript } from './services/aiService'; // Import the service
import ScriptDisplay from './components/ScriptDisplay'; // Import the ScriptDisplay component
import CameraCapture from './components/CameraCapture';
import Login from './components/Login';
import Signup from './components/Signup';
import PaymentSecurity from './components/PaymentSecurity';
import GlobalMap from './components/GlobalMap';

function App() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(null); // 'login' or 'signup'
  const [topic, setTopic] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const [scriptContent, setScriptContent] = useState(''); // This will now hold HTML from Quill
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/status');
        const data = await response.json();
        if (data.authenticated) {
          setUser(data.user);
        }
      } catch (err) {
        console.error('Error checking auth status', err);
      }
    };
    checkAuth();
  }, []);

  const handleLoginSuccess = (username) => {
    setUser(username);
    setShowAuth(null);
  };

  const handleSignupSuccess = () => {
    setShowAuth('login');
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  const handleCapture = (imageData) => {
    setCapturedImage(imageData);
  };

  const handleClearCapture = () => {
    setCapturedImage(null);
  };

  const handleScriptEditorChange = (content, delta, source, editor) => {
    // content is the new HTML content of the editor
    // We can add debouncing here later if performance becomes an issue
    setScriptContent(content);
  };

  const handleTopicSubmit = async (submittedTopic) => {
    setTopic(submittedTopic);
    setScriptContent(''); // Clear previous script
    setError(null); // Clear previous errors
    setIsLoading(true);

    try {
      const script = await generateScript(submittedTopic, capturedImage);
      setScriptContent(script);
    } catch (err) {
      setError(err.message || 'Failed to generate script.');
      setScriptContent(''); // Ensure no stale script is shown
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <nav className="app-nav">
        <div className="nav-logo">AI Nexus Platform</div>
        <div className="nav-links">
          {user ? (
            <>
              <span className="user-welcome">Welcome, {user}</span>
              <button onClick={handleLogout} className="nav-button">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setShowAuth('login')} className="nav-button">Login</button>
              <button onClick={() => setShowAuth('signup')} className="nav-button">Sign Up</button>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        {showAuth === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
        {showAuth === 'signup' && <Signup onSignupSuccess={handleSignupSuccess} />}

        {!showAuth && (
          <>
            <h1>AI Video Content Generator</h1>
            <TopicInput onSubmitTopic={handleTopicSubmit} />

            <CameraCapture onCapture={handleCapture} onClear={handleClearCapture} />

            {isLoading && <p className="loading-message">Generating script, please wait...</p>}

            {error && <p className="error-message">Error: {error}</p>}

            {topic && !isLoading && !error && (
              <div className="submitted-topic-display">
                <p>Chosen topic: <strong>{topic}</strong></p>
              </div>
            )}

            {scriptContent && !isLoading && !error && (
               <ScriptDisplay scriptContent={scriptContent} onScriptChange={handleScriptEditorChange} />
            )}

            {user && <PaymentSecurity />}

            <GlobalMap />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
