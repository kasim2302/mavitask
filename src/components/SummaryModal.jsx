import React from 'react';

export default function SummaryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      
      {/* Background Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-75"
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="bg-gray-800 border border-gray-700 w-full max-w-md p-6 rounded-lg shadow-xl z-10 mx-4">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-700">
          <h3 className="text-2xl font-bold text-white">Expenses Summary</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white font-bold text-xl"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="my-6">
          <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg text-center">
            <p className="text-gray-400 font-medium mb-2">Total Amount Spent</p>
            <p className="text-4xl font-bold text-blue-500">₹24,500</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-4 border-t border-gray-700">
          <button 
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded"
          >
            Close
          </button>
        </div>
        
      </div>
    </div>
  );
}
