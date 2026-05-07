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
      <Card className="h-full group">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={hotel.images[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'}
            alt={hotel.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-slate-900">{hotel.rating || '4.8'}</span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-primary-600 transition-colors">
                {hotel.name}
              </h3>
              <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                <MapPin size={14} />
                <span>{hotel.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <span className="text-sm text-slate-500">Starting from</span>
              <div className="text-xl font-bold text-slate-900">
                ${hotel.minPrice}<span className="text-sm font-normal text-slate-500"> / night</span>
              </div>
            </div>
            <div className="h-10 w-10 rounded-full border border-primary-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
              <span className="text-lg font-bold">→</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default HotelCard;
