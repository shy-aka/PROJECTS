import { useState, useEffect } from 'react';
import API from '../api/axios';

const categories = [
  'Engine Parts',
  'Electrical Parts',
  'Body Parts',
  'Brake System',
  'Suspension & Steering',
  'Transmission',
  'Cooling System',
  'Exhaust System',
  'Filters & Fluids',
  'Tires & Wheels',
  'Interior Parts',
  'Lighting',
  'Tools & Accessories',
];

export default function SparePart() {
  const [form, setForm] = useState({ name: '', category: '', quantity: '', unitPrice: '', totalPrice: '' });
  const [parts, setParts] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadParts();
  }, []);

  const loadParts = async () => {
    try {
      const res = await API.get('/spareparts');
      setParts(res.data);
    } catch {
      setParts([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    if (name === 'quantity' || name === 'unitPrice') {
      const qty = Number(updated.quantity) || 0;
      const price = Number(updated.unitPrice) || 0;
      updated.totalPrice = (qty * price).toString();
    }
    setForm(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/spareparts', {
        name: form.name,
        category: form.category,
        quantity: Number(form.quantity),
        unitPrice: Number(form.unitPrice),
        totalPrice: Number(form.totalPrice)
      });
      setMessage({ type: 'success', text: 'Spare part added successfully!' });
      setForm({ name: '', category: '', quantity: '', unitPrice: '', totalPrice: '' });
      loadParts();
    } catch {
      setMessage({ type: 'error', text: 'Failed to add spare part.' });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Spare Parts Management</h1>
        <p className="text-gray-500 text-sm">Register new spare parts into the inventory</p>
      </div>

      {message.text && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Spare Part</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                <select name="category" value={form.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white" required>
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Quantity</label>
                <input type="number" name="quantity" value={form.quantity} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required min="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Unit Price (RWF)</label>
                <input type="number" name="unitPrice" value={form.unitPrice} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" required min="0" step="0.01" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Total Price (RWF)</label>
              <input type="number" name="totalPrice" value={form.totalPrice} className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500" readOnly />
            </div>
            <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg hover:from-indigo-600 hover:to-purple-700 transition">
              Add Spare Part
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Registered Spare Parts</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Name</th>
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Category</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Qty</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Unit Price</th>
                  <th className="text-right px-3 py-2 font-medium text-gray-600">Total</th>
                </tr>
              </thead>
              <tbody>
                {parts.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-400">No spare parts registered yet</td></tr>
                ) : (
                  parts.map((p) => (
                    <tr key={p._id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-3 py-2 font-medium text-gray-800">{p.name}</td>
                      <td className="px-3 py-2 text-gray-600">{p.category}</td>
                      <td className="px-3 py-2 text-right text-gray-800">{p.quantity}</td>
                      <td className="px-3 py-2 text-right text-gray-600">{p.unitPrice.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right text-gray-800 font-medium">{p.totalPrice.toLocaleString()}</td>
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
