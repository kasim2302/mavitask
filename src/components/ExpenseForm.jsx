import React, { useState } from 'react';

export default function ExpenseForm() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Expense Added!\nAmount: ${amount}\nDescription: ${description}\nDate: ${date}`);
    setAmount('');
    setDescription('');
    setDate('');
  };

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-white mb-2">Add Additional Expense</h2>
      <p className="text-gray-400 mb-6">Enter the details of the new expense below.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Amount */}
        <div className="flex flex-col">
          <label className="text-white font-medium mb-1">Amount (₹)</label>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="bg-gray-900 text-white border border-gray-600 rounded p-2 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col">
          <label className="text-white font-medium mb-1">Description</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="bg-gray-900 text-white border border-gray-600 rounded p-2 focus:outline-none focus:border-blue-500"
            rows="3"
            required
          ></textarea>
        </div>

        {/* Date */}
        <div className="flex flex-col">
          <label className="text-white font-medium mb-1">Date</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-gray-900 text-white border border-gray-600 rounded p-2 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2"
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}
