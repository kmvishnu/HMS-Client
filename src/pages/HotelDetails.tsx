import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Wifi, Wind, Coffee, ShieldCheck, Users, Info } from 'lucide-react';
import { useHotelDetails } from '../api/public';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { useSearchContext } from '../context/SearchContext';
import { validateDateRange, formatDateForUI, getTodayStr } from '../utils/dateUtils';
import toast from 'react-hot-toast';

const HotelDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    checkIn, setCheckIn, 
    checkOut, setCheckOut, 
    guests, setGuests 
  } = useSearchContext();

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const validation = validateDateRange(checkIn, checkOut);
  const { data: hotel, isLoading } = useHotelDetails(
    id || '', 
    validation.isValid ? checkIn : undefined, 
    validation.isValid ? checkOut : undefined
  );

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

  if (!hotel) return (
    <div className="p-20 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Hotel not found</h2>
      <Button className="mt-4" onClick={() => navigate('/search')}>Back to Search</Button>
    </div>
  );

  const handleBookRoom = (roomType: any) => {
    if (!validation.isValid) {
      toast.error('Please select valid dates first');
      return;
    }
    
    navigate('/booking/confirm', {
      state: {
        bookingData: {
          hotelId: hotel.id,
          hotelName: hotel.name,
          roomTypeId: roomType.id,
          roomTypeName: roomType.name,
          pricePerNight: roomType.price,
          checkIn,
          checkOut,
          guests
        }
      }
    });
  };

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[500px] mb-12">
        <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden shadow-lg group bg-slate-100">
          <img src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1542314831-c6a4d1409e50?auto=format&fit=crop&q=80&w=800'} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
        {hotel.images && hotel.images.length > 1 ? hotel.images.slice(1, 5).map((img: string, i: number) => (
          <div key={i} className="rounded-2xl overflow-hidden shadow-md group bg-slate-100">
            <img src={img} alt={`${hotel.name} ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
        )) : (
          [1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-md group bg-slate-100">
              <img src={`https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800&sig=${i}`} alt="Hotel Preview" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))
        )}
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
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">Choose your room</h3>
              {!validation.isValid && (
                <span className="text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                  Select dates for prices
                </span>
              )}
            </div>

            <div className="space-y-6">
              {hotel.roomTypes?.map((room: any) => {
                const isSelected = selectedRoomId === room.id.toString();
                // If dates aren't valid, we haven't checked availability yet
                const showSelectDates = !validation.isValid;
                // Room is available if explicitly true, or if hotel/room didn't say it's false
                const isAvailable = !showSelectDates && hotel.available !== false && room.available !== false;

                return (
                  <Card 
                    key={room.id} 
                    className={`p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center transition-all duration-300 ${
                      isSelected ? 'border-primary-500 ring-1 ring-primary-500 shadow-xl' : 'border-slate-100 hover:border-primary-200'
                    } ${!isAvailable && !showSelectDates ? 'opacity-60 grayscale' : ''}`}
                    onClick={() => isAvailable && setSelectedRoomId(room.id.toString())}
                  >
                    <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden shadow-sm shrink-0">
                      <img src={room.images?.[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800'} alt={room.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-xl font-bold text-slate-900">{room.name}</h4>
                      <p className="text-slate-500 mt-2 line-clamp-2">{room.description || 'Spacious room with modern amenities.'}</p>
                      <div className="flex flex-wrap gap-3 mt-6">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100"><Users size={14} /> 2 Guests</span>
                        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100"><ShieldCheck size={14} /> Free Cancellation</span>
                      </div>
                    </div>
                    <div className="w-full md:w-auto text-center md:text-right md:border-l border-slate-100 md:pl-8">
                      <div className="text-2xl font-black text-slate-900">₹{room.price}</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">per night</div>
                      
                      {showSelectDates ? (
                        <Button 
                          variant="outline"
                          className="mt-6 w-full md:w-40 h-12"
                          onClick={(e) => {
                            e.stopPropagation();
                            document.getElementById('checkInInput')?.focus();
                          }}
                        >
                          Select Dates
                        </Button>
                      ) : !isAvailable ? (
                        <Button 
                          className="mt-6 w-full md:w-40 h-12" 
                          disabled
                        >
                          Not Available
                        </Button>
                      ) : (
                        <Button 
                          className={`mt-6 w-full md:w-40 h-12 transition-all ${isSelected ? 'bg-primary-600 shadow-lg shadow-primary-600/20' : ''}`} 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookRoom(room);
                          }}
                        >
                          {isSelected ? 'Continue' : 'Select Room'}
                        </Button>
                      )}
                      
                      {isAvailable && room.stock < 5 && (
                        <div className="text-[10px] font-black text-red-500 mt-3 uppercase tracking-widest animate-pulse">
                          Only {room.stock} left!
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sticky Booking Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 space-y-6">
            <Card className="p-8 shadow-2xl border-primary-50 rounded-[32px] overflow-visible relative bg-white">
              <div className="absolute -top-4 left-8 bg-primary-600 text-white text-[10px] font-black px-4 py-2 rounded-full tracking-widest uppercase shadow-lg shadow-primary-600/20">
                Book with Confidence
              </div>

              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-black text-slate-900">₹{hotel.minPrice}</span>
                <span className="text-slate-500 font-bold">/ night</span>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 bg-slate-50 rounded-[24px] p-2 border border-slate-100">
                  <div className="flex flex-col px-4 py-2 border-r border-slate-200">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Check-in</label>
                    <input 
                      id="checkInInput"
                      type="date" 
                      className="bg-transparent w-full text-sm font-bold text-slate-900 focus:outline-none cursor-pointer" 
                      value={checkIn}
                      min={getTodayStr()}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col px-4 py-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Check-out</label>
                    <input 
                      type="date" 
                      className="bg-transparent w-full text-sm font-bold text-slate-900 focus:outline-none cursor-pointer" 
                      value={checkOut}
                      min={checkIn || getTodayStr()}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bg-slate-50 rounded-[24px] px-6 py-4 border border-slate-100">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Travelers</label>
                  <select 
                    className="w-full text-sm font-bold text-slate-900 focus:outline-none appearance-none bg-transparent cursor-pointer"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              {validation.isValid ? (
                <div className="mt-8 space-y-4 pt-8 border-t border-slate-100">
                  <div className="flex justify-between text-slate-600 font-medium">
                    <span>Availability</span>
                    {hotel.available ? (
                      <span className="text-emerald-600 font-bold flex items-center gap-1"><ShieldCheck size={16} /> Available</span>
                    ) : (
                      <span className="text-red-500 font-bold">Sold Out</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 text-center italic">Select a room from the list to continue booking</p>
                </div>
              ) : (
                <div className="mt-8 p-6 bg-primary-50 rounded-[24px] border border-primary-100 text-center">
                  <p className="text-sm font-bold text-primary-700 leading-relaxed">
                    Select your dates above to view exact prices and availability for your stay.
                  </p>
                </div>
              )}
            </Card>

            <div className="bg-slate-900 p-8 rounded-[32px] text-white flex items-center gap-6 shadow-xl">
              <div className="p-4 bg-white/10 rounded-2xl">
                <Info size={28} className="text-primary-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg leading-tight">Need assistance?</h4>
                <p className="text-sm text-slate-400 mt-1">Our concierge is available 24/7 to help with your reservation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 z-50 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div>
          <div className="text-lg font-black text-slate-900">₹{hotel.minPrice} <span className="text-xs font-bold text-slate-400">/ night</span></div>
          <div className="text-[10px] font-bold text-primary-600">{validation.isValid ? `${formatDateForUI(checkIn)} - ${formatDateForUI(checkOut)}` : 'Select dates'}</div>
        </div>
        <Button 
          className="px-8 h-12 rounded-xl"
          onClick={() => {
            if (!validation.isValid) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              document.getElementById('room-section')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          {validation.isValid ? 'Book Now' : 'Check Dates'}
        </Button>
      </div>
    </div>
  );
};

export default HotelDetails;
