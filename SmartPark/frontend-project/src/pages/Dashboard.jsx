import { useState, useEffect, useCallback } from 'react';
import { FaCar, FaBox, FaWrench, FaCreditCard } from 'react-icons/fa';
import api from '../api/axios';

export default function Dashboard() {
  const [counts, setCounts] = useState({ cars: 0, packages: 0, servicePackages: 0, payments: 0 });

  const fetchCounts = useCallback(() => {
    api.get('/dashboard').then(res => {
      setCounts(res.data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    fetchCounts();
    const interval = setInterval(fetchCounts, 3000);
    window.addEventListener('focus', fetchCounts);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', fetchCounts);
    };
  }, [fetchCounts]);

  const stored = JSON.parse(sessionStorage.getItem('user') || '{}');
  const rawName = stored.email ? stored.email.split('@')[0].replace(/[._-]/g, ' ') : '';
  const parts = rawName.split(' ');
  const lastName = parts.length > 1 ? parts[1] : parts[0];
  const userName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();

  const cards = [
    { label: 'Total Cars', value: counts.cars, icon: FaCar, color: 'bg-blue-500' },
    { label: 'Total Packages', value: counts.packages, icon: FaBox, color: 'bg-green-500' },
    { label: 'Service Records', value: counts.servicePackages, icon: FaWrench, color: 'bg-orange-500' },
    { label: 'Total Payments', value: counts.payments, icon: FaCreditCard, color: 'bg-purple-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h2>
      <p className="text-gray-600 mb-6">
        Welcome{userName ? ` ${userName}` : ''}! This is the <strong>SmartPark Car Wash Sales Management System</strong> — your central hub for managing car registrations, service packages, payments, and daily reports. Use the sidebar to navigate between sections.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
            <div className={`w-14 h-14 ${card.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
              <card.icon />
            </div>
            <div>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
