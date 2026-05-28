import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/cars', label: 'Cars' },
  { to: '/packages', label: 'Packages' },
  { to: '/service-packages', label: 'ServicePackage' },
  { to: '/payments', label: 'Payment' },
  { to: '/reports', label: 'Reports' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.post('/auth/logout');
    sessionStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static z-30 w-64 bg-indigo-900 text-white min-h-screen transition-transform duration-200 flex flex-col`}>
        <div className="p-5 border-b border-indigo-700">
          <h1 className="text-xl font-bold">SmartPark</h1>
          <p className="text-indigo-300 text-sm">CWSMS</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-lg transition ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-200 hover:bg-indigo-800'}`
              }>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-indigo-700">
          <button onClick={handleLogout}
            className="flex items-center justify-center px-6 py-2 w-auto mx-auto rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition">
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white shadow-sm px-6 py-4 flex items-center gap-4">
          <button className="md:hidden text-lg px-3 py-1 bg-indigo-100 rounded" onClick={() => setSidebarOpen(!sidebarOpen)}>Menu</button>
          <h2 className="text-lg font-semibold text-gray-700">Car Wash Sales Management System</h2>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
        <footer className="bg-white border-t px-6 py-3 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SmartPark - Car Wash Sales Management System. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
