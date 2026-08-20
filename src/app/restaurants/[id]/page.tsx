'use client';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import MenuItemCard from '@/components/MenuItemCard';
import { Star, Phone, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function RestaurantPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();

  const restaurantQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'restaurants', params.id);
  }, [firestore, params.id]);
  const { data: restaurant, isLoading: isRestaurantLoading, error } = useDoc(restaurantQuery);

  const menuItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'restaurants', params.id, 'menuItems');
  }, [firestore, params.id]);
  const { data: menuItems, isLoading: areMenuItemsLoading } = useCollection(menuItemsQuery);

  if (isRestaurantLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="h-64 md:h-80 rounded-lg mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-8 w-1/3" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Skeleton className="h-40 rounded-lg" />
              <Skeleton className="h-40 rounded-lg" />
              <Skeleton className="h-40 rounded-lg" />
              <Skeleton className="h-40 rounded-lg" />
            </div>
          </div>
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Skeleton className="h-8 w-1/2" />
              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find(img => img.id === restaurant.image);

  return (
    <div className="container py-8">
      <header className="relative h-64 md:h-80 rounded-lg overflow-hidden mb-8 shadow-lg">
        {placeholder &&
          <Image
            src={placeholder.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
            data-ai-hint={placeholder.imageHint}
          />
        }
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <Badge variant="secondary" className="mb-2 bg-primary/80 text-primary-foreground border-none">{restaurant.cuisine}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-headline drop-shadow-lg">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-lg">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span>{restaurant.rating}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold mb-6 font-headline">Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {areMenuItemsLoading ? (
              <>
                <Skeleton className="h-40 rounded-lg" />
                <Skeleton className="h-40 rounded-lg" />
              </>
            ) : (
              menuItems && menuItems.map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))
            )}
          </div>
        </div>
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <h3 className="text-2xl font-bold font-headline">Restaurant Info</h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-primary" />
                <span>{restaurant.contact.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 text-primary" />
                <span>{restaurant.contact.phone}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
