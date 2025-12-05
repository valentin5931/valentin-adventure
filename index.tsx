import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ClassicResume from './components/ClassicResume';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const Root = () => {
  const [view, setView] = useState<'game' | 'resume'>('game');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#home') {
        setView('resume');
      } else {
        setView('game');
      }
    };

    // Initial check
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <React.StrictMode>
      {view === 'resume' ? <ClassicResume /> : <App />}
    </React.StrictMode>
  );
};

const root = ReactDOM.createRoot(rootElement);
root.render(<Root />);
