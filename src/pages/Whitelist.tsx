import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { useApp } from '@/context/AppContext';
import { MapPin, Trash2, RotateCcw, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function Whitelist() {
  const { whitelist, removeFromWhitelist } = useApp();
  const navigate = useNavigate();

  const handleRemove = (id: string, name: string) => {
    removeFromWhitelist(id);
    toast.success(`${name} removed from whitelist`);
  };

  const handleReplan = (id: string) => {
    const place = whitelist.find((p) => p.id === id);
    if (place) {
      navigate(`/place/${id}`, { state: { place, days: 2, people: 1 } });
    }
  };

  return (
    <div className="page-container">
      <PageHeader title="My Whitelist" backTo="/home" />

      <main className="content-container">
        {whitelist.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-display font-semibold text-foreground mb-2">
              Your Whitelist is Empty
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Save places you'd like to visit later. Browse tourism or religious places and add them to your whitelist.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/tourism')}
                className="px-6 py-3 gradient-tourism text-tourism-foreground rounded-lg font-medium hover:opacity-90 transition-all"
              >
                Explore Tourism
              </button>
              <button
                onClick={() => navigate('/religion')}
                className="px-6 py-3 gradient-temple text-temple-foreground rounded-lg font-medium hover:opacity-90 transition-all"
              >
                Explore Religious Places
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 animate-fade-in">
              <p className="text-muted-foreground">
                {whitelist.length} {whitelist.length === 1 ? 'place' : 'places'} saved for future trips
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
              {whitelist.map((place) => (
                <div key={place.id} className="card-travel">
                  <div className="relative">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-40 object-cover"
                    />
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
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {place.name}
                    </h3>
                    {place.state && (
                      <p className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-3 h-3" />
                        {place.state}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {place.description}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-lg font-semibold text-primary">
                        ₹{place.totalCost.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted-foreground">/person</span>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => handleReplan(place.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 gradient-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-all"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Re-plan
                      </button>
                      <button
                        onClick={() => handleRemove(place.id, place.name)}
                        className="px-4 py-2.5 border border-destructive text-destructive rounded-lg font-medium text-sm hover:bg-destructive/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
