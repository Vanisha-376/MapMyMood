import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { PlaceCard } from '@/components/PlaceCard';
import { religiousPlaces } from '@/data/places';
import { Place } from '@/types';

export default function Religion() {
  const navigate = useNavigate();

  const handleSelectPlace = (place: Place) => {
    navigate(`/place/${place.id}`, { state: { place, days: 2, people: 1 } });
  };

  return (
    <div className="page-container">
      <PageHeader title="Religious Places" backTo="/home" />

      <main className="content-container">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">
            Sacred Destinations
          </h2>
          <p className="text-muted-foreground">
            Explore temples, shrines, and spiritual places across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {religiousPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              onSelect={handleSelectPlace}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
