import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import type { Hotel } from '../../api/public';
import Card from '../../components/ui/Card';

interface HotelCardProps {
  hotel: Hotel;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  return (
    <Link to={`/hotel/${hotel.id}`}>
      <Card className="h-full group border-slate-100 hover:border-primary-200 transition-all duration-500 overflow-hidden rounded-[32px] bg-white shadow-sm hover:shadow-2xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'}
            alt={hotel.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-sm border border-white/50">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-slate-900">{hotel.rating || '4.8'}</span>
          </div>
          
          <div className="absolute bottom-4 left-4">
             <div className="bg-slate-900/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
               Featured Stay
             </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-primary-600 transition-colors leading-tight">
                {hotel.name}
              </h3>
              <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
                <MapPin size={14} className="text-primary-500" />
                <span className="font-medium">{hotel.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Starting from</span>
              <div className="text-2xl font-black text-slate-900">
                ₹{hotel.minPrice}<span className="text-sm font-medium text-slate-500 tracking-tight"> / night</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white group-hover:rotate-[-45deg] transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-primary-600/20">
              <span className="text-xl font-bold">→</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default HotelCard;
