import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalParts: 0,
    totalStockIn: 0,
    totalStockOut: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [partsRes, stockInRes, stockOutRes] = await Promise.all([
        API.get('/spareparts'),
        API.get('/stockin'),
        API.get('/stockout'),
      ]);

      const totalStockIn = stockInRes.data.reduce((sum, s) => sum + s.stockInQuantity, 0);
      const totalStockOut = stockOutRes.data.reduce((sum, s) => sum + s.stockOutQuantity, 0);

      setStats({
        totalParts: partsRes.data.length,
        totalStockIn,
        totalStockOut,
      });
    } catch {
      setStats({ totalParts: 0, totalStockIn: 0, totalStockOut: 0 });
    }
  };

  const cards = [
    {
      label: 'Spare Parts',
      value: stats.totalParts,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: 'from-indigo-500 to-indigo-600',
      bgLight: 'bg-indigo-50',
      textColor: 'text-indigo-600',
    },
    {
      label: 'Stock In',
      value: stats.totalStockIn,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      color: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      label: 'Stock Out',
      value: stats.totalStockOut,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      ),
      color: 'from-orange-500 to-orange-600',
      bgLight: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to SIMS - Stock Inventory Management System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${c.bgLight} ${c.textColor} flex items-center justify-center`}>
                {c.icon}
              </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">{c.label}</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
