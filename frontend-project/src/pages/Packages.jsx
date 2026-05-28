import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({ PackageNumber: '', PackageName: '', PackageDescription: '', PackagePrice: '' });
  const [message, setMessage] = useState('');

  useEffect(() => { fetchPackages(); }, []);

  const fetchPackages = async () => {
    const res = await api.get('/packages');
    setPackages(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/packages', { ...form, PackagePrice: Number(form.PackagePrice) });
      setMessage('Package created successfully');
      setForm({ PackageNumber: '', PackageName: '', PackageDescription: '', PackagePrice: '' });
      fetchPackages();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error creating package');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Package Management</h2>
      {message && <p className="mb-4 p-3 rounded bg-blue-100 text-blue-800">{message}</p>}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Create New Package</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Package Number" value={form.PackageNumber} onChange={e => setForm({ ...form, PackageNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Package Name" value={form.PackageName} onChange={e => setForm({ ...form, PackageName: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Description" value={form.PackageDescription} onChange={e => setForm({ ...form, PackageDescription: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input type="number" placeholder="Price (RWF)" value={form.PackagePrice} onChange={e => setForm({ ...form, PackagePrice: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">Create Package</button>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Available Packages</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 font-semibold text-sm">Number</th>
                <th className="py-3 px-4 font-semibold text-sm">Name</th>
                <th className="py-3 px-4 font-semibold text-sm">Description</th>
                <th className="py-3 px-4 font-semibold text-sm">Price (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {packages.map(pkg => (
                <tr key={pkg.PackageNumber} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{pkg.PackageNumber}</td>
                  <td className="py-3 px-4">{pkg.PackageName}</td>
                  <td className="py-3 px-4">{pkg.PackageDescription}</td>
                  <td className="py-3 px-4">{pkg.PackagePrice.toLocaleString()}</td>
                </tr>
              ))}
              {packages.length === 0 && <tr><td colSpan={4} className="py-4 text-center text-gray-500">No packages available</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
