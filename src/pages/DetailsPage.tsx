import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Experience } from '../types';
import { ChevronLeft } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_BASE_URL;

const DetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedDate, setSelectedDate] = useState<string>('2025-10-22');
  const [selectedTime, setSelectedTime] = useState<string>('9:00 am');
  const [quantity, setQuantity] = useState(1);
  
  useEffect(() => {
    const fetchExperience = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/experiences/${id}`);
        setExperience(response.data);
      } catch (err) {
        setError('Could not find the requested experience.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchExperience();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!experience) return <div>Experience not found.</div>;

  const taxes = 59;
  const subtotal = experience.price * quantity;
  const total = subtotal + taxes;
  const dates = ['2025-10-22', '2025-10-23', '2025-10-24', '2025-10-25', '2025-10-26'];
  
  const timeSlots = [
    { time: '07:00 am', available: 4, label: '4 left' },
    { time: '9:00 am', available: 2, label: '2 left' },
    { time: '11:00 am', available: 5, label: '5 left' },
    { time: '1:00 pm', available: 0, label: 'Sold out' }
  ];

  const handleConfirm = () => {
    navigate('/checkout', {
      state: {
        experienceId: experience._id,
        experienceTitle: experience.title,
        date: selectedDate,
        time: selectedTime,
        quantity,
        subtotal,
        taxes,
        total,
      },
    });
  };

  return (
    <div>
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-black mb-6">
            <ChevronLeft size={20} className="mr-1" />
            Details
        </button>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <img src={experience.image} alt={experience.title} className="w-full h-96 object-cover rounded-lg shadow-lg" />
                <h1 className="text-4xl font-bold mt-6 mb-2">{experience.title}</h1>
                <p className="text-gray-600 mb-6">{experience.description}</p>
                <h2 className="text-2xl font-semibold mb-3">Choose date</h2>
                <div className="flex space-x-3 flex-wrap gap-2 mb-8">
                    {dates.map(date => (
                        <button key={date} onClick={() => setSelectedDate(date)}
                            className={`px-4 py-2 rounded-md border-2 transition-colors ${selectedDate === date ? 'bg-yellow-400 border-yellow-400 font-semibold text-black' : 'bg-white border-gray-300 hover:border-gray-400'}`}>
                            {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </button>
                    ))}
                </div>

                <h2 className="text-2xl font-semibold mb-3">Choose time</h2>
                <div className="flex space-x-3 flex-wrap gap-2 mb-2">
                    {timeSlots.map(slot => (
                        <button 
                            key={slot.time} 
                            onClick={() => slot.available > 0 && setSelectedTime(slot.time)}
                            disabled={slot.available === 0}
                            className={`px-4 py-2 rounded-md border-2 transition-colors relative ${
                                selectedTime === slot.time && slot.available > 0
                                    ? 'bg-yellow-400 border-yellow-400 font-semibold text-black' 
                                    : slot.available === 0
                                    ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                                    : 'bg-white border-gray-300 hover:border-gray-400'
                            }`}
                        >
                            {slot.time}
                            <span className={`ml-2 text-xs ${
                                slot.available === 0 ? 'text-gray-500' : slot.available <= 5 ? 'text-red-500' : 'text-green-600'
                            }`}>
                                {slot.label}
                            </span>
                        </button>
                    ))}
                </div>
                <p className="text-xs text-gray-500 mb-8">All times are in IST (GMT +5:30)</p>

                <h2 className="text-2xl font-semibold mb-3">About</h2>
                <div className="bg-gray-100 p-4 rounded-md">
                    <p className="text-sm text-gray-700">
                        Scenic routes, trained guides, and safety briefing. Minimum age 10.
                    </p>
                </div>
            </div>
            <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow-lg sticky top-24">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Starts at</span>
                            <span className="text-xl font-bold">₹{experience.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Quantity</span>
                            <div className="flex items-center space-x-3">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-100 flex items-center justify-center"
                                >
                                    -
                                </button>
                                <span className="font-semibold">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-100 flex items-center justify-center"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div className="border-t pt-4">
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600">Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Taxes</span>
                                <span>₹{taxes}</span>
                            </div>
                            <div className="flex justify-between font-bold text-xl border-t pt-4">
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handleConfirm}
                        className="w-full bg-yellow-400 text-black font-bold py-3 rounded-lg mt-6 hover:bg-yellow-500 transition-colors">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default DetailsPage;