import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_BASE_URL;

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state: bookingDetails } = location;

  const [formData, setFormData] = useState({ fullName: '', email: '' });
  const [agreed, setAgreed] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [finalTotal, setFinalTotal] = useState(bookingDetails?.total || 0);
  const [promoMessage, setPromoMessage] = useState('');
  
  if (!bookingDetails) {
    return (
      <div className="text-center py-10">
        <p>Booking information is missing. Please go back and select an experience.</p>
        <button onClick={() => navigate('/')} className="mt-4 bg-yellow-400 px-4 py-2 rounded">Go to Home</button>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleApplyPromo = async () => {
    try {
      setPromoMessage('Applying...');
      const response = await axios.post(`${API_URL}/promo/validate`, { code: promoCode });
      const { discount, type } = response.data.promoCode;
      
      let newTotal = bookingDetails.total;
      if (type === 'FLAT') {
        newTotal -= discount;
      } else if (type === 'PERCENTAGE') {
        newTotal *= (1 - discount / 100);
      }
      
      setFinalTotal(Math.max(0, newTotal));
      setPromoMessage(`✅ Success! ${discount}${type === 'FLAT' ? ' INR off' : '% off'} applied.`);
    } catch (error) {
      setFinalTotal(bookingDetails.total);
      setPromoMessage('❌ Invalid or expired promo code.');
      console.error(error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !agreed) {
      alert('Please fill all fields and agree to the terms.');
      return;
    }

    const bookingPayload = {
      fullName: formData.fullName,
      email: formData.email,
      bookingDate: bookingDetails.date,
      quantity: bookingDetails.quantity,
      totalAmount: finalTotal,
      experienceId: bookingDetails.experienceId,
    };

    try {
      const response = await axios.post(`${API_URL}/bookings`, bookingPayload);
      const { referenceId } = response.data.booking;
      navigate('/confirmation', { state: { refId: referenceId } });
    } catch (error) {
      alert('Booking failed. Please try again.');
      console.error(error);
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-black mb-6">
        <ChevronLeft size={20} className="mr-1" />
        Checkout
      </button>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
              <input 
                type="text" 
                id="fullName" 
                placeholder="John Doe"
                value={formData.fullName} 
                onChange={handleInputChange} 
                className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required 
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="test@test.com"
                value={formData.email} 
                onChange={handleInputChange} 
                className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required 
              />
            </div>
          </div>
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Promo code</label>
            <div className="flex">
              <input 
                type="text" 
                placeholder="Promo code" 
                value={promoCode} 
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-4 py-2 bg-gray-100 border border-gray-200 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button 
                type="button" 
                onClick={handleApplyPromo} 
                className="bg-black text-white px-6 py-2 rounded-r-md font-semibold hover:bg-gray-800 transition-colors"
              >
                Apply
              </button>
            </div>
            {promoMessage && <p className="text-sm mt-2">{promoMessage}</p>}
          </div>
          <div className="mt-6">
            <label className="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={agreed} 
                onChange={(e) => setAgreed(e.target.checked)} 
                className="w-4 h-4 text-yellow-400 border-gray-300 rounded focus:ring-yellow-400"
                required 
              />
              <span className="ml-2 text-sm text-gray-600">I agree to the terms and safety policy</span>
            </label>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Experience</span>
                <span className="font-semibold">{bookingDetails.experienceTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold">{bookingDetails.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time</span>
                <span className="font-semibold">{bookingDetails.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Qty</span>
                <span className="font-semibold">{bookingDetails.quantity}</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{bookingDetails.subtotal}</span>
              </div>
              <div className="flex justify-between pb-3 border-b">
                <span className="text-gray-600">Taxes</span>
                <span>₹{bookingDetails.taxes}</span>
              </div>
              <div className="flex justify-between mt-4 font-bold text-2xl">
                <span>Total</span>
                <span>₹{Math.round(finalTotal)}</span>
              </div>
            </div>
            <button 
              type="submit" 
              className="w-full bg-yellow-400 text-black font-bold py-3 rounded-lg mt-6 hover:bg-yellow-500 transition-colors"
            >
              Pay and Confirm
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;