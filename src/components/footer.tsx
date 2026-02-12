import { GraduationCap, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Vetri Vikaas</span>
            </Link>
            <p className="text-sm">
              Committed to providing excellence in education and fostering a community of learners.
            </p>
            <div className="flex space-x-2">
                <Button variant="ghost" size="icon"><Facebook className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Twitter className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Instagram className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Linkedin className="h-5 w-5" /></Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary hover:underline">About Us</Link></li>
              <li><Link href="/courses" className="hover:text-primary hover:underline">Academics</Link></li>
              <li><Link href="/admissions" className="hover:text-primary hover:underline">Admissions</Link></li>
              <li><Link href="/gallery" className="hover:text-primary hover:underline">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-primary hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <address className="mt-4 space-y-2 text-sm not-italic">
              <p>Vetri Vikaas School Campus,</p>
              <p>Mallur, Rasipuram,</p>
              <p>Namakkal, Tamil Nadu - 636203</p>
              <p><a href="mailto:info@vetrivikaas.org" className="hover:text-primary hover:underline">info@vetrivikaas.org</a></p>
              <p><a href="tel:+911234567890" className="hover:text-primary hover:underline">+91 123 456 7890</a></p>
            </address>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="mt-4 text-sm">Subscribe to our newsletter for the latest updates.</p>
            <form className="mt-2 flex gap-2">
                <Input type="email" placeholder="Your Email" className="flex-1 bg-background" />
                <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Vetri Vikaas. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
