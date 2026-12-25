import React, { useState } from 'react';
import WeatherLanding from './components/WeatherLanding';
import SignIn from './components/Auth/SignIn';
import SignUp from './components/Auth/SignUp';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing', 'signin', 'signup'

  const handleStart = () => {
    setCurrentScreen('signup');
  };

  // Authentication is a mock: there is no backend, and the form data is discarded.
  // Never log it, it contains the password.
  const handleSignInSubmit = () => {
    alert('Sign In successful (Mock)');
  };

  const handleSignUpSubmit = () => {
    alert('Account created successfully (Mock)');
    setCurrentScreen('signin');
  };

  return (
    <div className="h-full w-full">
      {currentScreen === 'landing' && (
        <WeatherLanding onStart={handleStart} onSignIn={() => setCurrentScreen('signin')} />
      )}

      {currentScreen === 'signin' && (
        <SignIn onSwitch={() => setCurrentScreen('signup')} onSubmit={handleSignInSubmit} />
      )}

      {currentScreen === 'signup' && (
        <SignUp onSwitch={() => setCurrentScreen('signin')} onSubmit={handleSignUpSubmit} />
      )}
    </div>
  );
}

export default App;
