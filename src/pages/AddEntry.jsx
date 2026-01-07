import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { motion } from 'framer-motion';
import { Save, Loader2 } from 'lucide-react';

const AddEntry = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        customerName: '',
        tiffinType: 'Day', // Default
        numberOfTiffins: 1,
        pricePerTiffin: 90,
        date: new Date().toISOString().split('T')[0],
        notes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post('/tiffins', formData);
            navigate('/');
        } catch (error) {
            console.error('Failed to save', error);
            alert('Failed to save entry');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Add New Entry</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Customer Name */}
                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-400">Customer Name</label>
                    <input
                        type="text"
                        name="customerName"
                        required
                        value={formData.customerName}
                        onChange={handleChange}
                        className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white focus:border-white/30 outline-none"
                        placeholder="e.g. Rahul Kumar"
                    />
                </div>

                {/* Tiffin Type & Date Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-400">Type</label>
                        <select
                            name="tiffinType"
                            value={formData.tiffinType}
                            onChange={handleChange}
                            className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white outline-none"
                        >
                            <option value="Day">Day</option>
                            <option value="Night">Night</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-400">Date</label>
                        <input
                            type="date"
                            name="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white outline-none"
                        />
                    </div>
                </div>

                {/* Count & Price Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-400">Count</label>
                        <div className="flex items-center gap-3 bg-surface border border-white/10 rounded-lg p-1">
                            <button
                                type="button"
                                onClick={() => setFormData(p => ({ ...p, numberOfTiffins: Math.max(1, p.numberOfTiffins - 1) }))}
                                className="w-8 h-8 flex items-center justify-center text-xl text-gray-400 bg-white/5 rounded hover:bg-white/10"
                            >-</button>
                            <input
                                type="number"
                                name="numberOfTiffins"
                                required
                                value={formData.numberOfTiffins}
                                onChange={handleChange}
                                className="w-full bg-transparent text-center text-white outline-none text-lg font-bold"
                            />
                            <button
                                type="button"
                                onClick={() => setFormData(p => ({ ...p, numberOfTiffins: parseInt(p.numberOfTiffins) + 1 }))}
                                className="w-8 h-8 flex items-center justify-center text-xl text-white bg-white/10 rounded hover:bg-white/20"
                            >+</button>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-400">Price (₹)</label>
                        <input
                            type="number"
                            name="pricePerTiffin"
                            required
                            value={formData.pricePerTiffin}
                            onChange={handleChange}
                            className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white outline-none"
                        />
                    </div>
                </div>

                {/* Notes */}
                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-400">Notes (Optional)</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white outline-none min-h-[80px]"
                        placeholder="Any special instructions..."
                    />
                </div>

                {/* Submit */}
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    type="submit"
                    className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 mt-4 shadow-lg shadow-white/10"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                    <span>Save Record</span>
                </motion.button>
            </form>
        </div>
    );
};

export default AddEntry;
