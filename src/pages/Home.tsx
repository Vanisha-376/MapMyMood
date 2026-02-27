import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Palmtree, Church, Heart, Users, MapPin, Compass } from 'lucide-react';
import { BackButton } from '@/components/BackButton';

export default function Home() {
  const { user, whitelist } = useApp();
  const navigate = useNavigate();

  return (
    <div className="page-container">
      {/* Header */}
      <header className="page-header">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BackButton to="/" label="Logout" />
            <div className="flex items-center gap-2">
                <img src="/logo.png" alt="logo" className="w-10 h-10" />
                <span className="font-display font-semibold text-foreground"></span>
            </div>
          </div>
          <button
            onClick={() => navigate('/whitelist')}
            className="relative flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg text-foreground font-medium hover:bg-secondary/80 transition-colors"
          >
            <Heart className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">My Whitelist</span>
            {whitelist.length > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {whitelist.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="content-container">
        {/* Welcome Section */}
        <section className="mb-10 animate-fade-in">
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-temple/5 rounded-2xl p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                <span className="text-xl">👋</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                  Welcome, Traveler!
                </h1>
                {user && (
                  <p className="text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Exploring from {user.location}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="mb-10 animate-slide-up">
          <h2 className="text-xl font-display font-semibold text-foreground mb-4">About Us</h2>
          <div className="bg-card rounded-xl p-6 shadow-card">
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">MapMyMood</strong> is your smart tourism & religious travel companion — an 
              all-in-one travel planner designed to help you discover amazing destinations across India. 
              Whether you're looking for serene beaches, majestic mountains, or sacred temples, we provide 
              budget-wise suggestions with detailed cost breakdowns for transport, food, and accommodation.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              {[
                { icon: '📍', text: 'Curated Destinations' },
                { icon: '💰', text: 'Budget Planning' },
                { icon: '🏨', text: 'Hotel Suggestions' },
                { icon: '🍜', text: 'Local Cuisines' },
              ].map((item) => (
                <span
                  key={item.text}
                  className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-full text-sm text-secondary-foreground"
                >
                  <span>{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Main Navigation Cards */}
        <section className="grid md:grid-cols-2 gap-6 animate-slide-up">
          {/* Tourism Card */}
          <button
            onClick={() => navigate('/tourism')}
            className="group relative overflow-hidden bg-card rounded-2xl p-6 text-left shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="absolute top-0 right-0 w-32 h-32 gradient-tourism rounded-full opacity-10 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative">
              <div className="w-14 h-14 rounded-xl gradient-tourism flex items-center justify-center mb-4 shadow-glow">
                <Palmtree className="w-7 h-7 text-tourism-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">Tourism</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Explore beaches, mountains, cities, and heritage sites with personalized budget planning.
              </p>
              <span className="inline-flex items-center gap-2 text-tourism font-medium text-sm group-hover:gap-3 transition-all">
                Explore Tourism
                <span>→</span>
              </span>
            </div>
          </button>

          {/* Religion Card */}
          <button
            onClick={() => navigate('/religion')}
            className="group relative overflow-hidden bg-card rounded-2xl p-6 text-left shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="absolute top-0 right-0 w-32 h-32 gradient-temple rounded-full opacity-10 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative">
              <div className="w-14 h-14 rounded-xl gradient-temple flex items-center justify-center mb-4 shadow-glow">
                <Church className="w-7 h-7 text-temple-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">Religion</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Visit sacred temples, holy shrines, and spiritual destinations across India.
              </p>
              <span className="inline-flex items-center gap-2 text-temple font-medium text-sm group-hover:gap-3 transition-all">
                Explore Religious Places
                <span>→</span>
              </span>
            </div>
          </button>
        </section>

        {/* Quick Links */}
        <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up">
          {[
            { label: 'Posts & Reels', icon: '📸', path: '/posts' },
            { label: 'My Whitelist', icon: '❤️', path: '/whitelist' },
            { label: 'Cost Calculator', icon: '🧮', path: '/tourism' },
            { label: 'Reviews', icon: '⭐', path: '/posts' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}
