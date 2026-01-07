import { Outlet, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import PropTypes from 'prop-types';
import clsx from 'clsx'; // Assuming clsx is installed, if not use template literals

const Layout = () => {
    const { pathname } = useLocation();
    const { logout } = useContext(AuthContext);

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: PlusCircle, label: 'Add Entry', path: '/add' },
        { icon: History, label: 'History', path: '/history' },
    ];

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-transparent border-b border-white/5 px-4 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">MaddyTiff</h1>
                <button onClick={logout} className="p-2 text-gray-400 hover:text-white">
                    <LogOut size={20} />
                </button>
            </header>

            {/* Main Content */}
            <main className="p-4 max-w-md mx-auto">
                <Outlet />
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-white/5 py-2 px-6 safe-area-pb">
                <div className="flex justify-between items-center max-w-md mx-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    "flex flex-col items-center gap-1 p-2 transition-colors",
                                    isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
                                )}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
};

export default Layout;
