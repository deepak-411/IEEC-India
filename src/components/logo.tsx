import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find(p => p.id === 'logo');

  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Back to homepage">
      {logoImage ? (
        <Image
          src={logoImage.imageUrl}
          alt={logoImage.description}
          width={40}
          height={40}
          className="rounded-full"
          unoptimized
          data-ai-hint={logoImage.imageHint}
        />
      ) : (
        <div className="w-10 h-10 bg-primary rounded-full" />
      )}
      <span className="hidden sm:inline-block font-bold text-lg font-headline">
        ExamZenith
      </span>
    </Link>
  );
}
