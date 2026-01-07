import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, subValue, type, icon: Icon }) => {
    return (
        <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-surface border border-white/5 rounded-2xl p-4 flex flex-col gap-2 relative overflow-hidden"
        >
            <div className={`absolute top-0 right-0 p-3 opacity-10 ${type === 'money' ? 'text-green-500' : 'text-blue-500'}`}>
                {Icon && <Icon size={48} />}
            </div>

            <span className="text-gray-400 text-sm font-medium">{title}</span>
            <div className="flex items-baseline gap-1">
                {type === 'money' && <span className="text-lg font-bold text-gray-400">₹</span>}
                <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
            </div>
            {subValue && (
                <p className="text-xs text-gray-500">{subValue}</p>
            )}
        </motion.div>
    );
};

StatsCard.propTypes = {
    title: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    subValue: PropTypes.string,
    type: PropTypes.oneOf(['count', 'money']),
    icon: PropTypes.elementType
};

export default StatsCard;
