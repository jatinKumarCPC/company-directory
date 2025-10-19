import React from 'react';
import { CompanyProvider } from './context/CompanyProvider'; // Import from CompanyProvider
import CompanyDirectory from './components/CompanyDirectory';
import './styles/global.css';

function App() {
  return (
    <CompanyProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Companies Directory
            </h1>
            <p className="text-gray-600 mt-1">
              Discover and filter through our network of companies
            </p>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CompanyDirectory />
        </main>
      </div>
    </CompanyProvider>
  );
}

export default App;