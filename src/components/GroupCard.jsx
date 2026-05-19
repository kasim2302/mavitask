import React from 'react';

export default function GroupCard({ name, summary }) {
  return (
    <div className="bg-indigo-900 border border-indigo-700 p-6 rounded-lg shadow-md mb-4 hover:bg-indigo-800 transition-colors">
      <div className="flex items-center">
        {/* Simple Icon placeholder */}
        <div className="bg-indigo-500 text-white p-3 rounded-full mr-4 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        
        {/* Group Info */}
        <div>
          <h3 className="text-xl font-bold text-white">{name}</h3>
          <p className="text-indigo-200 mt-1">{summary}</p>
        </div>
      </div>
    </div>
  );
}
