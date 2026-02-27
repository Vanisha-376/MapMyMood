import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Wallet, MapPin } from 'lucide-react';

export default function Tourism() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <PageHeader title="Tourism" backTo="/home" />

      <main className="content-container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              How would you like to plan?
            </h2>
            <p className="text-muted-foreground">
              Choose a planning method that suits your travel style
            </p>
          </div>

          <div className="grid gap-6 animate-slide-up">
            {/* Budget-wise Planning */}
            <button
              onClick={() => navigate('/tourism/budget')}
              className="group relative overflow-hidden bg-card rounded-2xl p-6 text-left shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full opacity-10 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative flex gap-4">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                  <Wallet className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Budget-wise Planning
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Enter your budget, number of days, and people. We'll suggest the best places 
                    that fit your budget with complete cost breakdowns.
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    Plan by Budget
                    <span>→</span>
                  </span>
                </div>
              </div>
            </button>

            {/* Decided Place Planning */}
            <button
              onClick={() => navigate('/tourism/decided')}
              className="group relative overflow-hidden bg-card rounded-2xl p-6 text-left shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 gradient-tourism rounded-full opacity-10 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative flex gap-4">
                <div className="w-14 h-14 rounded-xl gradient-tourism flex items-center justify-center shrink-0">
                  <MapPin className="w-7 h-7 text-tourism-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Decided Place Planning
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Already know where you want to go? Enter your destination and get detailed 
                    information about the place, food, hotels, and costs.
                  </p>
                  <span className="inline-flex items-center gap-2 text-tourism font-medium text-sm group-hover:gap-3 transition-all">
                    Plan by Destination
                    <span>→</span>
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
