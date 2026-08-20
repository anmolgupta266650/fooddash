'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import Image from 'next/image';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

interface CartProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function Cart({ isOpen, onOpenChange }: CartProps) {
  const { cartItems, removeFromCart, getCartTotal, clearCart } = useCart();
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();

  const handlePlaceOrder = () => {
    if (!user || !firestore) {
      // Handle case where user is not logged in or firestore is not available
      router.push('/login');
      onOpenChange(false);
      return;
    }

    const orderCollection = collection(firestore, 'users', user.uid, 'orders');
    const orderData = {
      userId: user.uid,
      orderDate: serverTimestamp(),
      status: 'pending',
      total: getCartTotal(),
      itemCount: cartItems.reduce((acc, item) => acc + item.quantity, 0),
      restaurantName: cartItems.length > 0 ? cartItems[0].restaurantName : 'N/A', // Assuming all items from same restaurant
    };

    addDocumentNonBlocking(orderCollection, orderData)
      .then((docRef) => {
        // Now add order items
        const orderItemsCollection = collection(docRef, 'orderItems');
        cartItems.forEach(item => {
          addDocumentNonBlocking(orderItemsCollection, {
            menuItemId: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          });
        });

        clearCart();
        onOpenChange(false);
        router.push(`/order/${docRef.id}`);
      });
  };

  const findImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow pr-4 -mr-6">
              <div className="flex flex-col gap-4 py-4">
                {cartItems.map(item => {
                  const placeholder = findImage(item.image);
                  return (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden">
                      <Image
                        src={placeholder.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        data-ai-hint={placeholder.imageHint}
                      />
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                       <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                       <Button variant="ghost" size="icon" className="h-8 w-8 mt-1" onClick={() => removeFromCart(item.id)}>
                         <Trash2 className="h-4 w-4 text-muted-foreground" />
                       </Button>
                    </div>
                  </div>
                )})}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto">
              <div className="w-full space-y-4">
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <Button onClick={handlePlaceOrder} className="w-full">Place Order</Button>
                  <SheetClose asChild>
                    <Button variant="outline" className="w-full">Continue Shopping</Button>
                  </SheetClose>
                </div>
              </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <SheetClose asChild>
              <Button variant="link" className="mt-2">Start an order</Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
