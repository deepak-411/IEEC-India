import { Button } from '@/components/ui/button';
import Link from 'next/link';

// Ashoka Chakra SVG component
const AshokaChakra = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="5" fill="currentColor" />
    {Array.from({ length: 24 }).map((_, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2="50"
        y2="7"
        stroke="currentColor"
        strokeWidth="1.5"
        transform={`rotate(${i * 15}, 50, 50)`}
      />
    ))}
  </svg>
);


export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Tricolor Background */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-saffron" />
      <div className="absolute left-0 w-full h-1/3 top-1/3 bg-white" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-india-green" />

      {/* Ashoka Chakra in the center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AshokaChakra className="w-64 h-64 text-chakra-blue opacity-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-screen bg-black bg-opacity-40 text-white p-4">
         <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight">
                Indian Examination Cell, India
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-light max-w-3xl">
                Revolutionizing the Indian Examination System
            </p>
        </div>
        <div className="mt-10 flex gap-4">
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
             <Link href="/register">Register Organization</Link>
          </Button>
          <Button asChild size="lg" className="bg-white text-black hover:bg-white/90">
             <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
