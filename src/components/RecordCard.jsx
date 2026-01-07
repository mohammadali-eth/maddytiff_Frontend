import PropTypes from 'prop-types';
import { Clock, Trash2 } from 'lucide-react';
import API from '../services/api';

const RecordCard = ({ record, onDelete }) => {
    const isDay = record.tiffinType === 'Day';

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await API.delete(`/tiffins/${record._id}`);
                if (onDelete) onDelete(record._id);
            } catch (error) {
                console.error('Delete failed', error);
                alert('Failed to delete');
            }
        }
    };

    return (
        <div className="bg-surface border border-white/5 rounded-xl p-4 flex justify-between items-center group relative">
            <div className="space-y-1">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{record.customerName}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isDay ? 'bg-yellow-500/20 text-yellow-500' : 'bg-indigo-500/20 text-indigo-500'}`}>
                        {record.tiffinType}
                    </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                    {record.date && (
                        <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="text-right flex items-center gap-4">
                <div>
                    <div className="text-xl font-bold text-white">{record.numberOfTiffins} <span className="text-xs font-normal text-gray-500">Qt</span></div>
                    <div className="text-sm text-gray-400">₹{record.totalAmount}</div>
                </div>

                {/* Actions: Reverted to only Delete as per request */}
                <div className="flex gap-2 pl-2 border-l border-white/10">
                    <button onClick={handleDelete} className="p-1.5 text-gray-400 hover:text-red-500 bg-white/5 rounded-md">
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};

RecordCard.propTypes = {
    record: PropTypes.object.isRequired,
    onDelete: PropTypes.func
};

export default RecordCard;
