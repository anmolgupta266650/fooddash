'use client';
import { useState } from 'react';
import { Input } from "@/components/ui/input";
import RestaurantCard from "@/components/RestaurantCard";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const firestore = useFirestore();

  const restaurantsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'restaurants');
  }, [firestore]);

  const { data: restaurants, isLoading } = useCollection(restaurantsQuery);
  
  const filteredRestaurants = restaurants?.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="w-full">
      <section className="relative w-full h-[40vh] md:h-[50vh] text-white">
        {heroImage &&
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        }
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 drop-shadow-lg">FoodDash</h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl drop-shadow-md">Craving something delicious? Find your next favorite meal from local restaurants.</p>
          <div className="w-full max-w-lg relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"/>
            <Input
              type="text"
              placeholder="Search for restaurants or cuisine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 h-12 text-lg text-foreground"
            />
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="text-3xl font-bold mb-8 font-headline">Featured Restaurants</h2>
        {isLoading && (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
             {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[200px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
             ))}
           </div>
        )}
        {!isLoading && filteredRestaurants && filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          !isLoading && <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No restaurants found{searchTerm ? ` for "${searchTerm}"` : ''}.</p>
          </div>
        )}
      </section>
    </div>
  );
}
