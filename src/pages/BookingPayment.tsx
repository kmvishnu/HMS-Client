import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, ArrowRight, Loader2 } from 'lucide-react';
import { useCreateBooking } from '../hooks/useBookingHooks';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

const BookingPayment: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;
  const createBookingMutation = useCreateBooking();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!bookingData) {
    navigate('/search');
    return null;
  }

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing delay
    setTimeout(() => {
      createBookingMutation.mutate({
        roomTypeId: bookingData.roomTypeId,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        guests: bookingData.guests,
      }, {
        onSuccess: (data) => {
          navigate('/booking/success', { state: { booking: data } });
        },
        onError: () => {
          setIsProcessing(false);
        }
      });
    }, 2000);
  };

  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-extrabold text-slate-900">Payment Details</h1>
        <p className="text-slate-500 mt-2">Secure payment via our encrypted gateway.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CreditCard size={20} className="text-primary-600" /> Credit / Debit Card
            </h3>
            
            <form onSubmit={handlePay} className="space-y-4">
              <Input label="Cardholder Name" placeholder="John Doe" required />
              <Input label="Card Number" placeholder="0000 0000 0000 0000" maxLength={16} required />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Expiry Date" placeholder="MM/YY" maxLength={5} required />
                <Input label="CVV" placeholder="123" maxLength={3} type="password" required />
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3">
                <ShieldCheck size={20} className="text-emerald-600" />
                <p className="text-xs text-emerald-800 font-medium">Your payment information is stored securely.</p>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 text-lg mt-4" 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={20} className="mr-2 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    Pay ₹{bookingData.preview?.totalPrice} <ArrowRight size={20} className="ml-2" />
                  </>
                )}
              </Button>
            </form>
          </section>
        </div>

        <div>
          <Card className="p-8 bg-slate-50 border-transparent">
            <h4 className="text-lg font-bold text-slate-900 mb-6">Booking Details</h4>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Hotel</span>
                <span className="font-bold text-slate-900">{bookingData.hotelName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Room</span>
                <span className="font-bold text-slate-900">{bookingData.roomTypeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Dates</span>
                <span className="font-bold text-slate-900">{bookingData.checkIn} − {bookingData.checkOut}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Guests</span>
                <span className="font-bold text-slate-900">{bookingData.guests?.length || 0} person(s)</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between text-base">
                <span className="font-bold text-slate-900">Total Amount</span>
                <span className="font-extrabold text-primary-600 text-xl">₹{bookingData.preview?.totalPrice}</span>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-6 grayscale opacity-50">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-6" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="Paypal" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingPayment;
