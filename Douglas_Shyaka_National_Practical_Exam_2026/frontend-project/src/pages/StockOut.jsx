import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function StockOut() {
  const [form, setForm] = useState({ sparePartId: '', stockOutQuantity: '', stockOutUnitPrice: '', stockOutTotalPrice: '', stockOutDate: new Date().toISOString().split('T')[0] });
  const [parts, setParts] = useState([]);
  const [stockOuts, setStockOuts] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadParts();
    loadStockOuts();
  }, []);

  const loadParts = async () => {
    try {
      const res = await API.get('/spareparts');
      setParts(res.data);
    } catch {
      setParts([]);
    }
  };

  const loadStockOuts = async () => {
    try {
      const res = await API.get('/stockout');
      setStockOuts(res.data);
    } catch {
      setStockOuts([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    if (name === 'stockOutQuantity' || name === 'stockOutUnitPrice') {
      const qty = Number(updated.stockOutQuantity) || 0;
      const price = Number(updated.stockOutUnitPrice) || 0;
      updated.stockOutTotalPrice = (qty * price).toString();
    }
    setForm(updated);
  };

  const resetForm = () => {
    setForm({ sparePartId: '', stockOutQuantity: '', stockOutUnitPrice: '', stockOutTotalPrice: '', stockOutDate: new Date().toISOString().split('T')[0] });
    setEditing(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        sparePartId: form.sparePartId,
        stockOutQuantity: Number(form.stockOutQuantity),
        stockOutUnitPrice: Number(form.stockOutUnitPrice),
        stockOutTotalPrice: Number(form.stockOutTotalPrice),
        stockOutDate: form.stockOutDate
      };

      if (editing) {
        await API.put(`/stockout/${editing}`, payload);
        setMessage({ type: 'success', text: 'Stock out updated successfully!' });
      } else {
        await API.post('/stockout', payload);
        setMessage({ type: 'success', text: 'Stock out recorded successfully!' });
      }
      resetForm();
      loadParts();
      loadStockOuts();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Operation failed.' });
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await API.get(`/stockout/${id}`);
      const s = res.data;
      setForm({
        sparePartId: s.sparePartId?._id || s.sparePartId,
        stockOutQuantity: s.stockOutQuantity.toString(),
        stockOutUnitPrice: s.stockOutUnitPrice.toString(),
        stockOutTotalPrice: s.stockOutTotalPrice.toString(),
        stockOutDate: new Date(s.stockOutDate).toISOString().split('T')[0]
      });
      setEditing(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setMessage({ type: 'error', text: 'Failed to load record.' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this stock out record?')) return;
    try {
      await API.delete(`/stockout/${id}`);
      setMessage({ type: 'success', text: 'Stock out record deleted!' });
      loadParts();
      loadStockOuts();
    } catch {
      setMessage({ type: 'error', text: 'Failed to delete record.' });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Stock Out Management</h1>
        <p className="text-gray-500 text-sm">Record spare parts taken out of stock</p>
      </div>

      {message.text && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            {editing ? 'Update Stock Out' : 'Record Stock Out'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">Spare Part</label>
                <select name="sparePartId" value={form.sparePartId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required>
                  <option value="">Select a spare part</option>
                  {parts.map((p) => (
                    <option key={p._id} value={p._id}>{p.name} - {p.category} (Stock: {p.quantity})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Quantity</label>
                <input type="number" name="stockOutQuantity" value={form.stockOutQuantity} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required min="1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Unit Price (RWF)</label>
                <input type="number" name="stockOutUnitPrice" value={form.stockOutUnitPrice} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required min="0" step="0.01" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Total Price (RWF)</label>
                <input type="number" name="stockOutTotalPrice" value={form.stockOutTotalPrice} className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
                <input type="date" name="stockOutDate" value={form.stockOutDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-red-700 transition">
                {editing ? 'Update Record' : 'Record Stock Out'}
              </button>
              {editing && (
                <button type="button" onClick={resetForm} className="py-2.5 px-6 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Stock Out Records</h2>
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Part</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Qty</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Total</th>
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Date</th>
                  <th className="text-center px-3 py-2 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {stockOuts.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-400">No stock out records</td></tr>
                ) : (
                  stockOuts.map((s) => (
                    <tr key={s._id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-800">{s.sparePartId?.name || 'Unknown'}</td>
                      <td className="px-3 py-2 text-right text-gray-800 font-medium">-{s.stockOutQuantity}</td>
                      <td className="px-3 py-2 text-right text-gray-600">{s.stockOutTotalPrice?.toLocaleString()}</td>
                      <td className="px-3 py-2 text-gray-500">{new Date(s.stockOutDate).toLocaleDateString()}</td>
                      <td className="px-3 py-2 text-center">
                        <button onClick={() => handleEdit(s._id)} className="text-indigo-600 hover:text-indigo-800 mr-2 font-medium">Edit</button>
                        <button onClick={() => handleDelete(s._id)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                      </td>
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
