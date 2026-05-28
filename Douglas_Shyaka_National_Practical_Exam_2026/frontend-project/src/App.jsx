import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import API from './api/axios';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SparePart from './pages/SparePart';
import StockIn from './pages/StockIn';
import StockOut from './pages/StockOut';
import Reports from './pages/Reports';

function ProtectedRoute({ children, user }) {
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/auth/me')
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {user && <Navbar user={user} setUser={setUser} />}
      <main className="flex-1 overflow-auto flex flex-col lg:pt-0 pt-14">
      <div className="flex-1">
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login setUser={setUser} />} />
        <Route path="/" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
        <Route path="/sparepart" element={<ProtectedRoute user={user}><SparePart /></ProtectedRoute>} />
        <Route path="/stockin" element={<ProtectedRoute user={user}><StockIn /></ProtectedRoute>} />
        <Route path="/stockout" element={<ProtectedRoute user={user}><StockOut /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute user={user}><Reports /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      </Routes>
      </div>
      {user && (
        <footer className="text-center py-4 text-xs text-gray-400 border-t border-gray-200">
          &copy; {new Date().getFullYear()} SIMS - Stock Inventory Management System. SmartPark - Rubavu District, Western Province
        </footer>
      )}
      </main>
    </div>
  );
}

export default App;
