import { useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0, 10));
  const [reportData, setReportData] = useState(null);
  const [billNumber, setBillNumber] = useState('');
  const [billData, setBillData] = useState(null);
  const [error, setError] = useState('');

  const fetchDailyReport = async () => {
    try {
      const res = await api.get(`/reports/daily?date=${reportDate}`);
      setReportData(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load report');
    }
  };

  const fetchBill = async () => {
    if (!billNumber) return;
    try {
      const res = await api.get(`/reports/bill/${billNumber}`);
      setBillData(res.data);
      setError('');
    } catch (err) {
      setError('Bill not found for this record number');
      setBillData(null);
    }
  };

  const handlePrint = () => window.print();

  return (
    <div>
      <div className="screen-only">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Reports & Billing</h2>
        {error && <p className="mb-4 p-3 rounded bg-red-100 text-red-800">{error}</p>}
      </div>

      <div className="screen-only grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Daily Report</h3>
          <div className="flex gap-4 mb-4">
            <input type="date" value={reportDate} onChange={e => setReportDate(e.target.value)}
              className="border rounded-lg px-4 py-2 flex-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            <button onClick={fetchDailyReport}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">Load</button>
          </div>
          {reportData && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="py-2 px-3 font-semibold text-sm">Plate #</th>
                    <th className="py-2 px-3 font-semibold text-sm">Package</th>
                    <th className="py-2 px-3 font-semibold text-sm">Description</th>
                    <th className="py-2 px-3 font-semibold text-sm">Amount (RWF)</th>
                    <th className="py-2 px-3 font-semibold text-sm">Service Date</th>
                    <th className="py-2 px-3 font-semibold text-sm">Payment Date</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((row, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3">{row.PlateNumber}</td>
                      <td className="py-2 px-3">{row.PackageName}</td>
                      <td className="py-2 px-3">{row.PackageDescription}</td>
                      <td className="py-2 px-3">{row.AmountPaid ? row.AmountPaid.toLocaleString() : '0'}</td>
                      <td className="py-2 px-3">{new Date(row.ServiceDate).toLocaleDateString()}</td>
                      <td className="py-2 px-3">{row.PaymentDate ? new Date(row.PaymentDate).toLocaleDateString() : '-'}</td>
                    </tr>
                  ))}
                  {reportData.length === 0 && <tr><td colSpan={6} className="py-4 text-center text-gray-500">No data for this date</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Generate Bill</h3>
          <div className="flex gap-4 mb-4">
            <input placeholder="Enter Record Number" value={billNumber} onChange={e => setBillNumber(e.target.value)}
              className="border rounded-lg px-4 py-2 flex-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            <button onClick={fetchBill}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">Search</button>
          </div>
        </div>
      </div>

      {billData && (
        <div id="bill-print-area" className="bill-print max-w-2xl mx-auto p-8 border rounded-lg bg-white shadow-sm relative">
          <button onClick={() => setBillData(null)} className="screen-only absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition text-lg font-bold leading-none">&times;</button>
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">SmartPark</h1>
            <p className="text-sm text-gray-600">Car Wash Sales Management System</p>
            <p className="text-sm text-gray-600">Rubavu District, Western Province, Rwanda</p>
            <hr className="my-3" />
            <h2 className="text-xl font-bold">INVOICE</h2>
          </div>
          <div className="space-y-2 text-sm">
            <p><strong>Record #:</strong> {billData.RecordNumber}</p>
            <p><strong>Service Date:</strong> {new Date(billData.ServiceDate).toLocaleDateString()}</p>
            <hr />
            <p><strong>Driver Name:</strong> {billData.DriverName}</p>
            <p><strong>Plate Number:</strong> {billData.PlateNumber}</p>
            <p><strong>Car Type:</strong> {billData.CarType}</p>
            <p><strong>Car Size:</strong> {billData.CarSize}</p>
            <hr />
            <p><strong>Package:</strong> {billData.PackageName}</p>
            <p><strong>Description:</strong> {billData.PackageDescription}</p>
            <p><strong>Price:</strong> {billData.PackagePrice ? billData.PackagePrice.toLocaleString() : '0'} RWF</p>
            <hr />
            <p><strong>Amount Paid:</strong> {billData.AmountPaid ? billData.AmountPaid.toLocaleString() : '0'} RWF</p>
            <p><strong>Payment Date:</strong> {billData.PaymentDate ? new Date(billData.PaymentDate).toLocaleDateString() : '-'}</p>
            <hr />
            <p className="text-center text-xs text-gray-500 mt-6">Thank you for choosing SmartPark!</p>
          </div>
          <div className="screen-only text-center mt-6">
            <button onClick={handlePrint} className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold text-base">Print Invoice</button>
          </div>
        </div>
      )}
    </div>
  );
}
