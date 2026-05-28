import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import API from '../api/axios';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/sparepart', label: 'Spare Parts' },
  { to: '/stockin', label: 'Stock In' },
  { to: '/stockout', label: 'Stock Out' },
  { to: '/reports', label: 'Reports' },
];

export default function Navbar({ user, setUser }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await API.post('/auth/logout');
      setUser(null);
      navigate('/login');
    } catch {
      setUser(null);
      navigate('/login');
    }
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-800 to-purple-900 text-white flex items-center justify-between px-4 h-14 shadow-lg">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-lg hover:bg-white/10">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <Link to="/dashboard" className="text-lg font-bold">SIMS</Link>
        <div className="w-10" />
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={closeMobile} />
      )}

      <aside className={`fixed lg:sticky top-0 left-0 z-50 w-64 min-h-screen bg-gradient-to-b from-indigo-800 to-purple-900 text-white flex flex-col shadow-xl transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6 border-b border-white/10">
          <Link to="/dashboard" className="text-2xl font-bold tracking-tight">
            SIMS
          </Link>
          <p className="text-xs text-white/50 mt-1">Inventory Management</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMobile}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-white/15 text-white shadow-md'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-4 py-2 text-sm text-white/60 truncate">
            {user?.email}
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:bg-red-500/20 hover:text-red-300 transition"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
