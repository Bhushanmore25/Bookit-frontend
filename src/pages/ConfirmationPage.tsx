import { Link, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ConfirmationPage = () => {
    const location = useLocation();
    const refId = location.state?.refId || 'N/A';

    return (
        <div className="flex flex-col items-center justify-center text-center py-20 min-h-[60vh]">
            <div className="bg-green-500 rounded-full p-6 mb-6">
                <CheckCircle className="text-white" size={64} strokeWidth={3} />
            </div>
            <h1 className="text-4xl font-bold mb-3">Booking Confirmed</h1>
            <p className="text-gray-600 text-lg mb-8">Ref ID: {refId}</p>
            <Link 
                to="/"
                className="bg-gray-200 text-black font-semibold py-3 px-8 rounded-md hover:bg-gray-300 transition-colors"
            >
                Back to Home
            </Link>
        </div>
    );
};

export default ConfirmationPage;