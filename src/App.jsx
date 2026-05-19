import React, { useState } from 'react';
import GroupCard from './components/GroupCard';
import ExpenseForm from './components/ExpenseForm';
import SummaryModal from './components/SummaryModal';
import './index.css'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-gray-900 min-h-screen p-8 font-sans">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400">Manage your groups and expenses.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Expenses Summary
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Groups */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl font-bold text-white mb-4">Your Groups</h2>
          
          <GroupCard 
            name="CSK Cricket Team" 
            summary="Ticket fees, Ground maintenance, and Refreshments."
          />
          
          <GroupCard 
            name="Weekend Footballers" 
            summary="Turf booking, Tournament entry fees."
          />
        </div>

        {/* Right Side: Expense Form */}
        <div className="w-full lg:w-1/2">
          <ExpenseForm />
        </div>

      </div>

      {/* Modal */}
      <SummaryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </div>
  );
}

export default App;
