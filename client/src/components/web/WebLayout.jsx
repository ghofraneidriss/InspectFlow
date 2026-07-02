import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

/**
 * WebLayout — desktop shell that wraps the main content area.
 * Provides a left sidebar and a top bar, with the page content
 * filling the remaining space in a scrollable main panel.
 * Layout switching is handled by LayoutContext (no props needed here).
 */
const WebLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-screen flex bg-slate-50 overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right: TopBar + Scrollable Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default WebLayout;
