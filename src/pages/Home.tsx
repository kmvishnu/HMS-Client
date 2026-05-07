import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useHomeData, useLocations } from '../api/public';
import Button from '../components/ui/Button';
import HotelCard from '../features/hotels/HotelCard';
import { HotelCardSkeleton } from '../components/ui/Skeleton';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const [location, setLocation] = useState('');
  const [showLocations, setShowLocations] = useState(false);
  const { data: homeData, isLoading } = useHomeData();
  const { data: locations } = useLocations(location);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?location=${encodeURIComponent(location)}`);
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
              className="bg-white p-2 md:p-4 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center gap-2 md:gap-4 border border-white/20"
            >
              <div className="flex-grow w-full relative">
                <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-50 border border-transparent focus-within:border-primary-500/50 transition-all">
                  <MapPin size={20} className="text-slate-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className="bg-transparent border-none focus:outline-none w-full text-slate-900 font-medium placeholder:text-slate-400"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setShowLocations(true);
                    }}
                    onFocus={() => setShowLocations(true)}
                  />
                </div>

                {/* Autocomplete Dropdown */}
                {showLocations && locations && locations.length > 0 && (
                  <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-20 py-2 overflow-hidden">
                    {locations.map((loc, i) => (
                      <button
                        key={i}
                        type="button"
                        className="w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-primary-50 transition-colors text-slate-700"
                        onClick={() => selectLocation(loc)}
                      >
                        <MapPin size={16} className="text-primary-500" />
                        <span className="font-medium">{loc}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden md:flex h-12 w-px bg-slate-200 mx-2"></div>

              <div className="flex-grow w-full">
                <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-50 border border-transparent">
                  <Calendar size={20} className="text-slate-400 mr-3" />
                  <span className="text-slate-400 text-sm font-medium">Add dates</span>
                </div>
              </div>

              <Button type="submit" className="w-full md:w-auto h-14 px-8 rounded-2xl shadow-lg shadow-primary-600/20">
                <Search size={20} className="mr-2" /> Search
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-display font-extrabold text-slate-900">Featured Stays</h2>
              <p className="text-slate-500 mt-2 text-lg">Hand-picked premium hotels for your next journey.</p>
            </div>
            <Link to="/search" className="flex items-center gap-2 text-primary-600 font-bold group">
              View all <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => <HotelCardSkeleton key={i} />)
            ) : (
              homeData?.featuredHotels?.map((hotel) => (
                <motion.div
                  key={hotel.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <HotelCard hotel={hotel} />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Top Locations */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-12 text-center">Top Destinations</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {homeData?.topLocations?.map((loc, i) => (
              <button
                key={i}
                onClick={() => navigate(`/search?location=${encodeURIComponent(loc)}`)}
                className="group relative h-64 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <img 
                  src={`https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600`} 
                  alt={loc} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <span className="text-white font-bold text-lg">{loc}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
