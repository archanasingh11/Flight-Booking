import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import Input from '../components/Input';
import Button from '../components/Button';
import api from '../services/api';

const BookingPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const flightId = searchParams.get('flightId');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { user } = useSelector((state: RootState) => state.auth);

    // Passenger state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [passport, setPassport] = useState('');

    // In a real app, we would fetch flight details here using flightId
    // For now, we'll just show the ID or fetch it if we had a getFlight endpoint
    // But since we don't have a getFlight endpoint for a single flight in the requirements (only search),
    // we will assume the user knows what they are booking or we could pass details via state.
    // To keep it simple and consistent with previous mock, I'll just hardcode display or fetch if possible.
    // Actually, let's just display the ID for now as "Selected Flight".

    const [flight, setFlight] = useState<any>(null);

    React.useEffect(() => {
        const fetchFlight = async () => {
            if (flightId) {
                try {
                    const response = await api.get(`/flights/${flightId}`);
                    setFlight(response.data);
                } catch (error) {
                    console.error('Failed to fetch flight details', error);
                }
            }
        };
        fetchFlight();
    }, [flightId]);

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/booking/create', {
                flightId,
                passengerName: name,
                passengerEmail: email,
                passportNumber: passport,
                userId: user?.id,
            });
            navigate(`/success?bookingId=${response.data.id}`);
        } catch (error) {
            console.error('Booking failed', error);
            alert('Booking failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!flightId) {
        return <div>Invalid Flight</div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Flight Details</h3>
                    {flight ? (
                        <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Airline</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.airline}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Flight Number</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.flightNumber}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">From</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.from}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">To</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.to}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Departure</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.departureTime} ({flight.date})</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Arrival</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.arrivalTime}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Duration</dt>
                                <dd className="mt-1 text-sm text-gray-900">{flight.duration}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Price</dt>
                                <dd className="mt-1 text-sm text-gray-900 font-bold text-blue-600">${flight.price}</dd>
                            </div>
                        </div>
                    ) : (
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">Loading flight details...</p>
                    )}
                </div>
            </div>

            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Passenger Details</h3>
                    <form onSubmit={handleBooking} className="space-y-6">
                        <Input
                            label="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Passport Number"
                            value={passport}
                            onChange={(e) => setPassport(e.target.value)}
                            required
                        />

                        <div className="flex justify-end">
                            <Button type="submit" isLoading={loading}>
                                Confirm Booking
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
