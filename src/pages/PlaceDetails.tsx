import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { CostBreakdown } from '@/components/CostBreakdown';
import { useApp } from '@/context/AppContext';
import { allPlaces } from '@/data/places';
import { Place } from '@/types';
import { MapPin, Star, Utensils, Hotel, Heart, HeartOff, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function PlaceDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToWhitelist, removeFromWhitelist, isInWhitelist } = useApp();

  const state = location.state as { place?: Place; days?: number; people?: number } | null;
  const place = state?.place || allPlaces.find((p) => p.id === id);
  const days = state?.days || 2;
  const people = state?.people || 1;

  if (!place) {
    return (
      <div className="page-container">
        <PageHeader title="Place Not Found" />
        <main className="content-container text-center">
          <p className="text-muted-foreground">This place could not be found.</p>
        </main>
      </div>
    );
  }

  const inWhitelist = isInWhitelist(place.id);

  const handleWhitelistToggle = () => {
    if (inWhitelist) {
      removeFromWhitelist(place.id);
      toast.success('Removed from Whitelist');
    } else {
      addToWhitelist({ ...place, addedAt: new Date().toISOString() });
      toast.success('Added to Whitelist!');
    }
  };

  const handleBookNow = () => {
    toast.success('Trip planned successfully! 🎉');
    navigate('/home');
  };

  return (
    <div className="page-container">
      <PageHeader title={place.name} />

      <main className="content-container">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in">
            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  place.type === 'religious'
                    ? 'bg-temple text-temple-foreground'
                    : 'bg-tourism text-tourism-foreground'
                }`}>
                  {place.type === 'religious' ? '🛕 Religious' : '🏖️ Tourism'}
                </span>
              </div>
              {place.rating && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1.5 bg-card/90 backdrop-blur-sm rounded-full">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="font-semibold text-foreground">{place.rating}</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-display font-bold text-foreground mb-1">{place.name}</h1>
                  {place.state && (
                    <p className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {place.state}, India
                    </p>
                  )}
                </div>
              </div>
              <p className="text-foreground leading-relaxed">{place.description}</p>
            </div>

            {/* Famous Food */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-display font-semibold text-foreground">Famous Food</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {place.famousFood.map((food) => (
                  <span
                    key={food}
                    className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {food}
                  </span>
                ))}
              </div>
            </div>

            {/* Hotels */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Hotel className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-display font-semibold text-foreground">Popular Hotels & Stays</h2>
              </div>
              <div className="space-y-3">
                {place.hotels.map((hotel) => (
                  <div
                    key={hotel.name}
                    className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-foreground">{hotel.name}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        {Array.from({ length: hotel.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-accent fill-accent" />
                        ))}
                      </div>
                    </div>
                    <span className="font-semibold text-foreground">
                      ₹{hotel.pricePerNight.toLocaleString()}/night
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 animate-slide-up">
            {/* Cost Breakdown */}
            <CostBreakdown place={place} numberOfPeople={people} numberOfDays={days} />

            {/* Actions */}
            <div className="bg-card rounded-xl p-5 shadow-card space-y-3">
              <button
                onClick={handleBookNow}
                className="w-full py-3 gradient-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
              >
                <Check className="w-5 h-5" />
                Select This Place
              </button>
              <button
                onClick={handleWhitelistToggle}
                className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all border ${
                  inWhitelist
                    ? 'border-destructive text-destructive hover:bg-destructive/10'
                    : 'border-primary text-primary hover:bg-primary/10'
                }`}
              >
                {inWhitelist ? (
                  <>
                    <HeartOff className="w-5 h-5" />
                    Remove from Whitelist
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5" />
                    Add to Whitelist
                  </>
                )}
              </button>
            </div>

            {/* Trip Info */}
            <div className="bg-secondary/50 rounded-xl p-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Trip Details:</strong><br />
                {people} {people > 1 ? 'travelers' : 'traveler'} • {days} {days > 1 ? 'days' : 'day'}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
