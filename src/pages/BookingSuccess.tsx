import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { motion } from 'framer-motion';
import { formatDateForUI } from '../utils/dateUtils';

const BookingSuccess: React.FC = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="container mx-auto px-6 py-32 text-center">
        <h2 className="text-2xl font-bold text-slate-900">No booking info found</h2>
        <Link to="/" className="mt-4 inline-block text-primary-600 font-bold hover:underline">Return to Home</Link>
      </div>
    );
  }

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
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold z-10">✓</div>
          <span className="text-xs font-bold text-emerald-600 mt-2 absolute -bottom-6">Payment</span>
          <div className="absolute top-5 left-1/2 w-full h-0.5 bg-emerald-500 -z-0"></div>
        </div>
        <div className="flex flex-col items-center flex-1 relative">
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold z-10 shadow-lg shadow-emerald-500/20">3</div>
          <span className="text-xs font-bold text-emerald-600 mt-2 absolute -bottom-6">Success</span>
        </div>
      </div>

      <div className="flex flex-col items-center pt-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 200 }}
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mb-10 shadow-xl shadow-emerald-100"
        >
          <CheckCircle2 size={48} />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 text-center leading-tight">Booking Confirmed!</h1>
        <p className="text-slate-500 mt-4 text-center max-w-lg text-lg">
          Your luxury stay is reserved. We've sent the confirmation and itinerary to your email address.
        </p>

        <Card className="w-full max-w-3xl mt-16 p-10 border-emerald-100 bg-white shadow-2xl rounded-[40px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-0 opacity-50"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Reservation ID</div>
              <div className="text-2xl font-black text-slate-900 mb-10">#{booking.id?.toString().slice(-8).toUpperCase()}</div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl text-primary-600"><MapPin size={20} /></div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hotel</div>
                    <div className="font-bold text-slate-700">{booking.hotel_name || booking.roomType?.hotel?.name || 'Your Luxury Hotel'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl text-primary-600"><ShieldCheck size={20} /></div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Room Type</div>
                    <div className="font-bold text-slate-700">{booking.room_type_name || booking.roomType?.name || 'Standard Room'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl text-primary-600"><Calendar size={20} /></div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Period</div>
                    <div className="font-bold text-slate-700">{formatDateForUI(booking.checkIn)} − {formatDateForUI(booking.checkOut)}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:text-right flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Price Paid</div>
                <div className="text-5xl font-black text-emerald-600">₹{booking.totalPrice}</div>
              </div>
              
              <div className="mt-12 md:mt-0">
                <Link to="/my-bookings">
                  <Button variant="outline" className="w-full md:w-auto h-12 rounded-xl border-slate-200 hover:bg-slate-50">
                    Manage My Bookings
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Card>

        <div className="mt-16 flex flex-col sm:flex-row gap-6">
          <Link to="/">
            <Button variant="ghost" className="h-14 px-8 font-bold text-slate-500 hover:text-slate-900">
              Return to Home
            </Button>
          </Link>
          <Link to="/search">
            <Button className="h-14 px-10 rounded-2xl shadow-xl shadow-primary-600/20" rightIcon={<ArrowRight size={20} />}>
              Explore More Stays
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
