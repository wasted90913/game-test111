import React, { useState } from 'react';
import { DecryptionTab } from './components/DecryptionTab';
import { MessageManipulationTab } from './components/MessageManipulationTab';
import { ServerEndpointsTab } from './components/ServerEndpointsTab';
import { CommandIdLookupTab } from './components/CommandIdLookupTab';

enum Tab {
  Decryption = 'Decryption',
  MessageManipulation = 'Message Manipulation',
  ServerEndpoints = 'Server Endpoints',
  CommandIdLookup = 'Command ID Lookup',
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Decryption);

  const renderTabContent = () => {
    switch (activeTab) {
      case Tab.Decryption:
        return <DecryptionTab />;
      case Tab.MessageManipulation:
        return <MessageManipulationTab />;
      case Tab.ServerEndpoints:
        return <ServerEndpointsTab />;
      case Tab.CommandIdLookup:
        return <CommandIdLookupTab />;
      default:
        return <DecryptionTab />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="mb-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-800 tracking-tight">
          Game Crypto Auditor
        </h1>
        <p className="mt-2 text-md sm:text-lg text-gray-600">
          Analyze and manipulate game network traffic.
        </p>
      </header>

      <nav className="sticky top-0 z-10 bg-gray-100 pb-4">
        <ul className="flex flex-wrap justify-center gap-2 sm:gap-4 border-b border-gray-300 pb-4">
          {Object.values(Tab).map((tab) => (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-medium rounded-lg transition-all duration-200 ease-in-out
                  ${activeTab === tab
                    ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-800'
                  }`}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main className="flex-grow mt-6 max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8">
          {renderTabContent()}
        </div>
      </main>

      <footer className="mt-8 text-center text-gray-500 text-sm">
        &copy; 2024 Game Crypto Auditor. All rights reserved. For educational and auditing purposes only.
      </footer>
    </div>
  );
}

export default App;