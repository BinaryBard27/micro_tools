import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Workstation from './components/Workstation';
import PrivacyGuard from './components/PrivacyGuard';
import { tools } from './utils/toolLogic';

function App() {
  const [activeToolId, setActiveToolId] = useState(tools[0].id);

  const activeTool = tools.find(t => t.id === activeToolId);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex">
      {/* Fixed Sidebar */}
      <Sidebar 
        tools={tools} 
        activeToolId={activeToolId} 
        onSelectTool={setActiveToolId} 
      />

      {/* Main Content Area */}
      <div className="ml-80 flex-1 flex flex-col h-screen relative overflow-hidden">
        {/* Top Header with Privacy Guard */}
        <header className="absolute top-0 right-0 p-6 z-10">
          <PrivacyGuard />
        </header>

        {/* Workstation Area */}
        <main className="flex-1 p-8 pt-24 h-full">
          <div className="max-w-7xl mx-auto h-full">
            <Workstation activeTool={activeTool} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
