'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useCollection, useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userProfileQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileQuery);

  const userOrdersQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'orders');
  }, [firestore, user]);
  const { data: orders, isLoading: areOrdersLoading } = useCollection(userOrdersQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  const getInitials = (name = '') => {
    return name.split(' ').map(n => n[0]).join('');
  }

  if (isUserLoading || isProfileLoading || !userProfile) {
    return (
      <div className="container py-12">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
              <Skeleton className="w-24 h-24 mx-auto mb-4 rounded-full" />
              <Skeleton className="h-8 w-48 mx-auto" />
              <Skeleton className="h-6 w-64 mx-auto mt-2" />
          </CardHeader>
          <CardContent>
            <Separator className="my-6" />
            <h3 className="text-xl font-semibold mb-4 font-headline">Order History</h3>
            <div className="space-y-4">
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/200`} alt="User Avatar" />
                <AvatarFallback>{getInitials(userProfile.name)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-3xl font-headline">{userProfile.name}</CardTitle>
            <CardDescription>{userProfile.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <Separator className="my-6" />
          <h3 className="text-xl font-semibold mb-4 font-headline">Order History</h3>
          <div className="space-y-4">
            {areOrdersLoading && (
              <>
                <Skeleton className="h-20 w-full rounded-lg" />
                <Skeleton className="h-20 w-full rounded-lg" />
              </>
            )}
            {orders && orders.length > 0 ? (
              orders.map(order => (
                <div key={order.id} className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                        <p className="font-semibold">Order #{order.id.substring(0, 8)}</p>
                        <p className="text-sm text-muted-foreground">{order.restaurantName} - {order.itemCount} items</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold">${order.total.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{new Date(order.orderDate.toDate()).toLocaleDateString()}</p>
                    </div>
                </div>
              ))
            ) : !areOrdersLoading && (
              <p className="text-muted-foreground text-center">You have no past orders.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
