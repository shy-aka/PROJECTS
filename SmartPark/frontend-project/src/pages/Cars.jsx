import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({ PlateNumber: '', CarType: '', CarSize: '', DriverName: '', PhoneNumber: '' });
  const [message, setMessage] = useState('');

  useEffect(() => { fetchCars(); }, []);

  const fetchCars = async () => {
    const res = await api.get('/cars');
    setCars(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/cars', form);
      setMessage('Car registered successfully');
      setForm({ PlateNumber: '', CarType: '', CarSize: '', DriverName: '', PhoneNumber: '' });
      fetchCars();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error registering car');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Car Management</h2>
      {message && <p className="mb-4 p-3 rounded bg-blue-100 text-blue-800">{message}</p>}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Register New Car</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Plate Number" value={form.PlateNumber} onChange={e => setForm({ ...form, PlateNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Car Type (e.g. Sedan, SUV)" value={form.CarType} onChange={e => setForm({ ...form, CarType: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Car Size (e.g. Small, Medium, Large)" value={form.CarSize} onChange={e => setForm({ ...form, CarSize: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Driver Name" value={form.DriverName} onChange={e => setForm({ ...form, DriverName: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Phone Number" value={form.PhoneNumber} onChange={e => setForm({ ...form, PhoneNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">Register Car</button>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Registered Cars</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 font-semibold text-sm">Plate Number</th>
                <th className="py-3 px-4 font-semibold text-sm">Type</th>
                <th className="py-3 px-4 font-semibold text-sm">Size</th>
                <th className="py-3 px-4 font-semibold text-sm">Driver</th>
                <th className="py-3 px-4 font-semibold text-sm">Phone</th>
              </tr>
            </thead>
            <tbody>
              {cars.map(car => (
                <tr key={car.PlateNumber} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{car.PlateNumber}</td>
                  <td className="py-3 px-4">{car.CarType}</td>
                  <td className="py-3 px-4">{car.CarSize}</td>
                  <td className="py-3 px-4">{car.DriverName}</td>
                  <td className="py-3 px-4">{car.PhoneNumber}</td>
                </tr>
              ))}
              {cars.length === 0 && <tr><td colSpan={5} className="py-4 text-center text-gray-500">No cars registered</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
