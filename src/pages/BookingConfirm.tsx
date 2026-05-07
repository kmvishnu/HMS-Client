import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Calendar, Info, CreditCard } from 'lucide-react';
import { useBookingPreview } from '../hooks/useBookingHooks';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';

const BookingConfirm: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;
  const [guests, setGuests] = useState([{ name: '', age: '' }]);
  const previewMutation = useBookingPreview();

  useEffect(() => {
    if (!bookingData) {
      navigate('/search');
      return;
    }

    previewMutation.mutate({
      roomTypeId: bookingData.roomTypeId,
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
    });
  }, [bookingData]);

  const addGuest = () => setGuests([...guests, { name: '', age: '' }]);
  const removeGuest = (index: number) => setGuests(guests.filter((_, i) => i !== index));

  const handleGuestChange = (index: number, field: string, value: string) => {
    const newGuests = [...guests];
    newGuests[index] = { ...newGuests[index], [field]: value };
    setGuests(newGuests);
  };

  const handleProceed = () => {
    navigate('/booking/payment', {
      state: {
        bookingData: {
          ...bookingData,
          guests,
          preview: previewMutation.data,
        }
      }
    });
  };

  if (!bookingData) return null;

  return (
    <div className="container mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-medium"
      >
        <ChevronLeft size={20} /> Back to hotel
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h1 className="text-3xl font-display font-extrabold text-slate-900">Review your stay</h1>
            
            <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl text-primary-600 shadow-sm"><Calendar size={20} /></div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Check-in</div>
                  <div className="font-bold text-slate-900">{bookingData.checkIn}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl text-primary-600 shadow-sm"><Calendar size={20} /></div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Check-out</div>
                  <div className="font-bold text-slate-900">{bookingData.checkOut}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl text-primary-600 shadow-sm"><Users size={20} /></div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Room Type</div>
                  <div className="font-bold text-slate-900">{bookingData.roomTypeName}</div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">Guest Details</h3>
              <Button variant="ghost" size="sm" onClick={addGuest}>+ Add Guest</Button>
            </div>
            
            <div className="space-y-4">
              {guests.map((guest, index) => (
                <Card key={index} className="p-6 border-slate-100 relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label={`Guest ${index + 1} Name`}
                      placeholder="Full Name"
                      value={guest.name}
                      onChange={(e) => handleGuestChange(index, 'name', e.target.value)}
                      required
                    />
                    <Input
                      label="Age"
                      type="number"
                      placeholder="Age"
                      value={guest.age}
                      onChange={(e) => handleGuestChange(index, 'age', e.target.value)}
                      required
                    />
                  </div>
                  {guests.length > 1 && (
                    <button 
                      onClick={() => removeGuest(index)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Info size={16} />
                    </button>
                  )}
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32">
            <Card className="p-8 shadow-2xl border-primary-50">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Price Summary</h4>
              
              {previewMutation.isPending ? (
                <div className="space-y-4">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-10 w-full mt-6" />
                </div>
              ) : previewMutation.data ? (
                <div className="space-y-4">
                  <div className="flex justify-between text-slate-600">
                    <span>${bookingData.pricePerNight} x {previewMutation.data.totalNights} nights</span>
                    <span className="font-medium text-slate-900">${bookingData.pricePerNight * previewMutation.data.totalNights}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Tax & Fees</span>
                    <span className="font-medium text-slate-900">$45.00</span>
                  </div>
                  <div className="pt-6 border-t border-slate-100 flex justify-between items-end">
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Total (USD)</div>
                      <div className="text-3xl font-extrabold text-slate-900">${previewMutation.data.totalPrice}</div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full mt-8 h-14 text-lg"
                    onClick={handleProceed}
                    rightIcon={<CreditCard size={20} />}
                  >
                    Proceed to Payment
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  Select dates to see price breakdown
                </div>
              )}

              <div className="mt-8 flex items-center gap-3 p-4 bg-primary-50 rounded-2xl border border-primary-100">
                <Info size={18} className="text-primary-600 shrink-0" />
                <p className="text-xs text-primary-800 font-medium leading-relaxed">
                  Free cancellation until 24 hours before check-in. No hidden fees.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirm;
