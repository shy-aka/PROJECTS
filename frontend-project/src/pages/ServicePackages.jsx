import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function ServicePackages() {
  const [records, setRecords] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ RecordNumber: '', ServiceDate: '', PlateNumber: '', PackageNumber: '' });

  useEffect(() => { fetchRecords(); }, []);

  const fetchRecords = async () => {
    const res = await api.get('/service-packages');
    setRecords(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/service-packages/${editing.RecordNumber}`, form);
        setMessage('Service record updated successfully');
      } else {
        await api.post('/service-packages', form);
        setMessage('Service record created successfully');
      }
      resetForm();
      fetchRecords();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving record');
    }
  };

  const handleDelete = async (recordNumber) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await api.delete(`/service-packages/${recordNumber}`);
      setMessage('Record deleted');
      fetchRecords();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error deleting record');
    }
  };

  const handleEdit = (record) => {
    setEditing(record);
    setForm({
      RecordNumber: record.RecordNumber,
      ServiceDate: record.ServiceDate ? record.ServiceDate.slice(0, 10) : '',
      PlateNumber: record.PlateNumber,
      PackageNumber: record.PackageNumber,
    });
  };

  const resetForm = () => {
    setEditing(null);
    setForm({ RecordNumber: '', ServiceDate: '', PlateNumber: '', PackageNumber: '' });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Service Package Records</h2>
      {message && <p className="mb-4 p-3 rounded bg-blue-100 text-blue-800">{message}</p>}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">{editing ? 'Update' : 'Create'} Service Record</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Record Number" value={form.RecordNumber} onChange={e => setForm({ ...form, RecordNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required disabled={!!editing} />
          <input type="date" value={form.ServiceDate} onChange={e => setForm({ ...form, ServiceDate: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Plate Number" value={form.PlateNumber} onChange={e => setForm({ ...form, PlateNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Package Number (e.g. PKG001)" value={form.PackageNumber} onChange={e => setForm({ ...form, PackageNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <div className="md:col-span-2 flex gap-4">
            <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">
              {editing ? 'Update Record' : 'Create Record'}
            </button>
            {editing && <button type="button" onClick={resetForm} className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition font-semibold">Cancel</button>}
          </div>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Service Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 font-semibold text-sm">Record #</th>
                <th className="py-3 px-4 font-semibold text-sm">Date</th>
                <th className="py-3 px-4 font-semibold text-sm">Plate Number</th>
                <th className="py-3 px-4 font-semibold text-sm">Package #</th>
                <th className="py-3 px-4 font-semibold text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map(rec => (
                <tr key={rec.RecordNumber} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{rec.RecordNumber}</td>
                  <td className="py-3 px-4">{rec.ServiceDate ? new Date(rec.ServiceDate).toLocaleDateString() : '-'}</td>
                  <td className="py-3 px-4">{rec.PlateNumber}</td>
                  <td className="py-3 px-4">{rec.PackageNumber}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <button onClick={() => handleEdit(rec)} className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm">Edit</button>
                    <button onClick={() => handleDelete(rec.RecordNumber)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm">Delete</button>
                  </td>
                </tr>
              ))}
              {records.length === 0 && <tr><td colSpan={5} className="py-4 text-center text-gray-500">No records found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
