import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export function Header() {
    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Founder Profile', href: '/founder' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 max-w-screen-2xl items-center">
                <div className="mr-4 hidden md:flex">
                    <Logo />
                </div>
                
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-center">
                    <div className="md:hidden">
                        <Logo />
                    </div>
                    <nav className="hidden md:flex md:items-center md:space-x-6 text-sm font-medium">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="transition-colors hover:text-foreground/80 text-foreground/60"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center justify-end space-x-2">
                     <Button asChild variant="ghost">
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/register">Register</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
