import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({ PaymentNumber: '', AmountPaid: '', PaymentDate: '', RecordNumber: '' });
  const [message, setMessage] = useState('');

  useEffect(() => { fetchPayments(); }, []);

  const fetchPayments = async () => {
    const res = await api.get('/payments');
    setPayments(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/payments', { ...form, AmountPaid: Number(form.AmountPaid) });
      setMessage('Payment recorded successfully');
      setForm({ PaymentNumber: '', AmountPaid: '', PaymentDate: '', RecordNumber: '' });
      fetchPayments();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error recording payment');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Management</h2>
      {message && <p className="mb-4 p-3 rounded bg-blue-100 text-blue-800">{message}</p>}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Record Payment</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Payment Number" value={form.PaymentNumber} onChange={e => setForm({ ...form, PaymentNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input type="number" placeholder="Amount Paid (RWF)" value={form.AmountPaid} onChange={e => setForm({ ...form, AmountPaid: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input type="date" value={form.PaymentDate} onChange={e => setForm({ ...form, PaymentDate: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <input placeholder="Record Number" value={form.RecordNumber} onChange={e => setForm({ ...form, RecordNumber: e.target.value })}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none" required />
          <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">Record Payment</button>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Payment History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 font-semibold text-sm">Payment #</th>
                <th className="py-3 px-4 font-semibold text-sm">Amount (RWF)</th>
                <th className="py-3 px-4 font-semibold text-sm">Date</th>
                <th className="py-3 px-4 font-semibold text-sm">Record #</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(pmt => (
                <tr key={pmt.PaymentNumber} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{pmt.PaymentNumber}</td>
                  <td className="py-3 px-4">{pmt.AmountPaid.toLocaleString()}</td>
                  <td className="py-3 px-4">{new Date(pmt.PaymentDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4">{pmt.RecordNumber}</td>
                </tr>
              ))}
              {payments.length === 0 && <tr><td colSpan={4} className="py-4 text-center text-gray-500">No payments recorded</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
