import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Signal, Wifi, Battery } from 'lucide-react';
import { clsx } from 'clsx';

// Import Pages
import Splash from './pages/Splash';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewQuote from './pages/NewQuote';
import MyQuotes from './pages/MyQuotes';
import QuoteDetail from './pages/QuoteDetail';
import Profile from './pages/Profile';

// Mobile Frame Mockup Wrapper for premium desktop display
const MobileFrame = ({ children }) => {
  const location = useLocation();
  const isSplash = location.pathname === '/' || location.pathname === '/splash';

  // Standard demo time
  const timeStr = "9:41";

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-slate-950 p-4 overflow-hidden relative">
      {/* Background ambient lighting/glows */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_70%)] pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none"></div>

      {/* Main iPhone device container */}
      <div className="relative w-[390px] h-[844px] bg-[#1e293b] rounded-[52px] p-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-slate-800/80 flex flex-col overflow-hidden select-none animate-fade-in">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-50 flex items-center justify-center shadow-inner">
          <div className="absolute right-4 w-2 h-2 rounded-full bg-slate-900 border border-slate-800/40"></div>
        </div>

        {/* Top Status Bar (Time, Wifi, Signal, Battery) */}
        <div className={clsx(
          "absolute top-[26px] left-[26px] right-[26px] h-9 px-4 flex items-center justify-between z-50 text-[11px] font-bold tracking-tight select-none pointer-events-none transition-colors duration-300",
          isSplash ? "text-white/95" : "text-slate-800"
        )}>
          {/* Left: Time */}
          <span>{timeStr}</span>
          
          {/* Right: Status Icons */}
          <div className="flex items-center gap-1.5">
            <Signal size={12} strokeWidth={2.5} />
            <Wifi size={12} strokeWidth={2.5} />
            <Battery size={13} strokeWidth={2.5} />
          </div>
        </div>

        {/* Phone screen canvas */}
        <div className="w-full h-full bg-bg-gray rounded-[40px] overflow-hidden flex flex-col relative pt-[54px] shadow-inner">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className={clsx(
          "absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[130px] h-[4.5px] rounded-full z-50 pointer-events-none transition-colors duration-300",
          isSplash ? "bg-white/40" : "bg-slate-800/30"
        )}></div>

      </div>
    </div>
  );
};

// Route controller that enforces authentication check
const AppRoutes = () => {
  const { user } = useApp();

  return (
    <Routes>
      <Route path="/splash" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/splash" replace />} />
      <Route path="/new-quote" element={user ? <NewQuote /> : <Navigate to="/splash" replace />} />
      <Route path="/my-quotes" element={user ? <MyQuotes /> : <Navigate to="/splash" replace />} />
      <Route path="/quote/:id" element={user ? <QuoteDetail /> : <Navigate to="/splash" replace />} />
      <Route path="/profile" element={user ? <Profile /> : <Navigate to="/splash" replace />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <MobileFrame>
          <AppRoutes />
        </MobileFrame>
      </Router>
    </AppProvider>
  );
}

export default App;
