import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../store/store';
import { setFlights, setLoading, setError } from '../store/slices/flightSlice';
import FlightCard from '../components/FlightCard';
import { Plane } from 'lucide-react';
import api from '../services/api';

const ListingPage: React.FC = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { flights, loading, searchParams } = useSelector((state: RootState) => state.flights);

    useEffect(() => {
        if (!searchParams) {
            navigate('/search');
            return;
        }

        const fetchFlights = async () => {
            dispatch(setLoading(true));
            try {
                const response = await api.post('/flights/search', {
                    from: searchParams.from,
                    to: searchParams.to,
                    date: searchParams.date,
                });
                dispatch(setFlights(response.data));
            } catch (error) {
                console.error('Search failed', error);
                dispatch(setError('Failed to fetch flights'));
            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchFlights();
    }, [searchParams, dispatch, navigate]);

    const handleBook = (flightId: string) => {
        navigate(`/booking?flightId=${flightId}`);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Available Flights</h2>
                {searchParams && (
                    <p className="text-gray-600 mt-1">
                        {searchParams.from} to {searchParams.to} • {searchParams.date} • {searchParams.passengers} Passenger(s)
                    </p>
                )}
            </div>

            <div className="space-y-4">
                {flights.length > 0 ? (
                    flights.map((flight) => (
                        <FlightCard key={flight.id} flight={flight} onBook={handleBook} />
                    ))
                ) : (
                    <div className="text-center py-12 bg-white rounded-lg shadow">
                        <Plane className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No flights found</h3>
                        <p className="mt-1 text-sm text-gray-500">Try adjusting your search criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListingPage;
