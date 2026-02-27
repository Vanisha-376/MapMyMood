import { useState } from 'react';
import { Place, TransportOption } from '@/types';
import { Car, Utensils, Hotel, Calculator } from 'lucide-react';

interface CostBreakdownProps {
  place: Place;
  numberOfPeople?: number;
  numberOfDays?: number;
}

export function CostBreakdown({ place, numberOfPeople = 1, numberOfDays = 1 }: CostBreakdownProps) {
  const [selectedTransport, setSelectedTransport] = useState<TransportOption>(
    place.transportOptions?.[0] || { vehicle: 'Car/Taxi', icon: '🚗', cost: place.transportCost }
  );

  const transport = selectedTransport.cost * numberOfPeople;
  const food = place.foodCost * numberOfPeople * numberOfDays;
  const stay = place.stayCost * numberOfDays;
  const total = transport + food + stay;

  return (
    <div className="bg-card rounded-xl p-5 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-primary" />
        <h3 className="font-display text-lg font-semibold text-foreground">Cost Breakdown</h3>
      </div>

      {/* Transport Options */}
      {place.transportOptions && place.transportOptions.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
            <Car className="w-4 h-4 text-primary" />
            Choose Transport Mode
          </p>
          <div className="grid grid-cols-2 gap-2">
            {place.transportOptions.map((option) => (
              <button
                key={option.vehicle}
                onClick={() => setSelectedTransport(option)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                  selectedTransport.vehicle === option.vehicle
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-secondary/50 text-foreground hover:border-primary/40'
                }`}
              >
                <span className="text-lg">{option.icon}</span>
                <div className="text-left">
                  <p className="text-xs leading-tight">{option.vehicle}</p>
                  <p className="font-semibold">₹{option.cost.toLocaleString()}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {[
          { icon: Car, label: `Transport (${selectedTransport.vehicle})`, amount: transport, color: 'text-primary' },
          { icon: Utensils, label: 'Food', amount: food, color: 'text-accent' },
          { icon: Hotel, label: 'Stay', amount: stay, color: 'text-temple' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-secondary ${item.color}`}>
                <item.icon className="w-4 h-4" />
              </div>
              <span className="text-foreground font-medium text-sm">{item.label}</span>
            </div>
            <span className="font-semibold text-foreground">₹{item.amount.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t-2 border-primary/20">
        <div className="flex items-center justify-between">
          <span className="text-lg font-display font-semibold text-foreground">Total Estimated Cost</span>
          <span className="text-2xl font-bold text-primary">₹{total.toLocaleString()}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          For {numberOfPeople} {numberOfPeople > 1 ? 'people' : 'person'} • {numberOfDays} {numberOfDays > 1 ? 'days' : 'day'}
        </p>
      </div>
    </div>
  );
}
