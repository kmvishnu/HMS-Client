import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { motion } from 'framer-motion';

const BookingSuccess: React.FC = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return <div className="p-20 text-center"><Link to="/">Go Home</Link></div>;
  }

  return (
    <div className="container mx-auto px-6 py-20 flex flex-col items-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
        className="text-emerald-500 mb-8"
      >
        <CheckCircle2 size={80} />
      </motion.div>

      <h1 className="text-4xl font-display font-extrabold text-slate-900 text-center">Booking Confirmed!</h1>
      <p className="text-slate-500 mt-3 text-center max-w-md">
        Your stay has been successfully booked. An email confirmation has been sent to your address.
      </p>

      <Card className="w-full max-w-2xl mt-12 p-8 border-emerald-100 bg-emerald-50/30">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Booking ID</div>
            <div className="text-lg font-bold text-slate-900 mb-6">#{booking.id?.slice(-8).toUpperCase()}</div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-primary-600" />
                <span className="font-bold text-slate-700">{booking.roomType?.hotel?.name || 'Grand Hyatt'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-primary-600" />
                <span className="font-bold text-slate-700">{booking.checkIn} − {booking.checkOut}</span>
              </div>
            </div>
          </div>
          
          <div className="md:text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid</div>
            <div className="text-3xl font-extrabold text-emerald-600">${booking.totalPrice}</div>
            
            <div className="mt-8">
              <Link to="/my-bookings">
                <Button variant="outline" size="sm">Manage Bookings</Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-12 flex flex-col md:flex-row gap-4">
        <Link to="/">
          <Button variant="ghost">Back to Home</Button>
        </Link>
        <Link to="/search">
          <Button rightIcon={<ArrowRight size={20} />}>Plan another trip</Button>
        </Link>
      </div>
    </div>
  );
};

export default BookingSuccess;
