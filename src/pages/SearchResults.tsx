import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { useSearch } from '../api/public';
import HotelCard from '../features/hotels/HotelCard';
import { HotelCardSkeleton } from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import EmptyState from '../components/ui/EmptyState';

const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get values from URL
  const location = searchParams.get('location') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '1';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const features = searchParams.get('features')?.split(',') || [];
  const page = parseInt(searchParams.get('page') || '1');

  const { data, isLoading } = useSearch({
    location,
    checkIn,
    checkOut,
    guests,
    minPrice,
    maxPrice,
    features: features.join(','),
    page,
    limit: 12,
  });

  const updateFilters = (newFilters: any) => {
    const current = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...current, ...newFilters, page: '1' });
  };

  const toggleFeature = (feature: string) => {
    const newFeatures = features.includes(feature)
      ? features.filter(f => f !== feature)
      : [...features, feature];
    updateFilters({ features: newFeatures.join(',') });
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className={`md:w-80 space-y-8 ${isFilterOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden md:block'}`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal size={20} /> Filters
            </h2>
            {isFilterOpen && (
              <button onClick={() => setIsFilterOpen(false)} className="md:hidden p-2">
                <X size={24} />
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Price Range</label>
              <div className="flex items-center gap-3 mt-3">
                <Input
                  placeholder="Min"
                  type="number"
                  value={minPrice}
                  onChange={(e) => updateFilters({ minPrice: e.target.value })}
                />
                <span className="text-slate-400">−</span>
                <Input
                  placeholder="Max"
                  type="number"
                  value={maxPrice}
                  onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Features</label>
              <div className="space-y-3 mt-4">
                {['WiFi', 'AC', 'Pool', 'Parking', 'Gym', 'Spa'].map((f) => (
                  <label key={f} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500/20 transition-all"
                      checked={features.includes(f)}
                      onChange={() => toggleFeature(f)}
                    />
                    <span className="text-slate-600 group-hover:text-slate-900 transition-colors">{f}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full mt-4 md:hidden"
            onClick={() => setIsFilterOpen(false)}
          >
            Apply Filters
          </Button>
        </aside>

        {/* Main Content */}
        <main className="flex-grow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isLoading ? 'Searching...' : `${data?.total || 0} stays in ${location || 'all locations'}`}
              </h1>
              <p className="text-slate-500 mt-1">Review availability and book your perfect stay.</p>
            </div>
            <Button
              variant="outline"
              className="md:hidden flex items-center gap-2"
              onClick={() => setIsFilterOpen(true)}
            >
              <Filter size={18} /> Filters
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array(6).fill(0).map((_, i) => <HotelCardSkeleton key={i} />)}
            </div>
          ) : (data?.hotels?.length ?? 0) > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.hotels?.map((hotel: any) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
              
              {/* Pagination */}
              { (data?.totalPages ?? 0) > 1 && (
                <div className="mt-16 flex justify-center gap-2">
                  {Array.from({ length: data?.totalPages || 0 }).map((_, i) => (
                    <Button
                      key={i}
                      variant={page === i + 1 ? 'primary' : 'outline'}
                      size="sm"
                      className="w-10 h-10 p-0"
                      onClick={() => updateFilters({ page: (i + 1).toString() })}
                    >
                      {i + 1}
                    </Button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title="No hotels found"
              description="We couldn't find any hotels matching your search. Try adjusting your filters or location."
              actionLabel="Clear all filters"
              onAction={() => setSearchParams({ location })}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchResults;
