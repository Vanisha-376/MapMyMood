import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { MapPin, Mail, Plane } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !location) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      toast.error('Please enter a valid email');
      return;
    }

    setUser({ email, location });
    toast.success('Welcome aboard!');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="relative flex-1 flex items-center justify-center px-4 py-12">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-primary/10 blur-2xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-accent/10 blur-3xl" />

        <div className="w-full max-w-md animate-fade-in">
          
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <img
              src="/logo.png"
              alt="logo"
              className="w-20 h-20 mx-auto mb-6 object-contain"
            />

            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              MapMyMood
            </h1>

            <p className="text-muted-foreground">
              Smart Tourism & Religious Travel Planner
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div>
                <label htmlFor="email" className="label-travel">
                  Email ID
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="input-travel pl-12"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="label-travel">
                  Current Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Chennai, Mumbai"
                    className="input-travel pl-12"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 gradient-primary text-primary-foreground rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all hover:opacity-90 shadow-glow"
              >
                <Plane className="w-5 h-5" />
                Start Your Journey
              </button>

            </form>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: '🏖️', label: 'Tourism' },
              { icon: '🛕', label: 'Religious' },
              { icon: '💰', label: 'Budget-wise' },
            ].map((feature) => (
              <div key={feature.label} className="p-3">
                <span className="text-2xl">{feature.icon}</span>
                <p className="text-sm text-muted-foreground mt-1">
                  {feature.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}