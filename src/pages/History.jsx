import { useState, useEffect } from 'react';
import API from '../services/api';
import RecordCard from '../components/RecordCard';
import { Calendar, Filter } from 'lucide-react';

const History = () => {
    const [records, setRecords] = useState([]);
    const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'monthly'
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchRecords();
    }, [date, month, viewMode]);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            let query = '';
            if (viewMode === 'daily') {
                query = `?date=${date}`;
            } else {
                const [y, m] = month.split('-');
                const startDate = `${month}-01`;
                // Get last day of month
                const lastDay = new Date(y, m, 0).getDate();
                const endDate = `${month}-${lastDay}`;
                query = `?startDate=${startDate}&endDate=${endDate}`;
            }

            const { data } = await API.get(`/tiffins${query}`);
            setRecords(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const totalTiffins = records.reduce((acc, r) => acc + r.numberOfTiffins, 0);
    const totalAmount = records.reduce((acc, r) => acc + r.totalAmount, 0);

    // Group by Customer for Monthly View
    const customerSummary = records.reduce((acc, curr) => {
        const name = curr.customerName.trim();
        if (!acc[name]) {
            acc[name] = { name, tiffins: 0, amount: 0 };
        }
        acc[name].tiffins += curr.numberOfTiffins;
        acc[name].amount += curr.totalAmount;
        return acc;
    }, {});

    const summaryList = Object.values(customerSummary);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-white">History</h2>

                <div className="flex bg-surface rounded-lg p-1 border border-white/10">
                    <button
                        onClick={() => setViewMode('daily')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'daily' ? 'bg-white text-black' : 'text-gray-400'}`}
                    >
                        Daily
                    </button>
                    <button
                        onClick={() => setViewMode('monthly')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'monthly' ? 'bg-white text-black' : 'text-gray-400'}`}
                    >
                        Monthly
                    </button>
                </div>
            </div>

            {/* Filter Input */}
            <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                {viewMode === 'daily' ? (
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-surface border border-white/10 rounded-lg py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-white/30"
                    />
                ) : (
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="w-full bg-surface border border-white/10 rounded-lg py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-white/30"
                    />
                )}
            </div>

            {/* Summary Strip */}
            <div className="bg-white/5 rounded-lg p-3 flex justify-around items-center border border-white/5">
                <div className="text-center">
                    <div className="text-xs text-gray-400">Total Tiffins</div>
                    <div className="text-lg font-bold text-white">{totalTiffins}</div>
                </div>
                <div className="h-8 w-px bg-white/10"></div>
                <div className="text-center">
                    <div className="text-xs text-gray-400">Total Amount</div>
                    <div className="text-lg font-bold text-green-400">₹{totalAmount}</div>
                </div>
            </div>

            {/* Monthly Customer Summary */}
            {viewMode === 'monthly' && summaryList.length > 0 && (
                <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-gray-400 ml-1">Customer Summary</h3>
                    <div className="bg-surface border border-white/5 rounded-xl overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white/5 text-gray-400">
                                <tr>
                                    <th className="px-4 py-2 font-medium">Name</th>
                                    <th className="px-4 py-2 font-medium text-center">Qt</th>
                                    <th className="px-4 py-2 font-medium text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {summaryList.map((customer) => (
                                    <tr key={customer.name} className="md:hover:bg-white/5">
                                        <td className="px-4 py-3 text-white font-medium">{customer.name}</td>
                                        <td className="px-4 py-3 text-center text-gray-300">{customer.tiffins}</td>
                                        <td className="px-4 py-3 text-right text-green-400 font-bold">₹{customer.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Detailed List */}
            <div className="space-y-2 pb-20">
                <h3 className="text-sm font-semibold text-gray-400 ml-1">Detailed Records</h3>
                {loading ? (
                    <div className="text-center text-gray-500 py-10">Loading...</div>
                ) : records.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No records found.</div>
                ) : (
                    records.map(record => (
                        <RecordCard
                            key={record._id}
                            record={record}
                            onDelete={(id) => setRecords(prev => prev.filter(r => r._id !== id))}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default History;
