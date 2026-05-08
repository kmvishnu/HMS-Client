import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Calendar, Info, ShieldCheck, ArrowRight, X } from 'lucide-react';
import { useBookingPreview } from '../hooks/useBookingHooks';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { formatDateForUI } from '../utils/dateUtils';
import toast from 'react-hot-toast';

const BookingConfirm: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;
  const [guests, setGuests] = useState([{ name: '', age: '' }]);
  const [errors, setErrors] = useState<Record<string, string>>({});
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
    }, {
      onError: (err: any) => {
        toast.error(err.response?.data?.message || 'Failed to get price preview. Please try again.');
      }
    });
  }, [bookingData]);

  const addGuest = () => setGuests([...guests, { name: '', age: '' }]);
  const removeGuest = (index: number) => setGuests(guests.filter((_, i) => i !== index));

  const handleGuestChange = (index: number, field: string, value: string) => {
    const newGuests = [...guests];
    newGuests[index] = { ...newGuests[index], [field]: value };
    setGuests(newGuests);
    
    // Clear error for this field
    if (errors[`${index}-${field}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${index}-${field}`];
      setErrors(newErrors);
    }
  };

  const validateGuests = () => {
    const newErrors: Record<string, string> = {};
    guests.forEach((g, i) => {
      if (!g.name.trim()) newErrors[`${i}-name`] = 'Name is required';
      if (!g.age || parseInt(g.age) <= 0) newErrors[`${i}-age`] = 'Valid age is required';
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceed = () => {
    if (!previewMutation.data) {
      toast.error('Please wait for price preview to load');
      return;
    }
    
    if (!validateGuests()) {
      toast.error('Please fix the errors in guest details');
      return;
    }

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
    <div className="container mx-auto px-6 py-12 max-w-6xl">
      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-16 max-w-2xl mx-auto">
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold z-10 shadow-lg shadow-primary-600/20">1</div>
          <span className="text-xs font-bold text-primary-600 mt-2 absolute -bottom-6">Review</span>
          <div className="absolute top-5 left-1/2 w-full h-0.5 bg-slate-200 -z-0"></div>
        </div>
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold z-10">2</div>
          <span className="text-xs font-bold text-slate-400 mt-2 absolute -bottom-6">Payment</span>
          <div className="absolute top-5 left-1/2 w-full h-0.5 bg-slate-200 -z-0"></div>
        </div>
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold z-10">3</div>
          <span className="text-xs font-bold text-slate-400 mt-2 absolute -bottom-6">Success</span>
        </div>
      </div>

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-medium"
      >
        <ChevronLeft size={20} /> Back to hotel
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h1 className="text-3xl md:text-4xl font-display font-black text-slate-900">Your Stay Details</h1>
            
            <div className="mt-8 p-8 bg-slate-50 rounded-[32px] border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-2xl text-primary-600 shadow-sm"><Calendar size={24} /></div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Check-in</div>
                  <div className="font-black text-slate-900 leading-tight">{formatDateForUI(bookingData.checkIn)}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-2xl text-primary-600 shadow-sm"><Calendar size={24} /></div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Check-out</div>
                  <div className="font-black text-slate-900 leading-tight">{formatDateForUI(bookingData.checkOut)}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-2xl text-primary-600 shadow-sm"><Users size={24} /></div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Room Category</div>
                  <div className="font-black text-slate-900 leading-tight">{bookingData.roomTypeName}</div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-900">Who's traveling?</h3>
              <Button variant="ghost" size="sm" onClick={addGuest} className="text-primary-600 font-bold hover:bg-primary-50">
                + Add Another Guest
              </Button>
            </div>
            
            <div className="space-y-6">
              {guests.map((guest, index) => (
                <Card key={index} className="p-8 border-slate-100 rounded-[32px] relative group hover:border-primary-100 transition-all">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Input
                      label={`Guest ${index + 1} Name`}
                      placeholder="e.g. John Doe"
                      value={guest.name}
                      error={errors[`${index}-name`]}
                      onChange={(e) => handleGuestChange(index, 'name', e.target.value)}
                      className="rounded-2xl"
                      required
                    />
                    <Input
                      label="Age"
                      type="number"
                      placeholder="25"
                      value={guest.age}
                      error={errors[`${index}-age`]}
                      onChange={(e) => handleGuestChange(index, 'age', e.target.value)}
                      className="rounded-2xl"
                      required
                    />
                  </div>
                  {guests.length > 1 && (
                    <button 
                      onClick={() => removeGuest(index)}
                      className="absolute top-6 right-6 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      title="Remove Guest"
                    >
                      <X size={18} />
                    </button>
                  )}
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32">
            <Card className="p-8 shadow-2xl border-primary-50 rounded-[32px] bg-white">
              <h4 className="text-xl font-black text-slate-900 mb-8 flex items-center justify-between">
                Price Breakdown
                <span className="p-2 bg-slate-50 rounded-xl text-slate-400"><Info size={16} /></span>
              </h4>
              
              {previewMutation.isPending ? (
                <div className="space-y-6">
                  <Skeleton className="h-6 w-full rounded-lg" />
                  <Skeleton className="h-6 w-full rounded-lg" />
                  <Skeleton className="h-10 w-full mt-8 rounded-xl" />
                </div>
              ) : previewMutation.data ? (
                <div className="space-y-6">
                  <div className="flex justify-between text-slate-600 font-medium">
                    <span className="flex items-center gap-2">₹{bookingData.pricePerNight} <span className="text-xs text-slate-400">×</span> {previewMutation.data.totalNights} nights</span>
                    <span className="font-bold text-slate-900">₹{bookingData.pricePerNight * previewMutation.data.totalNights}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 font-medium">
                    <span>GST & Service Charges</span>
                    <span className="font-bold text-emerald-600">Included</span>
                  </div>
                  <div className="pt-8 border-t border-slate-100 flex justify-between items-end">
                    <div>
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Total Amount (INR)</div>
                      <div className="text-4xl font-black text-slate-900">₹{previewMutation.data.totalPrice}</div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full mt-8 h-16 text-lg rounded-2xl shadow-xl shadow-primary-600/20"
                    onClick={handleProceed}
                    rightIcon={<ArrowRight size={20} />}
                  >
                    Confirm & Pay
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 flex flex-col items-center gap-4">
                  <div className="p-4 bg-slate-50 rounded-full"><Info size={32} /></div>
                  <p className="font-bold">Failed to load price info</p>
                  <Button variant="outline" size="sm" onClick={() => window.location.reload()}>Retry</Button>
                </div>
              )}

              <div className="mt-10 flex items-center gap-4 p-6 bg-emerald-50 rounded-[24px] border border-emerald-100">
                <ShieldCheck size={24} className="text-emerald-600 shrink-0" />
                <p className="text-xs text-emerald-800 font-bold leading-relaxed">
                  Best price guarantee. Your reservation is protected by our luxury stay insurance.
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
