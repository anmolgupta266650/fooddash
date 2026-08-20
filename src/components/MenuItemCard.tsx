'use client';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useCart } from '@/contexts/CartContext';
import { PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { WithId } from '@/firebase';

// Assuming item from firestore has these properties
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurantName?: string; // Optional restaurant name
}

interface MenuItemCardProps {
  item: WithId<MenuItem>;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const placeholder = PlaceHolderImages.find(img => img.id === item.image);

  const handleAddToCart = () => {
    addToCart(item);
    toast({
      title: "Added to cart!",
      description: `${item.name} is waiting for you.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <CardHeader className="flex-row gap-4 items-start p-4">
        {placeholder && (
          <div className="relative w-24 h-24 rounded-md overflow-hidden shrink-0">
            <Image
              src={placeholder.imageUrl}
              alt={item.name}
              fill
              className="object-cover"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
        <div className="flex-grow">
          <CardTitle className="text-lg font-headline mb-1">{item.name}</CardTitle>
          <CardDescription className="text-sm">{item.description}</CardDescription>
        </div>
      </CardHeader>
      <CardFooter className="flex justify-between items-center p-4 pt-0 mt-auto">
        <p className="font-bold text-lg text-primary">${item.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart} size="sm">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
