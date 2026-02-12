'use client';
import Link from 'next/link';
import { GraduationCap, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { MainNav } from './main-nav';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { useState } from 'react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="hidden text-xl font-bold sm:inline-block">Vetri Vikaas</span>
        </Link>
        
        <div className="hidden md:flex">
          <MainNav />
        </div>

        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="flex flex-col p-6">
                    <Link href="/" className="flex items-center gap-2 mb-8" onClick={() => setIsMobileMenuOpen(false)}>
                        <GraduationCap className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold">Vetri Vikaas</span>
                    </Link>
                    <MainNav isMobile={true} onLinkClick={() => setIsMobileMenuOpen(false)} />
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
