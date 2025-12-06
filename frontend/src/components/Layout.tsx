import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Plane } from 'lucide-react';

const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
            <nav className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <Link to="/" className="flex-shrink-0 flex items-center text-blue-600">
                                <Plane className="h-8 w-8 mr-2" />
                                <span className="font-bold text-xl">FlightBooker</span>
                            </Link>
                        </div>
                        <div className="flex items-center">
                            <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                                Login
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
