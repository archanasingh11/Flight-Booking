import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../store/store';
import api from '../services/api';
import Button from '../components/Button';
import { Plane, Calendar, User } from 'lucide-react';

interface Booking {
    id: string;
    flightId: string;
    passengerName: string;
    status: string;
    createdAt: string;
    // In a real app, we would join with flight details. 
    // For now, we'll fetch flight details separately or just show ID.
    // Let's try to fetch flight details for each booking if possible, 
    // or just display the ID and passenger info.
}

const BookingHistoryPage: React.FC = () => {
    const { user } = useSelector((state: RootState) => state.auth);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const response = await api.get(`/booking/user/${user.id}`);
                setBookings(response.data);
            } catch (error) {
                console.error('Failed to fetch bookings', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, navigate]);

    if (loading) {
        return <div className="text-center py-12">Loading...</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
                <Button onClick={() => navigate('/search')}>
                    Book New Flight
                </Button>
            </div>

            {bookings.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <Plane className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by searching for flights.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="bg-white shadow rounded-lg p-6 border border-gray-200">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center text-sm text-gray-500 mb-2">
                                        <Calendar className="h-4 w-4 mr-1" />
                                        Booked on {new Date(booking.createdAt).toLocaleDateString()}
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        Flight ID: {booking.flightId}
                                    </h3>
                                    <div className="flex items-center text-gray-700">
                                        <User className="h-4 w-4 mr-2" />
                                        Passenger: {booking.passengerName}
                                    </div>
                                </div>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {booking.status.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingHistoryPage;
