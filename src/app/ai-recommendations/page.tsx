import RecommendationForm from '@/components/RecommendationForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function AIRecommendationPage() {
  const bannerImage = PlaceHolderImages.find(img => img.id === 'ai-recommendation-banner');

  return (
    <div>
        <section className="relative w-full h-56 bg-primary">
            {bannerImage && (
                <Image 
                    src={bannerImage.imageUrl}
                    alt={bannerImage.description}
                    fill
                    className="object-cover opacity-20"
                    data-ai-hint={bannerImage.imageHint}
                />
            )}
            <div className="container h-full flex flex-col justify-center text-center items-center relative">
                <h1 className="text-4xl font-bold font-headline text-primary-foreground">Stuck on What to Order?</h1>
                <p className="text-xl mt-2 text-primary-foreground/80 max-w-2xl">Use our AI-powered tool to get personalized recommendations.</p>
            </div>
        </section>

        <section className="container py-12">
            <RecommendationForm />
        </section>
    </div>
  )
}
