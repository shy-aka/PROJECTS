import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function StockIn() {
  const [form, setForm] = useState({ sparePartId: '', stockInQuantity: '', stockInDate: new Date().toISOString().split('T')[0] });
  const [parts, setParts] = useState([]);
  const [stockIns, setStockIns] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadParts();
    loadStockIns();
  }, []);

  const loadParts = async () => {
    try {
      const res = await API.get('/spareparts');
      setParts(res.data);
    } catch {
      setParts([]);
    }
  };

  const loadStockIns = async () => {
    try {
      const res = await API.get('/stockin');
      setStockIns(res.data);
    } catch {
      setStockIns([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/stockin', {
        sparePartId: form.sparePartId,
        stockInQuantity: Number(form.stockInQuantity),
        stockInDate: form.stockInDate
      });
      setMessage({ type: 'success', text: 'Stock added successfully!' });
      setForm({ sparePartId: '', stockInQuantity: '', stockInDate: new Date().toISOString().split('T')[0] });
      loadParts();
      loadStockIns();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to add stock.' });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Stock In Management</h1>
        <p className="text-gray-500 text-sm">Record incoming stock for spare parts</p>
      </div>

      {message.text && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Stock In</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Spare Part</label>
              <select name="sparePartId" value={form.sparePartId} onChange={(e) => setForm({ ...form, sparePartId: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required>
                <option value="">Select a spare part</option>
                {parts.map((p) => (
                  <option key={p._id} value={p._id}>{p.name} - {p.category} (Stock: {p.quantity})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Quantity</label>
              <input type="number" name="stockInQuantity" value={form.stockInQuantity} onChange={(e) => setForm({ ...form, stockInQuantity: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required min="1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
              <input type="date" name="stockInDate" value={form.stockInDate} onChange={(e) => setForm({ ...form, stockInDate: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
            </div>
            <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium rounded-lg hover:from-emerald-600 hover:to-teal-700 transition">
              Add Stock In
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Stock In History</h2>
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Part</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Qty</th>
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {stockIns.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-8 text-gray-400">No stock in records</td></tr>
                ) : (
                  stockIns.map((s) => (
                    <tr key={s._id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-800">{s.sparePartId?.name || 'Unknown'}</td>
                      <td className="px-3 py-2 text-right text-gray-800 font-medium">+{s.stockInQuantity}</td>
                      <td className="px-3 py-2 text-gray-500">{new Date(s.stockInDate).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
