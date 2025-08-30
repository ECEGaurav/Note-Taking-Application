

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignupPage1 from './pages/SignupPage';
import SignupPage2 from './pages/SignupPage2';
import WelcomePage from './pages/WelcomePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/signup" element={<SignupPage1 />} />
      <Route path="/signup-verify" element={<SignupPage2 />} />
      <Route path="/welcome" element={<WelcomePage />} />
      {/* Agar koi galat route ho to /signup pe redirect karna */}
      <Route path="*" element={<SignupPage1 />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}
