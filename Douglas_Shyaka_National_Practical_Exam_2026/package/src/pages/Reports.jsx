import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function Reports() {
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);
  const [dailyReport, setDailyReport] = useState([]);
  const [stockStatus, setStockStatus] = useState([]);
  const [activeTab, setActiveTab] = useState('status');

  useEffect(() => {
    loadStockStatus();
  }, []);

  const loadDailyReport = async () => {
    try {
      const res = await API.get(`/stockout/report/daily?date=${reportDate}`);
      setDailyReport(res.data);
    } catch {
      setDailyReport([]);
    }
  };

  const loadStockStatus = async () => {
    try {
      const partsRes = await API.get('/spareparts');
      const stockOutRes = await API.get('/stockout');
      const parts = partsRes.data;
      const stockOuts = stockOutRes.data;

      const stockOutMap = {};
      stockOuts.forEach((so) => {
        const id = so.sparePartId?._id || so.sparePartId;
        stockOutMap[id] = (stockOutMap[id] || 0) + so.stockOutQuantity;
      });

      const status = parts.map((p) => ({
        name: p.name,
        category: p.category,
        stockOutQuantity: stockOutMap[p._id] || 0,
        storedQuantity: p.quantity + (stockOutMap[p._id] || 0),
        remainingQuantity: p.quantity
      }));

      setStockStatus(status);
    } catch {
      setStockStatus([]);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
        <p className="text-gray-500 text-sm">View daily stock out reports and stock status</p>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('status')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'status' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
        >
          Stock Status
        </button>
        <button
          onClick={() => { setActiveTab('daily'); loadDailyReport(); }}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition ${activeTab === 'daily' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
        >
          Daily Stock Out Report
        </button>
      </div>

      {activeTab === 'status' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Stock Status</h2>
          <p className="text-sm text-gray-500 mb-4">Current stock levels for all spare parts</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Spare Part Name</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Stored Quantity</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Stock Out</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Remaining Quantity</th>
                </tr>
              </thead>
              <tbody>
                {stockStatus.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-400">No data available</td></tr>
                ) : (
                  stockStatus.map((s, i) => (
                    <tr key={i} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-800">{s.name}</td>
                      <td className="px-4 py-3 text-gray-600">{s.category}</td>
                      <td className="px-4 py-3 text-right text-gray-800">{s.storedQuantity}</td>
                      <td className="px-4 py-3 text-right text-red-600 font-medium">{s.stockOutQuantity}</td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-bold ${s.remainingQuantity > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {s.remainingQuantity}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-right">Generated: {new Date().toLocaleString()}</p>
        </div>
      )}

      {activeTab === 'daily' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Daily Stock Out Report</h2>
          <div className="flex gap-4 mb-4">
            <div className="flex-1 max-w-xs">
              <label className="block text-sm font-medium text-gray-600 mb-1">Select Date</label>
              <input type="date" value={reportDate} onChange={(e) => setReportDate(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div className="flex items-end">
              <button onClick={loadDailyReport} className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium">
                Generate Report
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Spare Part</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Quantity</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Unit Price</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">Total Price</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {dailyReport.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-400">No stock out records for this date</td></tr>
                ) : (
                  dailyReport.map((s) => (
                    <tr key={s._id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-800">{s.sparePartId?.name || 'Unknown'}</td>
                      <td className="px-4 py-3 text-right text-gray-800">{s.stockOutQuantity}</td>
                      <td className="px-4 py-3 text-right text-gray-600">{s.stockOutUnitPrice?.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-gray-800 font-medium">{s.stockOutTotalPrice?.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-500">{new Date(s.stockOutDate).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
