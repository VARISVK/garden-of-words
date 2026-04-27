import React, { useState } from 'react';
import WeatherLanding from './components/WeatherLanding';
import SignIn from './components/Auth/SignIn';
import SignUp from './components/Auth/SignUp';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing', 'signin', 'signup'

  const handleStart = () => {
    setCurrentScreen('signup');
  };

  const handleSignInSubmit = (data) => {
    console.log("Sign In data:", data);
    alert("Sign In successful (Mock)");
  };

  const handleSignUpSubmit = (data) => {
    console.log("Sign Up data:", data);
    alert("Account created successfully (Mock)");
    setCurrentScreen('signin');
  };

  return (
    <div className="h-full w-full">
      {currentScreen === 'landing' && (
        <WeatherLanding onStart={handleStart} />
      )}
      
      {currentScreen === 'signin' && (
        <SignIn 
          onSwitch={() => setCurrentScreen('signup')} 
          onSubmit={handleSignInSubmit} 
        />
      )}

      {currentScreen === 'signup' && (
        <SignUp 
          onSwitch={() => setCurrentScreen('signin')} 
          onSubmit={handleSignUpSubmit} 
        />
      )}
    </div>
  );
}

export default App;
