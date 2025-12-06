import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchParams } from '../store/slices/flightSlice';
import Input from '../components/Input';
import AutocompleteInput from '../components/AutocompleteInput';
import Button from '../components/Button';
import { Search } from 'lucide-react';

const SearchPage: React.FC = () => {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const [passengers, setPassengers] = useState(1);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(setSearchParams({ from, to, date, passengers }));
        navigate('/flights');
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
                        <Search className="h-5 w-5 mr-2 text-blue-500" />
                        Search Flights
                    </h3>
                    <div className="mt-2">
                        <Button variant="outline" onClick={() => navigate('/history')}>
                            My Bookings
                        </Button>
                    </div>
                    <form className="mt-5 space-y-6" onSubmit={handleSearch}>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                            <AutocompleteInput
                                label="From"
                                placeholder="City or Airport"
                                value={from}
                                onChange={setFrom}
                                required
                            />
                            <AutocompleteInput
                                label="To"
                                placeholder="City or Airport"
                                value={to}
                                onChange={setTo}
                                required
                            />
                            <Input
                                label="Travel Date"
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                            <Input
                                label="Passengers"
                                type="number"
                                min="1"
                                max="10"
                                value={passengers}
                                onChange={(e) => setPassengers(parseInt(e.target.value))}
                                required
                            />
                        </div>
                        <div className="flex justify-end">
                            <Button type="submit" className="w-full sm:w-auto">
                                Search Flights
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
