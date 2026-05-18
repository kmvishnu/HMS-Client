import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useHomeData, useLocations } from '../api/public';
import Button from '../components/ui/Button';
import HotelCard from '../features/hotels/HotelCard';
import { HotelCardSkeleton } from '../components/ui/Skeleton';
import { motion } from 'framer-motion';
import { useSearchContext } from '../context/SearchContext';
import { validateDateRange, getTodayStr, getTomorrowStr } from '../utils/dateUtils';
import toast from 'react-hot-toast';

const normalize = (str: string) =>
  str.trim().toLowerCase().replace(/\s+/g, '');

const getLocationImage = (location: string) => {
  const query = encodeURIComponent(location + " city");
  return `https://source.unsplash.com/600x400/?${query}`;
};

const cityMap: Record<string, string> = {
  trivandrum: 'https://images.unsplash.com/photo-1593693397690-362bb9ae26a2?auto=format&fit=crop&w=600&q=80',
  thrissur: 'https://images.unsplash.com/photo-1620766165457-a80fe592170d?auto=format&fit=crop&w=600&q=80',
  kochi: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80'
};

const fallbackImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80'
];

const imageCache = new Map<string, string>();

const getCachedImage = (loc: string) => {
  if (!imageCache.has(loc)) {
    imageCache.set(loc, getLocationImage(loc));
  }
  return imageCache.get(loc)!;
};

const Home: React.FC = () => {
  const { 
    location, setLocation, 
    checkIn, setCheckIn, 
    checkOut, setCheckOut, 
    guests, setGuests 
  } = useSearchContext();

  const [showLocations, setShowLocations] = useState(false);
  const { data: homeData, isLoading } = useHomeData();
  const { data: locations } = useLocations(location);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateDateRange(checkIn, checkOut);
    if (!validation.isValid) {
      toast.error(validation.error || 'Please select valid dates');
      return;
    }

    const params = new URLSearchParams({
      location,
      checkIn,
      checkOut,
      guests,
    });
    navigate(`/search?${params.toString()}`);
  };

  const selectLocation = (loc: string) => {
    setLocation(loc);
    setShowLocations(false);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000"
            alt="Hero"
            className="w-full h-full object-cover brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-white"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-white tracking-tight leading-tight"
          >
            Find your next <br /> <span className="text-primary-400">perfect stay.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 mt-6 max-w-2xl mx-auto"
          >
            Explore luxury hotels, cozy boutique stays, and everything in between.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 max-w-4xl mx-auto"
          >
            <form 
              onSubmit={handleSearch}
              className="bg-white p-2 md:p-3 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col lg:flex-row items-center gap-2 border border-slate-100"
            >
              {/* Destination */}
              <div className="flex-grow w-full relative group">
                <div className="flex flex-col px-6 py-3 rounded-[24px] hover:bg-slate-50 transition-all cursor-pointer">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] block mb-1">Destination</label>
                  <div className="flex items-center">
                    <MapPin size={18} className="text-primary-600 mr-2" />
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      className="bg-transparent border-none focus:outline-none w-full text-slate-900 font-bold placeholder:text-slate-500"
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        setShowLocations(true);
                      }}
                      onFocus={() => setShowLocations(true)}
                    />
                  </div>
                </div>

                {/* Autocomplete Dropdown */}
                {showLocations && locations && locations.length > 0 && (
                  <div className="absolute top-full left-0 w-full mt-4 bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 py-3 overflow-hidden animate-in fade-in slide-in-from-top-2">
                    {locations.map((loc, i) => (
                      <button
                        key={i}
                        type="button"
                        className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-slate-50 transition-colors text-slate-700"
                        onClick={() => selectLocation(loc)}
                      >
                        <div className="bg-slate-100 p-2 rounded-xl text-slate-500">
                          <MapPin size={16} />
                        </div>
                        <span className="font-bold">{loc}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden lg:block h-10 w-px bg-slate-100"></div>

              {/* Dates */}
              <div className="flex-grow w-full grid grid-cols-2">
                <div className={`flex flex-col px-6 py-3 rounded-[24px] hover:bg-slate-50 transition-all cursor-pointer border-r border-slate-50 ${!checkIn && 'ring-0 ring-primary-400/20'}`}>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] block mb-1">Check In</label>
                  <input 
                    type="date" 
                    className="bg-transparent border-none focus:outline-none w-full text-sm font-sans font-bold text-slate-500 cursor-pointer"
                    value={checkIn}
                    min={getTodayStr()}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className={`flex flex-col px-6 py-3 rounded-[24px] hover:bg-slate-50 transition-all cursor-pointer ${!checkOut && 'ring-0 ring-primary-400/20'}`}>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] block mb-1">Check Out</label>
                  <input 
                    type="date" 
                    className="bg-transparent border-none focus:outline-none w-full text-sm font-sans font-bold text-slate-500 cursor-pointer"
                    value={checkOut}
                    min={checkIn || getTodayStr()}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="hidden lg:block h-10 w-px bg-slate-100"></div>

              {/* Guests */}
              <div className="w-full lg:w-48">
                <div className="flex flex-col px-6 py-3 rounded-[24px] hover:bg-slate-50 transition-all cursor-pointer">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] block mb-1">Travelers</label>
                  <select 
                    className="bg-transparent border-none focus:outline-none w-full text-sm font-bold text-slate-500 cursor-pointer appearance-none"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4+ Guests</option>
                  </select>
                </div>
              </div>

              <Button type="submit" className="w-full lg:w-auto h-14 px-10 rounded-[24px] shadow-xl shadow-primary-600/20 bg-primary-600 hover:bg-primary-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                <Search size={20} className="mr-2" /> Search
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-50/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-slate-100 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                Featured <span className="text-primary-600">Stays</span>
              </h2>
              <p className="text-slate-500 mt-4 text-xl leading-relaxed">
                Experience the pinnacle of luxury and comfort with our hand-picked selection of premium hotels.
              </p>
            </div>
            <Link 
              to="/search" 
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-primary-600 transition-all group shadow-xl shadow-slate-900/10 hover:shadow-primary-600/20"
            >
              Explore all <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => <HotelCardSkeleton key={i} />)
            ) : (
              homeData?.featuredHotels?.map((hotel) => (
                <motion.div
                  key={hotel.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <HotelCard hotel={hotel} />
                </motion.div>
              ))
            )}
          </div>
          
          {/* Empty state for featured hotels */}
          {!isLoading && (!homeData?.featuredHotels || homeData.featuredHotels.length === 0) && (
            <div className="text-center py-20 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
              <p className="text-slate-400 font-medium">No featured hotels available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Top Locations */}
      <section className="py-32 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight mb-6">Top <span className="text-primary-600">Destinations</span></h2>
            <p className="text-slate-500 text-xl leading-relaxed">
              Discover the most popular places to stay and explore around the world.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {homeData?.topLocations && homeData.topLocations.length > 0 ? (
              homeData.topLocations.map((loc, i) => {
                const key = normalize(loc);
                const imgUrl = cityMap[key] || getCachedImage(loc);

                return (
                  <button
                    key={i}
                    onClick={() => navigate(`/search?location=${encodeURIComponent(loc)}&checkIn=${getTodayStr()}&checkOut=${getTomorrowStr()}`)}
                    className="group relative h-80 rounded-[40px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700"
                  >
                    <img 
                      src={imgUrl} 
                      alt={loc} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      onError={(e) => {
                        const fallback = fallbackImages[i % fallbackImages.length];
                        e.currentTarget.src = fallback;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                      <span className="text-white font-black text-2xl tracking-tight mb-1 group-hover:translate-y-[-4px] transition-transform duration-500">{loc}</span>
                      <div className="h-1 w-12 bg-primary-500 rounded-full group-hover:w-20 transition-all duration-500"></div>
                      <span className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">View Stays</span>
                    </div>
                  </button>
                );
              })
            ) : !isLoading && (
              <div className="col-span-full text-center py-20 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
                <p className="text-slate-400 font-medium">No top destinations available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
