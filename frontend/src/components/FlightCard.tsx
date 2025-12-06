import React from 'react';
import Button from './Button';
import { DollarSign } from 'lucide-react';

interface Flight {
    id: string;
    airline: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    price: number;
    from: string;
    to: string;
}

interface FlightCardProps {
    flight: Flight;
    onBook: (id: string) => void;
}

const FlightCard: React.FC<FlightCardProps> = ({ flight, onBook }) => {
    return (
        <div className="bg-white shadow rounded-lg p-6 mb-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row justify-between items-center">
                <div className="flex-1">
                    <div className="flex items-center mb-2">
                        <span className="font-bold text-lg text-gray-900">{flight.airline}</span>
                        <span className="ml-2 text-sm text-gray-500">{flight.flightNumber}</span>
                    </div>
                    <div className="flex items-center text-gray-700 mb-2">
                        <div className="flex flex-col">
                            <span className="text-xl font-semibold">{flight.departureTime}</span>
                            <span className="text-sm text-gray-500">{flight.from}</span>
                        </div>
                        <div className="mx-4 flex flex-col items-center">
                            <span className="text-xs text-gray-400">{flight.duration}</span>
                            <div className="w-24 h-px bg-gray-300 my-1 relative">
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex flex-col text-right">
                            <span className="text-xl font-semibold">{flight.arrivalTime}</span>
                            <span className="text-sm text-gray-500">{flight.to}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col items-end min-w-[120px]">
                    <div className="flex items-center text-2xl font-bold text-blue-600 mb-3">
                        <DollarSign className="h-5 w-5" />
                        {flight.price}
                    </div>
                    <Button onClick={() => onBook(flight.id)}>
                        Book Now
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default FlightCard;
