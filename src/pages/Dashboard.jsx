import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import RecordCard from '../components/RecordCard';
import { IndianRupee, HandPlatter, PlusCircle } from 'lucide-react';
import API from '../services/api';
import { motion } from 'framer-motion';



const Dashboard = () => {
    const [stats, setStats] = useState({ today: { tiffins: 0, amount: 0 }, month: { tiffins: 0, amount: 0 } });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const { data } = await API.get('/tiffins/stats');
            setStats(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-4 text-center text-gray-500">Loading stats...</div>;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
            <section>
                <motion.h2 variants={item} className="text-lg font-semibold text-white mb-3">Today&apos;s Performace</motion.h2>
                <div className="grid grid-cols-2 gap-3">
                    <motion.div variants={item}>
                        <StatsCard
                            title="Tiffins"
                            value={stats.today.tiffins}
                            type="count"
                            icon={HandPlatter}
                        />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatsCard
                            title="Revenue"
                            value={stats.today.amount}
                            type="money"
                            icon={IndianRupee}
                        />
                    </motion.div>
                </div>
            </section>

            <section>
                <motion.h2 variants={item} className="text-lg font-semibold text-white mb-3">Monthly Overview</motion.h2>
                <div className="grid grid-cols-2 gap-3">
                    <motion.div variants={item}>
                        <StatsCard
                            title="Total Tiffins"
                            value={stats.month.tiffins}
                            type="count"
                        />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatsCard
                            title="Total Revenue"
                            value={stats.month.amount}
                            type="money"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Quick Actions */}
            <motion.div variants={item}>
                <Link to="/add">
                    <button className="w-full bg-white text-black font-bold py-3 rounded-xl shadow-lg shadow-white/10 active:scale-95 transition-transform flex items-center justify-center gap-2">
                        <PlusCircle size={20} />
                        Add New Entry
                    </button>
                </Link>
            </motion.div>

            {/* Recent Activity */}
            {stats.recent && stats.recent.length > 0 && (
                <section>
                    <motion.h2 variants={item} className="text-lg font-semibold text-white mb-3">Recent Activity</motion.h2>
                    <div className="space-y-3">
                        {stats.recent.map(record => (
                            <motion.div key={record._id} variants={item}>
                                <RecordCard record={record} />
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}
        </motion.div>
    );
};

// Layout wrapper is handled in App.jsx usually, but here we can wrap or just return content if App.jsx handles Layout.
// Looking at App.jsx, I used ProtectedRoute > Dashboard.
// I should wrap Dashboard content in Layout OR put Layout in App.jsx.
// Let's look at App.jsx again.
// It renders Dashboard directly inside ProtectedRoute.
// I should update App.jsx to use Layout as a parent route.
// For now, I'll export Dashboard. Ideally, I'll fix App.jsx in next turn.
export default Dashboard;
