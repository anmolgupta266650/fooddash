'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, CookingPot, Bike, Home } from 'lucide-react';

const statuses = [
  { name: 'Order Placed', icon: <CheckCircle2 className="h-6 w-6" />, progress: 0 },
  { name: 'Preparing', icon: <CookingPot className="h-6 w-6" />, progress: 33 },
  { name: 'Out for Delivery', icon: <Bike className="h-6 w-6" />, progress: 66 },
  { name: 'Delivered', icon: <Home className="h-6 w-6" />, progress: 100 },
];

export default function OrderStatusTracker() {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    if (currentStatusIndex < statuses.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatusIndex(prevIndex => prevIndex + 1);
      }, 5000); // Update status every 5 seconds for demo
      return () => clearTimeout(timer);
    }
  }, [currentStatusIndex]);

  const currentProgress = statuses[currentStatusIndex].progress;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center font-headline">Track Your Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8 pt-4">
        <div className="space-y-4">
           <Progress value={currentProgress} className="w-full h-3" />
           <p className="text-center font-semibold text-primary text-lg">{statuses[currentStatusIndex].name}</p>
        </div>
        <div className="flex justify-between text-center">
          {statuses.map((status, index) => (
            <div key={status.name} className={`flex flex-col items-center gap-2 w-1/4 ${index <= currentStatusIndex ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${index <= currentStatusIndex ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                {status.icon}
              </div>
              <span className="text-xs sm:text-sm font-medium">{status.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
