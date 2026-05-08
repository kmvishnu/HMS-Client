import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Wifi, Wind, Coffee, ShieldCheck, Users, Info } from 'lucide-react';
import { useHotelDetails } from '../api/public';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';

const HotelDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const { data: hotel, isLoading } = useHotelDetails(id || '', dates.checkIn, dates.checkOut);

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-12 space-y-8">
        <Skeleton className="h-[500px] w-full rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-[400px] w-full rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!hotel) return <div className="p-20 text-center">Hotel not found</div>;

  const handleBookRoom = (roomType: any) => {
    navigate('/booking/confirm', {
      state: {
        bookingData: {
          hotelId: hotel.id,
          hotelName: hotel.name,
          roomTypeId: roomType.id,
          roomTypeName: roomType.name,
          pricePerNight: roomType.price,
          checkIn: dates.checkIn,
          checkOut: dates.checkOut,
        }
      }
    });
  };

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[500px] mb-12">
        <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden shadow-lg group">
          <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
        {hotel.images?.slice(1, 5).map((img: string, i: number) => (
          <div key={i} className="rounded-2xl overflow-hidden shadow-md group">
            <img src={img} alt={`${hotel.name} ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
                  {hotel.name}
                </h1>
                <div className="flex items-center gap-2 text-slate-500 mt-4 text-lg">
                  <MapPin size={20} className="text-primary-600" />
                  <span>{hotel.location}</span>
                </div>
              </div>
              <div className="hidden md:flex flex-col items-end">
                <div className="flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-xl border border-primary-100">
                  <Star size={18} className="fill-primary-600 text-primary-600" />
                  <span className="text-lg font-bold text-primary-700">{hotel.rating || '4.9'}</span>
                </div>
                <span className="text-sm text-slate-400 mt-2">124 Reviews</span>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl"><Wifi size={24} className="text-slate-600" /></div>
                <span className="font-medium text-slate-700">Free WiFi</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl"><Wind size={24} className="text-slate-600" /></div>
                <span className="font-medium text-slate-700">Air Condition</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl"><Coffee size={24} className="text-slate-600" /></div>
                <span className="font-medium text-slate-700">Breakfast</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl"><ShieldCheck size={24} className="text-slate-600" /></div>
                <span className="font-medium text-slate-700">Safe Box</span>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">About this hotel</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                {hotel.description}
              </p>
            </div>
          </section>

          {/* Room Types */}
          <section className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">Available Room Types</h3>
            <div className="space-y-6">
              {hotel.roomTypes?.map((room: any) => (
                <Card key={room.id} className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center border-slate-100 hover:border-primary-200 transition-all">
                  <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden shadow-sm">
                    <img src={room.images?.[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800'} alt={room.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xl font-bold text-slate-900">{room.name}</h4>
                    <p className="text-slate-500 mt-1">{room.description || 'Spacious room with modern amenities.'}</p>
                    <div className="flex flex-wrap gap-4 mt-4">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600 bg-slate-50 px-3 py-1 rounded-full"><Users size={14} /> 2 Guests</span>
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600 bg-slate-50 px-3 py-1 rounded-full"><Info size={14} /> Non-refundable</span>
                    </div>
                  </div>
                  <div className="w-full md:w-auto text-center md:text-right md:border-l border-slate-100 md:pl-8">
                    <div className="text-2xl font-extrabold text-slate-900">₹{room.price}</div>
                    <div className="text-sm text-slate-500">per night</div>
                    <Button 
                      className="mt-4 w-full md:w-auto" 
                      onClick={() => handleBookRoom(room)}
                      disabled={!room.isAvailable}
                    >
                      {room.isAvailable ? 'Select Room' : 'Sold Out'}
                    </Button>
                    {room.isAvailable && room.stock < 3 && (
                      <div className="text-xs font-bold text-red-500 mt-2 uppercase tracking-tight animate-pulse">
                        Only {room.stock} rooms left!
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Booking Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 space-y-6">
            <Card className="p-8 shadow-2xl border-primary-50 overflow-visible relative">
              {/* Floating Badge */}
              <div className="absolute -top-4 left-8 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                Best Value
              </div>

              <div className="flex items-end gap-2 mb-8">
                <span className="text-3xl font-extrabold text-slate-900">₹{hotel.minPrice}</span>
                <span className="text-slate-500 mb-1">/ night</span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="bg-white p-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Check-in</label>
                    <input 
                      type="date" 
                      className="w-full text-sm font-bold text-slate-900 focus:outline-none" 
                      onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                    />
                  </div>
                  <div className="bg-white p-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Check-out</label>
                    <input 
                      type="date" 
                      className="w-full text-sm font-bold text-slate-900 focus:outline-none" 
                      onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                    />
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-4 rounded-2xl">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Guests</label>
                  <select className="w-full text-sm font-bold text-slate-900 focus:outline-none appearance-none bg-transparent">
                    <option>1 Guest</option>
                    <option selected>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between text-slate-600">
                  <span>₹{hotel.minPrice} x 0 nights</span>
                  <span>₹0</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Service fee</span>
                  <span>₹0</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="font-bold text-slate-900">₹0</span>
                </div>
              </div>

              <Button className="w-full mt-8 h-14 text-lg shadow-xl shadow-primary-600/20" variant="primary">
                Check Availability
              </Button>
              
              <p className="text-center text-xs text-slate-400 mt-4">You won't be charged yet</p>
            </Card>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Secure Booking</h4>
                <p className="text-sm text-slate-500">Your payment data is encrypted.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
