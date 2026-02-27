import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { PlaceCard } from '@/components/PlaceCard';
import { tourismPlaces } from '@/data/places';
import { Place } from '@/types';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function DecidedPlanning() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [people, setPeople] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [result, setResult] = useState<Place | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !people || !startDate || !endDate) {
      toast.error('Please fill in all fields');
      return;
    }

    // Search for the destination
    const found = tourismPlaces.find(
      (place) => place.name.toLowerCase().includes(destination.toLowerCase())
    );

    setResult(found || null);
    setSearched(true);

    if (found) {
      toast.success(`Found ${found.name}!`);
    } else {
      toast.info('Destination not found. Try searching for Goa, Manali, Jaipur, etc.');
    }
  };

  const handleSelectPlace = (place: Place) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    navigate(`/place/${place.id}`, { state: { place, days, people: parseInt(people) } });
  };

  return (
    <div className="page-container">
      <PageHeader title="Decided Place Planning" backTo="/tourism" />

      <main className="content-container">
        {/* Form */}
        <div className="bg-card rounded-xl p-6 shadow-card mb-8 animate-fade-in">
          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="label-travel">Destination Name</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Goa, Manali, Jaipur"
                    className="input-travel pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="label-travel">Number of People</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="number"
                    value={people}
                    onChange={(e) => setPeople(e.target.value)}
                    placeholder="e.g., 2"
                    className="input-travel pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="label-travel">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="input-travel"
                />
              </div>

              <div>
                <label className="label-travel">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="input-travel"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 gradient-tourism text-tourism-foreground rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              <Search className="w-5 h-5" />
              Search Destination
            </button>
          </form>
        </div>

        {/* Available destinations hint */}
        {!searched && (
          <div className="bg-secondary/50 rounded-xl p-4 mb-6 animate-fade-in">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Available destinations:</strong>{' '}
              {tourismPlaces.map((p) => p.name).join(', ')}
            </p>
          </div>
        )}

        {/* Result */}
        {searched && (
          <div className="animate-slide-up">
            <h2 className="text-xl font-display font-semibold text-foreground mb-4">
              {result ? 'Your Destination' : 'Destination Not Found'}
            </h2>
            {result ? (
              <div className="max-w-md">
                <PlaceCard place={result} onSelect={handleSelectPlace} />
              </div>
            ) : (
              <div className="bg-card rounded-xl p-6 text-center shadow-card">
                <p className="text-muted-foreground mb-4">
                  We couldn't find "{destination}" in our database.
                </p>
                <p className="text-sm text-muted-foreground">
                  Try: {tourismPlaces.map((p) => p.name).join(', ')}
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
