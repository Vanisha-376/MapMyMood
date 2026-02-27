import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { PlaceCard } from '@/components/PlaceCard';
import { tourismPlaces } from '@/data/places';
import { Place } from '@/types';
import { Calendar, Users, Wallet, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function BudgetPlanning() {
  const navigate = useNavigate();
  const [budget, setBudget] = useState('');
  const [days, setDays] = useState('');
  const [people, setPeople] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budget || !days || !people || !startDate || !endDate) {
      toast.error('Please fill in all fields');
      return;
    }

    const budgetNum = parseInt(budget);
    const peopleNum = parseInt(people);
    const daysNum = parseInt(days);

    // Filter places based on budget per person
    const budgetPerPerson = budgetNum / peopleNum;
    const filtered = tourismPlaces.filter((place) => {
      const estimatedCost = place.totalCost * daysNum;
      return estimatedCost <= budgetPerPerson;
    });

    setResults(filtered);
    setSearched(true);
    
    if (filtered.length === 0) {
      toast.info('No places found within your budget. Try increasing your budget.');
    } else {
      toast.success(`Found ${filtered.length} places for you!`);
    }
  };

  const handleSelectPlace = (place: Place) => {
    navigate(`/place/${place.id}`, { state: { place, days: parseInt(days), people: parseInt(people) } });
  };

  return (
    <div className="page-container">
      <PageHeader title="Budget-wise Planning" backTo="/tourism" />

      <main className="content-container">
        {/* Form */}
        <div className="bg-card rounded-xl p-6 shadow-card mb-8 animate-fade-in">
          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label-travel">Total Budget (₹)</label>
                <div className="relative">
                  <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., 50000"
                    className="input-travel pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="label-travel">Number of Days</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="number"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    placeholder="e.g., 5"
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
              className="w-full py-3.5 gradient-primary text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              <Search className="w-5 h-5" />
              Find Places
            </button>
          </form>
        </div>

        {/* Results */}
        {searched && (
          <div className="animate-slide-up">
            <h2 className="text-xl font-display font-semibold text-foreground mb-4">
              {results.length > 0 
                ? `${results.length} Places Found` 
                : 'No Places Found'}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onSelect={handleSelectPlace}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
