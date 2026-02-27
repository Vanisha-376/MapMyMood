import { Place } from '@/types';
import { MapPin, Star, Utensils, Hotel, IndianRupee, Heart, HeartOff } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

interface PlaceCardProps {
  place: Place;
  onSelect?: (place: Place) => void;
  showActions?: boolean;
}

export function PlaceCard({ place, onSelect, showActions = true }: PlaceCardProps) {
  const { addToWhitelist, removeFromWhitelist, isInWhitelist } = useApp();
  const inWhitelist = isInWhitelist(place.id);

  const handleWhitelistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWhitelist) {
      removeFromWhitelist(place.id);
      toast.success('Removed from Whitelist');
    } else {
      addToWhitelist({ ...place, addedAt: new Date().toISOString() });
      toast.success('Added to Whitelist!');
    }
  };

  return (
    <div className="card-travel animate-slide-up">
      <div className="relative">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {place.rating && (
            <span className="flex items-center gap-1 px-2 py-1 bg-card/90 backdrop-blur-sm rounded-full text-sm font-medium">
              <Star className="w-4 h-4 text-accent fill-accent" />
              {place.rating}
            </span>
          )}
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            place.type === 'religious' 
              ? 'bg-temple text-temple-foreground' 
              : 'bg-tourism text-tourism-foreground'
          }`}>
            {place.type === 'religious' ? 'Religious' : 'Tourism'}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground">{place.name}</h3>
          {place.state && (
            <span className="flex items-center gap-1 text-muted-foreground text-sm">
              <MapPin className="w-3 h-3" />
              {place.state}
            </span>
          )}
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {place.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Utensils className="w-4 h-4 text-primary" />
            <span className="text-foreground font-medium">Famous Food:</span>
            <span className="text-muted-foreground truncate">{place.famousFood.slice(0, 2).join(', ')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Hotel className="w-4 h-4 text-primary" />
            <span className="text-foreground font-medium">Top Stay:</span>
            <span className="text-muted-foreground truncate">{place.hotels[0]?.name}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-1">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span className="text-lg font-semibold text-foreground">₹{place.totalCost.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">/person</span>
          </div>
        </div>

        {showActions && (
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onSelect?.(place)}
              className="flex-1 px-4 py-2.5 gradient-primary text-primary-foreground rounded-lg font-medium text-sm transition-all hover:opacity-90"
            >
              Select This Place
            </button>
            <button
              onClick={handleWhitelistToggle}
              className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all border ${
                inWhitelist
                  ? 'border-destructive text-destructive hover:bg-destructive/10'
                  : 'border-primary text-primary hover:bg-primary/10'
              }`}
            >
              {inWhitelist ? <HeartOff className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
