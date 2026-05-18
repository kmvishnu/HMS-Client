import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, ArrowRight, Loader2 } from 'lucide-react';
import { useCreateBooking } from '../hooks/useBookingHooks';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { formatDateForUI } from '../utils/dateUtils';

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
        guests: bookingData.guests.map((g: any) => ({
          name: g.name,
          age: parseInt(g.age)
        })),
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
    <div className="container mx-auto px-6 py-12 max-w-6xl">
      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-16 max-w-2xl mx-auto">
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold z-10">✓</div>
          <span className="text-xs font-bold text-emerald-600 mt-2 absolute -bottom-6">Review</span>
          <div className="absolute top-5 left-1/2 w-full h-0.5 bg-emerald-500 -z-0"></div>
        </div>
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold z-10 shadow-lg shadow-primary-600/20">2</div>
          <span className="text-xs font-bold text-primary-600 mt-2 absolute -bottom-6">Payment</span>
          <div className="absolute top-5 left-1/2 w-full h-0.5 bg-slate-200 -z-0"></div>
        </div>
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold z-10">3</div>
          <span className="text-xs font-bold text-slate-400 mt-2 absolute -bottom-6">Success</span>
        </div>
      </div>

      <div className="text-center mb-16">
        <h1 className="text-4xl font-display font-black text-slate-900 leading-tight">Complete your payment</h1>
        <p className="text-slate-500 mt-2 text-lg">Fast, secure and encrypted payment processing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-10">
          <section className="space-y-8">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              <div className="p-2 bg-primary-50 rounded-xl text-primary-600"><CreditCard size={24} /></div>
              Credit / Debit Card
            </h3>
            
            <form onSubmit={handlePay} className="space-y-6">
              <Input label="Cardholder Name" placeholder="e.g. JOHN DOE" className="rounded-2xl" pattern="[a-zA-Z\s]+" title="Name should only contain letters and spaces" required />
              <Input label="Card Number" placeholder="0000 0000 0000 0000" maxLength={19} className="rounded-2xl" pattern="\d{16}" inputMode="numeric" title="Card number must be 16 digits" required />
              <div className="grid grid-cols-2 gap-6">
                <Input label="Expiry Date" placeholder="MM/YY" maxLength={5} className="rounded-2xl" pattern="(0[1-9]|1[0-2])\/?([0-9]{2})" title="Expiry must be MM/YY" required />
                <Input label="CVV" placeholder="•••" maxLength={4} type="password" className="rounded-2xl" pattern="\d{3,4}" inputMode="numeric" title="CVV must be 3 or 4 digits" required />
              </div>

              <div className="p-6 bg-slate-50 border border-slate-100 rounded-[24px] flex items-start gap-4">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-700 font-bold">Secure SSL Encryption</p>
                  <p className="text-xs text-slate-500 mt-1">Your card information is never stored on our servers.</p>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-16 text-lg mt-4 rounded-2xl shadow-xl shadow-primary-600/20" 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={24} className="mr-3 animate-spin" /> Processing Payment...
                  </>
                ) : (
                  <>
                    Pay ₹{bookingData.preview?.totalPrice} Now <ArrowRight size={20} className="ml-3" />
                  </>
                )}
              </Button>
            </form>
          </section>
        </div>

        <div>
          <Card className="p-10 bg-slate-50 border-transparent rounded-[40px]">
            <h4 className="text-xl font-black text-slate-900 mb-8">Reservation Summary</h4>
            <div className="space-y-6 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Hotel</span>
                <span className="font-black text-slate-900">{bookingData.hotelName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Room Type</span>
                <span className="font-black text-slate-900">{bookingData.roomTypeName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Period</span>
                <span className="font-black text-slate-900">{formatDateForUI(bookingData.checkIn)} − {formatDateForUI(bookingData.checkOut)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Total Guests</span>
                <span className="font-black text-slate-900">{bookingData.guests?.length || 0} Adult(s)</span>
              </div>
              <div className="pt-8 border-t border-slate-200 flex justify-between items-baseline">
                <span className="font-black text-slate-900 text-lg">Total Amount</span>
                <span className="font-black text-primary-600 text-3xl">₹{bookingData.preview?.totalPrice}</span>
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-8 grayscale opacity-40">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-5" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-8" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="Paypal" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingPayment;
