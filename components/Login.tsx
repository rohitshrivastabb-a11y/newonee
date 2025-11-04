
import React, { useEffect, useRef } from 'react';
import { User } from '../types.ts';
import { GOOGLE_CLIENT_ID } from '../config.ts';
import { jwtDecode } from 'jwt-decode';

// Define the type for the decoded JWT payload from Google
interface GoogleJwtPayload {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

// Augment the window object to include the google accounts library
declare global {
  interface Window {
    google: any;
  }
}

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const signInButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This function attempts to initialize Google Sign-In
    const initializeGsi = () => {
      // Check if the Google script has loaded and the button element is in the DOM
      if (window.google && GOOGLE_CLIENT_ID && signInButtonRef.current) {
        // Initialize the Google Identity Services client
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response: any) => {
            // Decode the JWT credential returned on successful sign-in
            const userObject = jwtDecode<GoogleJwtPayload>(response.credential);
            
            // Create a user object that matches our application's User type
            const loggedInUser: User = {
              id: userObject.sub,
              name: userObject.name,
              email: userObject.email,
              picture: userObject.picture,
            };
            onLoginSuccess(loggedInUser);
          },
        });

        // Render the "Sign in with Google" button
        window.google.accounts.id.renderButton(
          signInButtonRef.current,
          { theme: 'outline', size: 'large', text: 'signin_with', shape: 'rectangular' } 
        );
        
        // Optional: Display the One Tap prompt for returning users
        window.google.accounts.id.prompt();
      } else {
        // If the script isn't loaded yet or the element isn't ready,
        // try again in 100ms. This polling mechanism resolves the
        // race condition where the React component renders before
        // the external Google script is fully loaded.
        setTimeout(initializeGsi, 100);
      }
    };
    
    // Start the initialization process
    initializeGsi();

  }, [onLoginSuccess]);


  return (
    <div className="flex items-center justify-center min-h-screen bg-cream-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl text-center animate-scale-in">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Welcome to Showroom Billing
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Please sign in with Google to continue.
          </p>
        </div>
        
        {/* Container for the Google Sign-In button */}
        <div ref={signInButtonRef} className="flex justify-center"></div>

        {!GOOGLE_CLIENT_ID && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 text-left text-sm" role="alert">
            <p className="font-bold">Configuration Error: Google Client ID is Missing</p>
             <p className="mt-2">
                The application is not configured correctly for Google Sign-In. If you are the developer, please add the Google Client ID to your Vercel project's environment variables.
            </p>
             <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong>Variable Name:</strong> <code className="bg-red-200 text-red-900 px-1 rounded">VITE_GOOGLE_CLIENT_ID</code></li>
                <li><strong>Variable Value:</strong> Your actual Google Client ID</li>
            </ul>
          </div>
        )}

        <p className="text-xs text-gray-500 dark:text-gray-400 pt-4">
          &copy; {new Date().getFullYear()} Clothing Showroom. All rights reserved.
        </p>
      </div>
    </div>
  );
};