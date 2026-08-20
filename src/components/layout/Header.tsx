'use client';

import Link from 'next/link';
import { UtensilsCrossed, ShoppingCart, User, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Cart from '@/components/Cart';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from 'react';
import { useAuth, useUser } from '@/firebase';

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <UtensilsCrossed className="h-6 w-6 text-primary" />
          <span className="font-headline">FoodDash</span>
        </Link>
        <nav className="ml-6 flex-1 hidden md:flex items-center gap-4 text-sm font-medium">
          <Link href="/ai-recommendations" className="text-foreground/60 transition-colors hover:text-foreground/80 flex items-center gap-2">
            <Bot className="h-4 w-4" />
            AI Recommendations
          </Link>
        </nav>
        <div className="flex items-center gap-4 ml-auto">
          <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{itemCount}</Badge>
            )}
            <span className="sr-only">Open Cart</span>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">User Menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          )}
          
        </div>
      </div>
      <Cart isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
    </header>
  );
}
