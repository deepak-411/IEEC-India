import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              A secure, AI-driven platform for generating and conducting educational and government examinations.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-2">Platform</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/home#offerings" className="text-muted-foreground hover:text-primary">Features</Link></li>
                <li><Link href="/register" className="text-muted-foreground hover:text-primary">Register</Link></li>
                <li><Link href="/login" className="text-muted-foreground hover:text-primary">Login</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold mb-2">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/founder" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="/founder-profile" className="text-muted-foreground hover:text-primary">Founder</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Contact</h3>
              <div className="text-sm text-muted-foreground space-y-2">
                <p>Deepak Kumar</p>
                <p>dk3624897@gmail.com</p>
                <p>Pimpoli, Near Barvi Dam, Badlapur, Mumbai, Maharashtra</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Indian Education Exam Cell, India. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
