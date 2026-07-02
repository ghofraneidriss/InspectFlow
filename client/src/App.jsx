import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LayoutProvider, useLayout } from './context/LayoutContext';
import { Signal, Wifi, Battery, Monitor } from 'lucide-react';
import { clsx } from 'clsx';

// Mobile Pages
import Splash from './pages/Splash';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewQuote from './pages/NewQuote';
import MyQuotes from './pages/MyQuotes';
import QuoteDetail from './pages/QuoteDetail';
import Profile from './pages/Profile';

// Web Pages
import WebSplash from './pages/web/WebSplash';
import WebLogin from './pages/web/WebLogin';
import WebRegister from './pages/web/WebRegister';
import WebDashboard from './pages/web/WebDashboard';
import WebMyQuotes from './pages/web/WebMyQuotes';
import WebNewQuote from './pages/web/WebNewQuote';
import WebQuoteDetail from './pages/web/WebQuoteDetail';
import WebProfile from './pages/web/WebProfile';

// Web Layout Shell
import WebLayout from './components/web/WebLayout';

/* ─────────────────────────────────────────────
   iPhone Mockup Frame — shown in mobile mode
───────────────────────────────────────────── */
const MobileFrame = ({ children }) => {
  const { switchToWeb } = useLayout();
  const location = useLocation();
  const isSplash = location.pathname === '/' || location.pathname === '/splash';
  const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen w-screen flex flex-col items-center justify-center bg-slate-950 overflow-hidden relative select-none">
      {/* Ambient background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.07),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none" />

      {/* "Switch to Web Layout" pill — floats above the phone */}
      <button
        onClick={switchToWeb}
        className="relative z-50 mb-5 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-semibold backdrop-blur-sm hover:bg-white/10 hover:text-white/90 hover:border-white/20 transition-all duration-200 group cursor-pointer"
        title="Passer à la vue Web"
      >
        <Monitor size={14} className="group-hover:text-blue-400 transition-colors" />
        Passer à la vue Web
        <span className="ml-1 px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-bold tracking-wide">NOUVEAU</span>
      </button>

      {/* iPhone Device */}
      <div className="relative w-[390px] h-[844px] bg-[#1e293b] rounded-[52px] p-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-slate-800/80 flex flex-col overflow-hidden animate-fade-in">

        {/* Dynamic Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-50 flex items-center justify-center shadow-inner">
          <div className="absolute right-4 w-2 h-2 rounded-full bg-slate-900 border border-slate-800/40" />
        </div>

        {/* Status Bar */}
        <div className={clsx(
          'absolute top-[26px] left-[26px] right-[26px] h-9 px-4 flex items-center justify-between z-50 text-[11px] font-bold tracking-tight pointer-events-none transition-colors duration-300',
          isSplash ? 'text-white/95' : 'text-slate-800'
        )}>
          <span>{timeStr}</span>
          <div className="flex items-center gap-1.5">
            <Signal size={12} strokeWidth={2.5} />
            <Wifi size={12} strokeWidth={2.5} />
            <Battery size={13} strokeWidth={2.5} />
          </div>
        </div>

        {/* Screen Content */}
        <div className="w-full h-full bg-bg-gray rounded-[40px] overflow-hidden flex flex-col relative pt-[54px] shadow-inner">
          {children}
        </div>

        {/* Home Indicator */}
        <div className={clsx(
          'absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[130px] h-[4.5px] rounded-full z-50 pointer-events-none transition-colors duration-300',
          isSplash ? 'bg-white/40' : 'bg-slate-800/30'
        )} />
      </div>

      {/* Bottom label */}
      <p className="mt-4 text-slate-600 text-[10px] font-semibold tracking-widest uppercase">
        InspectFlow · Vue Mobile
      </p>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Mobile Routes (always mobile pages)
───────────────────────────────────────────── */
const MobileRoutes = () => {
  const { user } = useApp();
  return (
    <Routes>
      <Route path="/splash" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/splash" replace />} />
      <Route path="/new-quote" element={user ? <NewQuote /> : <Navigate to="/splash" replace />} />
      <Route path="/my-quotes" element={user ? <MyQuotes /> : <Navigate to="/splash" replace />} />
      <Route path="/quote/:id" element={user ? <QuoteDetail /> : <Navigate to="/splash" replace />} />
      <Route path="/profile" element={user ? <Profile /> : <Navigate to="/splash" replace />} />
      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
};

/* ─────────────────────────────────────────────
   Web Routes (web pages inside WebLayout)
───────────────────────────────────────────── */
const WebRoutes = () => {
  const { user } = useApp();
  return (
    <Routes>
      <Route path="/splash" element={<WebSplash />} />
      <Route path="/login" element={<WebLogin />} />
      <Route path="/register" element={<WebRegister />} />
      <Route path="/dashboard" element={user ? <WebLayout><WebDashboard /></WebLayout> : <Navigate to="/splash" replace />} />
      <Route path="/new-quote" element={user ? <WebLayout><WebNewQuote /></WebLayout> : <Navigate to="/splash" replace />} />
      <Route path="/my-quotes" element={user ? <WebLayout><WebMyQuotes /></WebLayout> : <Navigate to="/splash" replace />} />
      <Route path="/quote/:id" element={user ? <WebLayout><WebQuoteDetail /></WebLayout> : <Navigate to="/splash" replace />} />
      <Route path="/profile" element={user ? <WebLayout><WebProfile /></WebLayout> : <Navigate to="/splash" replace />} />
      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
};

/* ─────────────────────────────────────────────
   AppShell — Reads layout mode from context
───────────────────────────────────────────── */
const AppShell = () => {
  const { isWebMode } = useLayout();

  if (isWebMode) {
    return <WebRoutes />;
  }

  return (
    <MobileFrame>
      <MobileRoutes />
    </MobileFrame>
  );
};

/* ─────────────────────────────────────────────
   App Root
───────────────────────────────────────────── */
function App() {
  return (
    <LayoutProvider>
      <AppProvider>
        <Router>
          <AppShell />
        </Router>
      </AppProvider>
    </LayoutProvider>
  );
}

export default App;
