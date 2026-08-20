import OrderStatusTracker from "@/components/OrderStatusTracker";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function OrderPage({ params }: { params: { id: string } }) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'order-tracking-map');

  return (
    <div className="container py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Your Order is on its way!</h1>
        <p className="text-muted-foreground mt-2">Order ID: <span className="font-mono text-primary">{params.id}</span></p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <OrderStatusTracker />
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>This is a placeholder for order summary.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Your delicious food is being prepared and will be with you shortly.</p>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <div className="relative w-full h-80 lg:h-full rounded-lg overflow-hidden shadow-lg">
                {mapImage && 
                    <Image 
                        src={mapImage.imageUrl} 
                        alt="Order tracking map" 
                        fill
                        className="object-cover"
                        data-ai-hint={mapImage.imageHint}
                    />
                }
                 <div className="absolute inset-0 bg-black/20" />
            </div>
        </div>
      </div>
    </div>
  );
}
