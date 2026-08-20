import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, Clock } from 'lucide-react';
import { Badge } from './ui/badge';
import { WithId } from '@/firebase';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

interface RestaurantCardProps {
  restaurant: WithId<Restaurant>;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const placeholder = PlaceHolderImages.find(img => img.id === restaurant.image);

  return (
    <Link href={`/restaurants/${restaurant.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
        <div className="relative w-full h-48">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={restaurant.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
            />
          )}
        </div>
        <CardHeader>
          <CardTitle className="font-headline">{restaurant.name}</CardTitle>
          <CardDescription>
            <Badge variant="outline">{restaurant.cuisine}</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow" />
        <CardFooter className="text-sm text-muted-foreground flex justify-between">
           <div className="flex items-center gap-1">
             <Star className="w-4 h-4 text-primary fill-primary"/>
             <span>{restaurant.rating}</span>
           </div>
           <div className="flex items-center gap-1">
             <Clock className="w-4 h-4"/>
             <span>{restaurant.deliveryTime}</span>
           </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
