"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About Us", href: "/about" },
  { 
    name: "Services", 
    href: "#",
    dropdown: [
      { name: "Auto Detailing", href: "/services/auto-detailing" },
      { name: "House Cleaning", href: "/services/house-cleaning" },
      { name: "Combined Packages", href: "/services/combo-deals" },
    ]
  },
  { name: "Pricing", href: "/pricing" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "FAQ", href: "/faq" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <Link
      href={href}
      className={cn("text-sm font-medium transition-colors hover:text-primary", className)}
      onClick={() => setIsMobileMenuOpen(false)}
    >
      {children}
    </Link>
  );
  
  const renderNavLinks = (isMobile = false) => (
    navLinks.map((link) => (
      link.dropdown ? (
        <DropdownMenu key={link.name}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-sm font-medium hover:text-primary px-0 sm:px-3">
              {link.name}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {link.dropdown.map((item) => (
              <DropdownMenuItem key={item.name} asChild>
                <Link href={item.href}>{item.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <NavLink key={link.name} href={link.href} className={isMobile ? "py-2 text-lg" : ""}>
          {link.name}
        </NavLink>
      )
    ))
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center gap-2 font-bold !font-headline text-lg">
            <Image src="https://raw.githubusercontent.com/Sapareux07/pics/main/ChatGPT%20Image%20Aug%202,%202025,%2004_44_18%20PM.png" alt="Logo" width={64} height={64} className="h-16 w-16" />
            <span className="hidden sm:inline-block">Gift Auto Mobile Detailing</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex md:items-center md:gap-6 text-sm">
          {renderNavLinks()}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild className="hidden sm:inline-flex rounded-full">
            <Link href="/booking">Book Now</Link>
          </Button>
          <Button asChild variant="outline" className="hidden sm:inline-flex rounded-full">
            <Link href="/login">Login</Link>
          </Button>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <Link href="/" className="flex items-center gap-2 font-bold !font-headline text-lg" onClick={() => setIsMobileMenuOpen(false)}>
                     <Image src="https://raw.githubusercontent.com/Sapareux07/pics/main/ChatGPT%20Image%20Aug%202,%202025,%2004_44_18%20PM.png" alt="Logo" width={48} height={48} className="h-12 w-12" />
                    <span>Gift Auto Mobile Detailing</span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col items-start gap-4">
                  {renderNavLinks(true)}
                </nav>
                <div className="mt-auto flex flex-col gap-2">
                  <Button asChild className="rounded-full w-full">
                    <Link href="/booking">Book Now</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full w-full">
                    <Link href="/login">Login</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
