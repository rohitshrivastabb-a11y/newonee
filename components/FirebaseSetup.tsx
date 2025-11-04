import React, { useState } from 'react';
import { FirebaseConfig } from '../firebase';

interface FirebaseSetupProps {
  onConfigured: (config: FirebaseConfig) => void;
  onLogout: () => void;
}

export const FirebaseSetup: React.FC<FirebaseSetupProps> = ({ onConfigured, onLogout }) => {
  const [config, setConfig] = useState<FirebaseConfig>({
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({
      ...config,
      [e.target.name]: e.target.value.trim(),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(config).some(v => !v)) {
      setError('All fields are required.');
      return;
    }
    setError('');
    onConfigured(config);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-cream-50 dark:bg-gray-900">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl animate-scale-in">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Firebase Configuration
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            To enable cloud data sync, please enter your Firebase project configuration.
            This is a one-time setup.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {Object.keys(config).map(key => (
            <div key={key}>
              <label htmlFor={key} className="block text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
              <input
                id={key}
                name={key}
                type="text"
                required
                value={config[key as keyof FirebaseConfig]}
                onChange={handleChange}
                className="mt-1 w-full px-3 py-2 bg-cream-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-royal-500"
              />
            </div>
          ))}
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 rounded-lg font-bold text-white bg-royal-600 hover:bg-royal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-500"
            >
              Save Configuration & Connect
            </button>
          </div>
        </form>

        <div className="text-xs text-gray-500 dark:text-gray-400 pt-2 text-center">
            <p>You can find these details in your Firebase project settings under "General".</p>
            <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-royal-600 hover:underline">Go to Firebase Console</a>
            <span className="mx-2">|</span>
            <button onClick={onLogout} className="text-red-500 hover:underline">Logout</button>
        </div>
      </div>
    </div>
  );
};
