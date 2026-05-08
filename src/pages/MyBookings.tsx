import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ChevronRight, ChevronDown, Clock, CheckCircle, CreditCard } from 'lucide-react';
import { useMyBookings } from '../hooks/useBookingHooks';
import { Skeleton } from '../components/ui/Skeleton';
import StatusBadge from '../components/ui/StatusBadge';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { isAfter, parseISO } from 'date-fns';
import { formatDateForUI } from '../utils/dateUtils';

const MyBookings: React.FC = () => {
  const navigate = useNavigate();
  const { data: bookings, isLoading } = useMyBookings();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const filteredBookings = bookings?.filter((b: any) => {
    const isUpcoming = isAfter(parseISO(b.checkIn), new Date());
    return activeTab === 'upcoming' ? isUpcoming : !isUpcoming;
  });

  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-extrabold text-slate-900">My Bookings</h1>
        <p className="text-slate-500 mt-2">Manage your reservations and view your travel history.</p>
      </div>

      <div className="flex gap-4 mb-8 p-1.5 bg-slate-100 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'upcoming' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'past' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Past Trips
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : (filteredBookings?.length ?? 0) > 0 ? (
        <div className="space-y-6">
          {filteredBookings.map((booking: any) => (
            <Card 
              key={booking.id} 
              className="p-6 border-slate-100 cursor-pointer"
              onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="h-20 w-20 rounded-2xl overflow-hidden shadow-sm shrink-0">
                    <img 
                      src={booking.hotelImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=200'} 
                      alt="Hotel" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{booking.hotelName}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <Calendar size={14} />
                        <span>{formatDateForUI(booking.checkIn)} − {formatDateForUI(booking.checkOut)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin size={14} />
                        <span>{booking.hotelLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-none pt-4 md:pt-0">
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-slate-900">₹{booking.totalPrice}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Paid</div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={booking.status.toLowerCase()} />
                    {expandedId === booking.id ? <ChevronDown size={20} className="text-slate-300" /> : <ChevronRight size={20} className="text-slate-300" />}
                  </div>
                </div>
              </div>

              {expandedId === booking.id && (
                <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-12 animate-in fade-in slide-in-from-top-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Guest Details</h4>
                    <div className="space-y-3">
                      {booking.guests.map((g: any, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-slate-700 font-medium">
                          <CheckCircle size={16} className="text-emerald-500" />
                          {g.name} ({g.age} yrs)
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Stay Info</h4>
                    <div className="space-y-3 text-slate-700 font-medium">
                      <div className="flex items-center gap-2"><Clock size={16} className="text-primary-500" /> 15:00 Check-in</div>
                      <div className="flex items-center gap-2"><Clock size={16} className="text-primary-500" /> 11:00 Check-out</div>
                      <div className="text-sm text-slate-500 mt-2">Room: {booking.roomTypeName}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-end">
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                      <CreditCard size={16} />
                      Paid via Visa •••• 4242
                    </div>
                    <button className="text-primary-600 font-bold text-sm hover:underline">Download Receipt</button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title={activeTab === 'upcoming' ? "No upcoming trips" : "No travel history"}
          description={activeTab === 'upcoming' ? "You don't have any bookings scheduled yet. Start exploring!" : "You haven't completed any trips with us yet."}
          actionLabel="Explore Hotels"
          onAction={() => navigate('/search')}
        />
      )}
    </div>
  );
};

export default MyBookings;
