import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../components/Button';

const SuccessPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const bookingId = searchParams.get('bookingId');

    return (
        <div className="min-h-[80vh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900">Booking Confirmed!</h2>
                <p className="mt-2 text-lg text-gray-500">
                    Your booking has been successfully created.
                </p>
                <div className="mt-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200 inline-block">
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Booking Reference</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1">{bookingId}</p>
                </div>
                <div className="mt-8">
                    <Link to="/search">
                        <Button className="w-full sm:w-auto">
                            Book Another Flight
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SuccessPage;
